// База ключевых населённых пунктов и райцентров (основа словаря, можно дополнять)
const GEO_POINTS = [
  // Области и крупные центры (включая областные формы)
  { keys: ["київ", "києв", "києві", "києвом", "києва", "київщин"], lat: 50.45, lon: 30.52, name: "Київ / Київщина" },
  { keys: ["харків", "харков", "харкові", "харкова", "харківщин"], lat: 49.99, lon: 36.23, name: "Харків / Харківщина" },
  { keys: ["одес", "одеса", "одеси", "одесі", "одесу", "одещин"], lat: 46.48, lon: 30.72, name: "Одеса / Одещина" },
  { keys: ["дніпр", "дніпро", "дніпра", "дніпрі", "дніпропетровщин"], lat: 48.46, lon: 35.04, name: "Дніпро / Дніпропетровщина" },
  { keys: ["запоріж", "запоріжжя", "запоріжжі", "запорізьк"], lat: 47.83, lon: 35.13, name: "Запоріжжя" },
  { keys: ["львів", "львов", "львові", "львова", "львівщин"], lat: 49.84, lon: 24.03, name: "Львів / Львівщина" },
  { keys: ["кривий ріг", "кривого рогу", "кривому розі"], lat: 47.91, lon: 33.39, name: "Кривий Ріг" },
  { keys: ["миколаїв", "миколаєв", "миколаєві", "миколаєва", "миколаївщин"], lat: 46.97, lon: 31.99, name: "Миколаїв / Миколаївщина" },
  { keys: ["вінниц", "вінниця", "вінниці", "вінницю", "вінниччин"], lat: 49.23, lon: 28.46, name: "Вінниця / Вінниччина" },
  { keys: ["полтав", "полтава", "полтави", "полтаві", "полтавщин"], lat: 49.58, lon: 34.55, name: "Полтава / Полтавщина" },
  { keys: ["чернігів", "чернігов", "чернігові", "чернігова", "чернігівщин"], lat: 51.49, lon: 31.28, name: "Чернігів / Чернігівщина" },
  { keys: ["черкас", "черкаси", "черкасах", "черкасами", "черкащин"], lat: 49.44, lon: 32.06, name: "Черкаси / Черкащина" },
  { keys: ["суми", "сум", "сумах", "сумами", "сумщин"], lat: 50.90, lon: 34.79, name: "Суми / Сумщина" },
  { keys: ["житомир", "житомирі", "житомира", "житомирщин"], lat: 50.25, lon: 28.65, name: "Житомир / Житомирщина" },
  { keys: ["хмельницьк", "хмельницький", "хмельницькому", "хмельниччин"], lat: 49.42, lon: 26.98, name: "Хмельницький / Хмельниччина" },
  { keys: ["чернівц", "чернівці", "чернівцях", "буковин"], lat: 48.29, lon: 25.93, name: "Чернівці / Буковина" },
  { keys: ["рівн", "рівне", "рівному", "рівного", "рівненщин"], lat: 50.61, lon: 26.25, name: "Рівне / Рівненщина" },
  { keys: ["івано-франківськ", "франківськ", "франківську", "прикарпатт"], lat: 48.92, lon: 24.71, name: "Івано-Франківськ" },
  { keys: ["тернопіл", "тернопіль", "тернополі", "тернополя", "тернопільщин"], lat: 49.55, lon: 25.59, name: "Тернопіль / Тернопільщина" },
  { keys: ["луцьк", "луцьку", "луцька", "волин"], lat: 50.74, lon: 25.32, name: "Луцьк / Волинь" },
  { keys: ["ужгород", "ужгороді", "ужгорода", "закарпатт"], lat: 48.62, lon: 22.28, name: "Ужгород / Закарпаття" },
  { keys: ["кропивницьк", "кропивницький", "кропивницькому", "кіровоградщин"], lat: 48.50, lon: 32.26, name: "Кропивницький" },
  { keys: ["херсон", "херсоні", "херсона", "херсонщин"], lat: 46.63, lon: 32.61, name: "Херсон / Херсонщина" },

  // Населённые пункты, райцентры, приграничье и узлы
  { keys: ["прилук", "прилуки", "прилуках"], lat: 50.59, lon: 32.38, name: "Прилуки" },
  { keys: ["ніжин", "ніжині", "ніжина"], lat: 51.04, lon: 31.88, name: "Ніжин" },
  { keys: ["конотоп", "конотопі", "конотопа"], lat: 51.24, lon: 33.20, name: "Конотоп" },
  { keys: ["шостк", "шостка", "шостці"], lat: 51.86, lon: 33.47, name: "Шостка" },
  { keys: ["охтирк", "охтирка", "охтирці"], lat: 50.31, lon: 34.89, name: "Охтирка" },
  { keys: ["ромн", "ромни", "ромнах"], lat: 50.74, lon: 33.48, name: "Ромни" },
  { keys: ["глухів", "глухові", "глухова"], lat: 51.68, lon: 33.91, name: "Глухів" },
  { keys: ["кролевець", "кролевці"], lat: 51.55, lon: 33.38, name: "Кролевець" },
  { keys: ["лебедин", "лебедині"], lat: 50.58, lon: 34.48, name: "Лебедин" },
  { keys: ["білопілл", "білопілля"], lat: 51.15, lon: 34.30, name: "Білопілля" },
  { keys: ["суджа", "суджі"], lat: 51.19, lon: 35.27, name: "Суджа" },
  { keys: ["бахмач", "бахмачі"], lat: 51.18, lon: 32.83, name: "Бахмач" },
  { keys: ["борзн", "борзна", "борзні"], lat: 51.25, lon: 32.43, name: "Борзна" },
  { keys: ["менад", "мена", "мені"], lat: 51.52, lon: 32.22, name: "Мена" },
  { keys: ["новгород-сіверськ", "новгороді-сіверському"], lat: 52.01, lon: 33.27, name: "Новгород-Сіверський" },
  { keys: ["городн", "городня", "городні"], lat: 51.89, lon: 31.59, name: "Городня" },
  { keys: ["корюківк", "коршів", "корюківка"], lat: 51.77, lon: 32.24, name: "Корюківка" },
  { keys: ["миргород", "миргороді", "миргорода"], lat: 49.96, lon: 33.61, name: "Миргород" },
  { keys: ["лубн", "лубни", "лубнах"], lat: 50.01, lon: 32.99, name: "Лубни" },
  { keys: ["кременчук", "кременчуці", "кременчука"], lat: 49.06, lon: 33.41, name: "Кременчук" },
  { keys: ["гадяч", "гадячі"], lat: 50.37, lon: 33.99, name: "Гадяч" },
  { keys: ["пирятин", "пирятині"], lat: 50.23, lon: 32.50, name: "Пирятин" },
  { keys: ["карлівк", "карлівка", "карлівці"], lat: 49.45, lon: 35.13, name: "Карлівка" },
  { keys: ["біла церква", "білої церкви", "білій церкві"], lat: 49.79, lon: 30.11, name: "Біла Церква" },
  { keys: ["бровар", "бровари", "броварах"], lat: 50.51, lon: 30.79, name: "Бровари" },
  { keys: ["бориспіль", "борисполі", "борисполя"], lat: 50.35, lon: 30.95, name: "Бориспіль" },
  { keys: ["ірпінь", "ірпені", "ірпеня", "буча", "бучі", "гостомел"], lat: 50.52, lon: 30.24, name: "Ірпінь / Буча" },
  { keys: ["фастів", "фастові", "фастова"], lat: 50.07, lon: 29.91, name: "Фастів" },
  { keys: ["обухів", "обухові", "обухова"], lat: 50.11, lon: 30.62, name: "Обухів" },
  { keys: ["вишгород", "вишгороді", "вишгорода"], lat: 50.58, lon: 30.48, name: "Вишгород" },
  { keys: ["переяслав", "переяславі"], lat: 50.07, lon: 31.45, name: "Переяслав" },
  { keys: ["яготин", "яготині"], lat: 50.26, lon: 31.78, name: "Яготин" },
  { keys: ["васильків", "василькові"], lat: 50.18, lon: 30.32, name: "Васильків" },
  { keys: ["умань", "умані", "уманью"], lat: 48.74, lon: 30.22, name: "Умань" },
  { keys: ["сміл", "сміла", "смілі"], lat: 49.22, lon: 31.87, name: "Сміла" },
  { keys: ["канів", "каневі", "канева"], lat: 49.75, lon: 31.46, name: "Канів" },
  { keys: ["золотонош", "золотоноша", "золотоноші"], lat: 49.66, lon: 32.04, name: "Золотоноша" },
  { keys: ["корсунь", "корсуні"], lat: 49.42, lon: 31.25, name: "Корсунь-Шевченківський" },
  { keys: ["звенигородк", "звенигородка"], lat: 49.08, lon: 30.96, name: "Звенигородка" },
  { keys: ["олександрі", "олександрія", "олександрії"], lat: 48.66, lon: 33.11, name: "Олександрія" },
  { keys: ["світловодськ", "світловодську"], lat: 49.05, lon: 33.24, name: "Світловодськ" },
  { keys: ["павлоград", "павлограді", "павлограда"], lat: 48.53, lon: 35.87, name: "Павлоград" },
  { keys: ["кам'янськ", "камянське", "кам'янському"], lat: 48.51, lon: 34.61, name: "Кам'янське" },
  { keys: ["нікопол", "нікополь", "нікополі"], lat: 47.57, lon: 34.39, name: "Нікополь" },
  { keys: ["марганець", "марганці"], lat: 47.64, lon: 34.62, name: "Марганець" },
  { keys: ["самар", "новомосковськ", "новомосковську"], lat: 48.63, lon: 35.22, name: "Самар" },
  { keys: ["синельник", "синельникове"], lat: 48.32, lon: 35.51, name: "Синельникове" },
  { keys: ["вознесенськ", "вознесенську"], lat: 47.56, lon: 31.33, name: "Вознесенськ" },
  { keys: ["первомайськ", "первомайську"], lat: 48.04, lon: 30.85, name: "Первомайськ" },
  { keys: ["очаків", "очакові", "очакова"], lat: 46.61, lon: 31.54, name: "Очаків" },
  { keys: ["южноукраїнськ", "южноукраїнську"], lat: 47.82, lon: 31.18, name: "Южноукраїнськ" },
  { keys: ["південне", "южне", "южному", "пивденне"], lat: 46.62, lon: 31.10, name: "Південне" },
  { keys: ["чорноморськ", "чорноморську"], lat: 46.30, lon: 30.65, name: "Чорноморськ" },
  { keys: ["білгород-дністровськ", "затока", "затоці"], lat: 46.19, lon: 30.35, name: "Білгород-Дністровський" },
  { keys: ["ізмаїл", "ізмаїлі", "ізмаїла"], lat: 45.35, lon: 28.83, name: "Ізмаїл" },
  { keys: ["кілі", "кілія", "кілії"], lat: 45.45, lon: 29.26, name: "Кілія" },
  { keys: ["рені"], lat: 45.45, lon: 28.29, name: "Рені" },
  { keys: ["арциз", "арцизі"], lat: 45.99, lon: 29.43, name: "Арциз" },
  { keys: ["ізіум", "ізюм", "ізюмі"], lat: 49.21, lon: 37.25, name: "Ізюм" },
  { keys: ["чугуїв", "чугуєві", "чугуєва"], lat: 49.83, lon: 36.68, name: "Чугуїв" },
  { keys: ["лозов", "лозова", "лозовій"], lat: 48.88, lon: 36.31, name: "Лозова" },
  { keys: ["куп'янськ", "купянськ", "куп'янську"], lat: 49.70, lon: 37.61, name: "Куп'янськ" },
  { keys: ["балаклі", "балаклія", "балаклії"], lat: 49.46, lon: 36.86, name: "Балаклія" },
  { keys: ["волчанськ", "вовчанськ", "вовчанську"], lat: 50.29, lon: 36.94, name: "Вовчанськ" },
  { keys: ["дергач", "дергачі"], lat: 50.11, lon: 36.12, name: "Дергачі" },
  { keys: ["зміїв", "змієві"], lat: 49.68, lon: 36.35, name: "Зміїв" },
  { keys: ["слов'янськ", "словянськ", "слов'янську"], lat: 48.85, lon: 37.60, name: "Слов'янськ" },
  { keys: ["краматорськ", "краматорську"], lat: 48.73, lon: 37.58, name: "Краматорськ" },
  { keys: ["покровськ", "покровську"], lat: 48.28, lon: 37.17, name: "Покровськ" },
  { keys: ["добропілл", "добропілля"], lat: 48.47, lon: 37.08, name: "Добропілля" },
  { keys: ["костянтинівк", "костянтинівка", "костянтинівці"], lat: 48.53, lon: 37.70, name: "Костянтинівка" },
  { keys: ["жмеринк", "жмеринка", "жмеринці"], lat: 49.03, lon: 28.11, name: "Жмеринка" },
  { keys: ["козятин", "козятині"], lat: 49.71, lon: 28.83, name: "Козятин" },
  { keys: ["могилів-подільськ", "могилів-подільському"], lat: 48.44, lon: 27.79, name: "Могилів-Подільський" },
  { keys: ["коростен", "коростені", "коростеня"], lat: 50.95, lon: 28.64, name: "Коростень" },
  { keys: ["звягел", "звягель", "звягелі"], lat: 50.59, lon: 27.62, name: "Звягель" },
  { keys: ["бердичів", "бердичеві", "бердичева"], lat: 49.89, lon: 28.59, name: "Бердичів" },
  { keys: ["старокостянтинів", "старокостянтинові"], lat: 49.75, lon: 27.22, name: "Старокостянтинів" },
  { keys: ["шепетівк", "шепетівка", "шепетівці"], lat: 50.18, lon: 27.06, name: "Шепетівка" },
  { keys: ["кам'янець-подільськ", "кам'янець-подільському"], lat: 48.68, lon: 26.58, name: "Кам'янець-Подільський" },
  { keys: ["дубн", "дубно", "дубні"], lat: 50.41, lon: 25.73, name: "Дубно" },
  { keys: ["сарн", "сарни", "сарнах"], lat: 51.33, lon: 26.60, name: "Сарни" },
  { keys: ["вараш", "вараші"], lat: 51.34, lon: 25.85, name: "Вараш" },
  { keys: ["ковель", "ковелі", "ковеля"], lat: 51.21, lon: 24.71, name: "Ковель" },
  { keys: ["володимир", "володимирі"], lat: 50.84, lon: 24.32, name: "Володимир" },
  { keys: ["стрий", "стрию", "стрия"], lat: 49.26, lon: 23.85, name: "Стрий" },
  { keys: ["дрогобич", "дрогобичі"], lat: 49.35, lon: 23.50, name: "Дрогобич" },
  { keys: ["шептицьк", "червоноград", "шептицькому"], lat: 50.38, lon: 24.22, name: "Шептицький" },
  { keys: ["коломи", "коломия", "коломиї"], lat: 48.53, lon: 25.04, name: "Коломия" },
  { keys: ["калуш", "калуші"], lat: 49.01, lon: 24.37, name: "Калуш" },
  { keys: ["мукачев", "мукачево", "мукачеві"], lat: 48.44, lon: 22.71, name: "Мукачево" }
];

