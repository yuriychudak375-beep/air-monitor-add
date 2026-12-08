export class MonitorRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.targets = null;
  }

  async loadTargets() {
    if (this.targets === null) {
      this.targets = (await this.ctx.storage.get("targets")) || [];
    }
    return this.targets;
  }

  async saveTargets() {
    await this.ctx.storage.put("targets", this.targets);
  }

  async fetch(request) {
    const url = new URL(request.url);

    // Обработка WebSocket-подключений
    if (request.headers.get("Upgrade") === "websocket") {
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);

      this.ctx.acceptWebSocket(server);

      const targets = await this.loadTargets();
      const alerts = await getCachedAlerts(this.env);

      server.send(
        JSON.stringify({
          type: "state",
          targets,
          alerts,
        })
      );

      return new Response(null, { status: 101, webSocket: client });
    }

    // HTTP-эндпоинт для получения свежих тревог (если клиент опрашивает раз в 10 сек)
    if (url.pathname === "/alerts") {
      const alerts = await getCachedAlerts(this.env);
      return Response.json(
        { type: "alerts", alerts },
        { headers: corsHeaders() }
      );
    }

    return new Response("MonitorRoom active", { headers: corsHeaders() });
  }

  async webSocketMessage(ws, message) {
    let data;
    try {
      data = JSON.parse(message);
    } catch {
      return;
    }

    // Проверка пароля админа при командах управления
    if (data.role === "admin") {
      if (data.token !== this.env.ADMIN_PASSWORD) {
        ws.send(JSON.stringify({ type: "error", message: "Невірний пароль адміна" }));
        return;
      }

      await this.loadTargets();

      if (data.action === "add" && data.target) {
        const id = Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        const t = {
          id,
          type: data.target.type || "x101",
          lat0: Number(data.target.lat),
          lon0: Number(data.target.lon),
          dx: Number(data.target.dx || 0),
          dy: Number(data.target.dy || 0),
          speed: Number(data.target.speed || 0.03),
          createdAt: Date.now(),
        };
        this.targets.push(t);
        await this.saveTargets();
      } else if (data.action === "remove") {
        this.targets = this.targets.filter((t) => t.id !== data.id);
        await this.saveTargets();
      } else if (data.action === "clear") {
        this.targets = [];
        await this.saveTargets();
      } else if (data.action === "auth") {
        ws.send(JSON.stringify({ type: "auth_ok" }));
        return;
      }

      const alerts = await getCachedAlerts(this.env);
      this.broadcast({
        type: "state",
        targets: this.targets,
        alerts,
      });
    }
  }

  webSocketClose(ws, code, reason) {
    try {
      ws.close(code, reason);
    } catch {}
  }

  broadcast(payload) {
    const msg = JSON.stringify(payload);
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.send(msg);
      } catch {}
    }
  }
}

// Кэш тревог в памяти изолята на 10 секунд
let alertsCache = { ts: 0, data: [] };

async function getCachedAlerts(env) {
  const now = Date.now();
  if (now - alertsCache.ts < 10000 && alertsCache.data.length > 0) {
    return alertsCache.data;
  }

  const token = env.ALERTS_TOKEN;
  if (!token || token === "ВСТАВЬ_НОВЫЙ_ТОКЕН_ALERTS_IN_UA") {
    return alertsCache.data;
  }

  try {
    const res = await fetch(
      `https://api.alerts.in.ua/v1/alerts/active.json?token=${encodeURIComponent(token)}`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return alertsCache.data;

    const json = await res.json();
    const list = Array.isArray(json)
      ? json
      : json && Array.isArray(json.alerts)
      ? json.alerts
      : null;

    if (list) {
      alertsCache = { ts: now, data: list };
    }
  } catch (e) {
    console.error("Alerts fetch error:", e);
  }

  return alertsCache.data;
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    const url = new URL(request.url);

    // Проверка логина для admin-login.html
    if (url.pathname === "/admin-login" && request.method === "POST") {
      try {
        const body = await request.json();
        const ok = Boolean(body && body.password && body.password === env.ADMIN_PASSWORD);
        return Response.json({ ok }, { headers: corsHeaders() });
      } catch {
        return Response.json({ ok: false }, { status: 400, headers: corsHeaders() });
      }
    }

    // Все WS-подключения и /alerts направляем в единый инстанс комнаты "main"
    const id = env.ROOM.idFromName("main");
    const stub = env.ROOM.get(id);
    return stub.fetch(request);
  },
};