function findMatchedCities(text) {
  const t = text.toLowerCase();
  const found = [];
  for (const point of GEO_POINTS) {
    let minIdx = Infinity;
    for (const k of point.keys) {
      const idx = t.indexOf(k);
      if (idx !== -1 && idx < minIdx) minIdx = idx;
    }
    if (minIdx !== Infinity) {
      found.push({ ...point, pos: minIdx });
    }
  }
  found.sort((a, b) => a.pos - b.pos);
  return found;
}

function parsePostToEvents(text, sourceName, postDateMs) {
  if (!text || text.length < 4) return [];
  // Режем только явный отбой тревоги, не трогая «дорозвідка»
  if (/(відбій тривоги|відбій загрози|відбій повітряної)/i.test(text) && !/(нова|ще|додатково|летить|курс)/i.test(text)) {
    return [];
  }

  const type = detectTargetType(text);
  if (!type) return [];

  const cities = findMatchedCities(text);
  if (cities.length === 0) return [];

  const count = detectCount(text);
  let dir = detectDirection(text);

  if (!dir && cities.length >= 2) {
    const c1 = cities[0];
    const c2 = cities[1];
    const dLat = c2.lat - c1.lat;
    const dLon = c2.lon - c1.lon;
    const len = Math.hypot(dLat, dLon);
    if (len > 0.05) {
      dir = { dx: +(dLon / len).toFixed(4), dy: +(dLat / len).toFixed(4) };
    }
  }

  const primaryCity = cities[0];
  return [{
    type,
    lat: primaryCity.lat,
    lon: primaryCity.lon,
    cityName: primaryCity.name,
    count,
    dx: dir ? dir.dx : 0,
    dy: dir ? dir.dy : 0,
    speed: DEFAULT_SPEEDS[type] || 0.00045,
    source: sourceName,
    ts: postDateMs || Date.now()
  }];
}


const DEFAULT_SPEEDS = {
  shahed: 0.00045,
  x101: 0.0021,
  kalibr: 0.0020,
  iskander: 0.0065
};

const TTL_MS = {
  shahed: 25 * 60 * 1000,
  x101: 18 * 60 * 1000,
  kalibr: 18 * 60 * 1000,
  iskander: 8 * 60 * 1000
};

function detectTargetType(text) {
  const t = text.toLowerCase();
  if (/(балістик|іскандер|iskander|кинжал|kinzhal|с-300|с-400|циркон)/i.test(t)) return "iskander";
  if (/(калібр|kalibr|ракети з моря|пуски з моря)/i.test(t)) return "kalibr";
  if (/(х-101|х-555|х-59|х-69|крилат|ракет[аи]|ту-95|ту-22)/i.test(t)) return "x101";
  if (/(шахед|shahed|бпла|дрон|мопед|гербер|розвід)/i.test(t)) return "shahed";
  return null;
}

function detectCount(text) {
  const m = text.match(/(\d{1,2})\s*(?:х|x|шт|бпла|шахед|дрон|ракет|ціл)/i)
    || text.match(/(?:~|до|біля|близько)\s*(\d{1,2})/i);
  if (m) {
    const n = parseInt(m[1], 10);
    if (n >= 1 && n <= 60) return n;
  }
  if (/(група|зграя|кілька|декілька)/i.test(text)) return 3;
  return 1;
}

function detectDirection(text) {
  const t = text.toLowerCase();
  const inv = +(1 / Math.SQRT2).toFixed(4);
  if (/(північно-схід|пн-сх)/i.test(t)) return { dx: inv, dy: inv };
  if (/(північно-захід|пн-зх)/i.test(t)) return { dx: -inv, dy: inv };
  if (/(південно-схід|пд-сх)/i.test(t)) return { dx: inv, dy: -inv };
  if (/(південно-захід|пд-зх)/i.test(t)) return { dx: -inv, dy: -inv };
  if (/(на північ|курс північ|північний)/i.test(t)) return { dx: 0, dy: 1 };
  if (/(на південь|курс південь|південний)/i.test(t)) return { dx: 0, dy: -1 };
  if (/(на схід|курс схід|східний)/i.test(t)) return { dx: 1, dy: 0 };
  if (/(на захід|курс захід|західний)/i.test(t)) return { dx: -1, dy: 0 };
  return null;
}

function findMatchedCities(text) {
  const t = text.toLowerCase();
  const found = [];
  for (const city of CITIES) {
    let minIdx = Infinity;
    for (const k of city.keys) {
      const idx = t.indexOf(k);
      if (idx !== -1 && idx < minIdx) minIdx = idx;
    }
    if (minIdx !== Infinity) {
      found.push({ ...city, pos: minIdx });
    }
  }
  found.sort((a, b) => a.pos - b.pos);
  return found;
}

function parsePostToEvents(text, sourceName, postDateMs) {
  if (!text || text.length < 4) return [];
  // Игнорируем посты про отбой тревоги
  if (/(відбій|чисто|дорозвідка)/i.test(text) && !/(нова|ще|додатково|летить|курс)/i.test(text)) {
    return [];
  }

  const type = detectTargetType(text);
  if (!type) return [];

  const cities = findMatchedCities(text);
  if (cities.length === 0) return [];

  const count = detectCount(text);
  let dir = detectDirection(text);

  // Если указаны 2 города подряд (например: "БПЛА з Сумщини на Чернігів / з Ніжина на Київ") — считаем вектор между ними
  if (!dir && cities.length >= 2) {
    const c1 = cities[0];
    const c2 = cities[1];
    const dLat = c2.lat - c1.lat;
    const dLon = c2.lon - c1.lon;
    const len = Math.hypot(dLat, dLon);
    if (len > 0.05) {
      dir = { dx: +(dLon / len).toFixed(4), dy: +(dLat / len).toFixed(4) };
    }
  }

  const primaryCity = cities[0];
  return [{
    type,
    lat: primaryCity.lat,
    lon: primaryCity.lon,
    cityName: primaryCity.name,
    count,
    dx: dir ? dir.dx : 0,
    dy: dir ? dir.dy : 0,
    speed: DEFAULT_SPEEDS[type] || 0.00045,
    source: sourceName,
    ts: postDateMs || Date.now()
  }];
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export class MonitorRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.targets = null;
    this.seenPosts = null;
  }

  async loadState() {
    if (this.targets === null) {
      this.targets = (await this.ctx.storage.get("targets")) || [];
    }
    if (this.seenPosts === null) {
      this.seenPosts = (await this.ctx.storage.get("seenPosts")) || {};
    }
  }

  async saveState() {
    // Чистим кэш просмотренных постов старше 3 часов
    const cutoff = Date.now() - 3 * 3600 * 1000;
    for (const k of Object.keys(this.seenPosts)) {
      if (this.seenPosts[k] < cutoff) delete this.seenPosts[k];
    }
    await this.ctx.storage.put("targets", this.targets);
    await this.ctx.storage.put("seenPosts", this.seenPosts);
  }

  pruneExpiredTargets() {
    const now = Date.now();
    const before = this.targets.length;
    this.targets = this.targets.filter((t) => {
      if (!t.auto) return true; // ручные цели из админки не удаляем по таймеру
      const ttl = TTL_MS[t.type] || 20 * 60 * 1000;
      return now - (t.updatedAt || t.createdAt) < ttl;
    });
    return this.targets.length !== before;
  }

  mergeAutoEvent(ev) {
    const now = Date.now();
    const MERGE_RADIUS_KM = 48;
    const MERGE_WINDOW_MS = 12 * 60 * 1000;

    let bestMatch = null;
    let bestDist = Infinity;

    for (const t of this.targets) {
      if (!t.auto || t.type !== ev.type) continue;
      if (now - (t.updatedAt || t.createdAt) > MERGE_WINDOW_MS) continue;

      const dtSec = Math.max(0, (now - t.createdAt) / 1000);
      const curLat = t.lat0 + (t.dy || 0) * (t.speed || 0) * dtSec;
      const curLon = t.lon0 + (t.dx || 0) * (t.speed || 0) * dtSec;

      const dist = haversineKm(curLat, curLon, ev.lat, ev.lon);
      if (dist <= MERGE_RADIUS_KM && dist < bestDist) {
        bestDist = dist;
        bestMatch = t;
      }
    }

    if (bestMatch) {
      // Если новая точка сдвинулась — вычисляем уточнённый вектор движения
      const dLat = ev.lat - bestMatch.lat0;
      const dLon = ev.lon - bestMatch.lon0;
      const degDist = Math.hypot(dLat, dLon);

      if (ev.dx !== 0 || ev.dy !== 0) {
        bestMatch.dx = ev.dx;
        bestMatch.dy = ev.dy;
      } else if (degDist > 0.08) {
        bestMatch.dx = +(dLon / degDist).toFixed(4);
        bestMatch.dy = +(dLat / degDist).toFixed(4);
      }

      bestMatch.lat0 = ev.lat;
      bestMatch.lon0 = ev.lon;
      bestMatch.createdAt = now;
      bestMatch.updatedAt = now;
      bestMatch.cityName = ev.cityName;
      bestMatch.count = Math.max(bestMatch.count || 1, ev.count || 1);

      const sources = new Set(bestMatch.sources || []);
      sources.add(ev.source);
      bestMatch.sources = Array.from(sources);
      return;
    }

    // Создаём новую авто-цель
    this.targets.push({
      id: "auto_" + now + "_" + Math.random().toString(36).slice(2, 6),
      auto: true,
      type: ev.type,
      lat0: ev.lat,
      lon0: ev.lon,
      dx: ev.dx,
      dy: ev.dy,
      speed: ev.speed,
      count: ev.count || 1,
      cityName: ev.cityName,
      sources: [ev.source],
      createdAt: now,
      updatedAt: now
    });
  }

  async ingestPost(postKey, text, sourceName, postDateMs) {
    await this.loadState();
    if (this.seenPosts[postKey]) return false;
    this.seenPosts[postKey] = Date.now();

    const events = parsePostToEvents(text, sourceName, postDateMs);
    if (events.length === 0) {
      await this.saveState();
      return false;
    }

    for (const ev of events) {
      this.mergeAutoEvent(ev);
    }
    this.pruneExpiredTargets();
    await this.saveState();
    return true;
  }

  async fetch(request) {
    const url = new URL(request.url);
    await this.loadState();

    if (request.headers.get("Upgrade") === "websocket") {
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);

      this.ctx.acceptWebSocket(server);
      this.pruneExpiredTargets();
      const alerts = await getCachedAlerts(this.env);

      server.send(JSON.stringify({
        type: "state",
        targets: this.targets,
        alerts
      }));

      return new Response(null, { status: 101, webSocket: client });
    }

    if (url.pathname === "/alerts") {
      const alerts = await getCachedAlerts(this.env);
      return Response.json({ type: "alerts", alerts }, { headers: corsHeaders() });
    }

    // Вебхук от Telegram (посты из твоего канала @shrb_ua прилетают мгновенно)
    if (url.pathname === "/tg-webhook" && request.method === "POST") {
      try {
        const update = await request.json();
        const post = update.channel_post || update.edited_channel_post;
        if (post && (post.text || post.caption)) {
          const text = post.text || post.caption;
          const chatUser = (post.chat && post.chat.username) || "shrb_ua";
          const postKey = `${chatUser}:${post.message_id}`;
          const changed = await this.ingestPost(postKey, text, `@${chatUser}`, (post.date || 0) * 1000);
          if (changed) {
            const alerts = await getCachedAlerts(this.env);
            this.broadcast({ type: "state", targets: this.targets, alerts });
          }
        }
      } catch (e) {
        console.error("Webhook error:", e);
      }
      return new Response("OK");
    }

    // Запуск парсера публичных каналов (вызывается по Cron раз в минуту)
    if (url.pathname === "/cron-scrape") {
      const changed = await this.scrapePublicChannels();
      if (changed) {
        const alerts = await getCachedAlerts(this.env);
        this.broadcast({ type: "state", targets: this.targets, alerts });
      }
      return Response.json({ ok: true, changed, targets: this.targets.length });
    }

    return new Response("MonitorRoom active", { headers: corsHeaders() });
  }

  async scrapePublicChannels() {
    const raw = this.env.SOURCE_CHANNELS || "";
    const channels = raw.split(",").map((s) => s.trim().replace(/^@/, "")).filter(Boolean);
    let anyChanged = this.pruneExpiredTargets();

    for (const ch of channels) {
      try {
        const res = await fetch(`https://t.me/s/${encodeURIComponent(ch)}`, {
          headers: { "User-Agent": "Mozilla/5.0" }
        });
        if (!res.ok) continue;
        const html = await res.text();

        // Вытаскиваем блоки постов из веб-превью Telegram
        const msgRegex = /data-post="([^"]+)"[\s\S]*?<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/g;
        const matches = [...html.matchAll(msgRegex)];
        const recent = matches.slice(-6); // берём 6 последних постов канала

        for (const m of recent) {
          const postId = m[1];
          const cleanText = m[2]
            .replace(/<br\s*\/?>/gi, "\n")
            .replace(/<[^>]+>/g, " ")
            .replace(/&nbsp;/g, " ")
            .replace(/&quot;/g, '"')
            .replace(/&amp;/g, "&")
            .replace(/\s+/g, " ")
            .trim();

          const changed = await this.ingestPost(`web:${postId}`, cleanText, `@${ch}`, Date.now());
          if (changed) anyChanged = true;
        }
      } catch (e) {
        console.error(`Scrape error for ${ch}:`, e);
      }
    }

    if (anyChanged) await this.saveState();
    return anyChanged;
  }

  async webSocketMessage(ws, message) {
    let data;
    try {
      data = JSON.parse(message);
    } catch {
      return;
    }

    if (data.role === "admin") {
      if (data.token !== this.env.ADMIN_PASSWORD) {
        ws.send(JSON.stringify({ type: "error", message: "Невірний пароль адміна" }));
        return;
      }

      await this.loadState();

      if (data.action === "add" && data.target) {
        const id = Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        this.targets.push({
          id,
          auto: false,
          type: data.target.type || "x101",
          lat0: Number(data.target.lat),
          lon0: Number(data.target.lon),
          dx: Number(data.target.dx || 0),
          dy: Number(data.target.dy || 0),
          speed: Number(data.target.speed || 0.03),
          count: Number(data.target.count || 1),
          sources: ["admin"],
          createdAt: Date.now(),
          updatedAt: Date.now()
        });
        await this.saveState();
      } else if (data.action === "remove") {
        this.targets = this.targets.filter((t) => t.id !== data.id);
        await this.saveState();
      } else if (data.action === "clear") {
        this.targets = [];
        await this.saveState();
      } else if (data.action === "auth") {
        ws.send(JSON.stringify({ type: "auth_ok" }));
        return;
      }

      const alerts = await getCachedAlerts(this.env);
      this.broadcast({ type: "state", targets: this.targets, alerts });
    }
  }

  webSocketClose(ws, code, reason) {
    try { ws.close(code, reason); } catch {}
  }

  broadcast(payload) {
    const msg = JSON.stringify(payload);
    for (const ws of this.ctx.getWebSockets()) {
      try { ws.send(msg); } catch {}
    }
  }
}

let alertsCache = { ts: 0, data: [] };

async function getCachedAlerts(env) {
  const now = Date.now();
  if (now - alertsCache.ts < 10000 && alertsCache.data.length > 0) {
    return alertsCache.data;
  }

  const token = env.ALERTS_TOKEN;
  if (!token) return alertsCache.data;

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

    if (list) alertsCache = { ts: now, data: list };
  } catch (e) {
    console.error("Alerts fetch error:", e);
  }

  return alertsCache.data;
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    const url = new URL(request.url);

    // Одноразовая привязка вебхука Telegram: открой в браузере https://твой-воркер.workers.dev/setup-webhook
    if (url.pathname === "/setup-webhook") {
      if (!env.TG_BOT_TOKEN) {
        return Response.json({ ok: false, error: "TG_BOT_TOKEN не задан в Secrets" });
      }
      const webhookUrl = `${url.origin}/tg-webhook`;
      const tgRes = await fetch(
        `https://api.telegram.org/bot${env.TG_BOT_TOKEN}/setWebhook?url=${encodeURIComponent(webhookUrl)}`
      );
      const data = await tgRes.json();
      return Response.json({ webhookUrl, telegram: data });
    }

    if (url.pathname === "/admin-login" && request.method === "POST") {
      try {
        const body = await request.json();
        const ok = Boolean(body && body.password && body.password === env.ADMIN_PASSWORD);
        return Response.json({ ok }, { headers: corsHeaders() });
      } catch {
        return Response.json({ ok: false }, { status: 400, headers: corsHeaders() });
      }
    }

    const id = env.ROOM.idFromName("main");
    const stub = env.ROOM.get(id);
    return stub.fetch(request);
  },

  async scheduled(event, env, ctx) {
    const id = env.ROOM.idFromName("main");
    const stub = env.ROOM.get(id);
    ctx.waitUntil(stub.fetch("https://internal/cron-scrape"));
  }
};
