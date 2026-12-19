import { ENEMY_DEFS } from './enemies.js?v=20261218n';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }
  const to = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return '#' + to(r) + to(g) + to(b);
}

function makeWaves(worldIndex, bias) {
  const waves = [];
  const available = ENEMY_DEFS.filter((d) => worldIndex >= d.minWorld);
  const weights = {};
  let totalWeight = 0;
  for (const d of available) {
    let weight;
    if (d.minWorld === 0) {
      weight = bias && bias[d.id] !== undefined ? bias[d.id] : d.weight;
    } else {
      weight = d.weight * (1 + Math.max(0, worldIndex - d.minWorld) * 0.01);
    }
    weights[d.id] = weight;
    totalWeight += weight;
  }
  for (let w = 1; w <= 5; w++) {
    const base = 4 + w * 2 + Math.min(worldIndex * 2, 26) + Math.floor(worldIndex / 12);
    const isBoss = w === 5;
    const count = isBoss ? Math.max(1, Math.round(base * 0.4)) : base;
    const rng = mulberry32(worldIndex * 7919 + w * 131 + 17);
    const ids = available.map((d) => d.id);
    const raw = {};
    const counts = {};
    let assigned = 0;
    for (const id of ids) {
      raw[id] = count * (weights[id] / totalWeight);
      counts[id] = Math.floor(raw[id]);
      assigned += counts[id];
    }
    const rem = ids.slice().sort((a, b) => (raw[b] - counts[b]) - (raw[a] - counts[a]) || (rng() - 0.5));
    let left = count - assigned;
    for (let i = 0; left > 0 && i < rem.length; i++, left--) counts[rem[i]] += 1;
    const types = {};
    for (const id of ids) if (counts[id] > 0) types[id] = counts[id];
    waves.push({
      index: w,
      isBoss,
      count,
      types,
      spawnGap: Math.max(0.25, 0.9 - worldIndex * 0.022),
      hpMult: 1 + worldIndex * 0.36 + (w - 1) * 0.1,
      dmgMult: 1 + worldIndex * 0.22
    });
  }
  return waves;
}

const BOSSES = [
  { name: 'Младший Подсос', hp: 600, damage: 10, speed: 90, ranged: false, color: '#ce93d8' },
  { name: 'Токсичный Комментатор', hp: 1400, damage: 14, speed: 100, ranged: true, color: '#a6e3a1' },
  { name: 'Спам-Бот 2000', hp: 2600, damage: 16, speed: 120, ranged: true, summon: true, color: '#89b4fa' },
  { name: 'Бригадир Хейтеров', hp: 4200, damage: 20, speed: 95, shield: true, color: '#f9a825' },
  { name: 'Анонимный Доксер', hp: 6200, damage: 24, speed: 130, ranged: true, color: '#f2b8b5' },
  { name: 'Оператор Шахедов', hp: 8800, damage: 28, speed: 110, ranged: true, summon: true, color: '#80cbc4' },
  { name: 'Мутант-Хейтер', hp: 12000, damage: 34, speed: 120, shield: true, color: '#ce93d8' },
  { name: 'Главный Подсос', hp: 16500, damage: 40, speed: 105, ranged: true, color: '#b0ff6b' },
  { name: 'Генерал Хейта', hp: 22000, damage: 48, speed: 125, shield: true, summon: true, color: '#ff8a65' },
  { name: 'Император Всех Хейтеров', hp: 32000, damage: 60, speed: 140, ranged: true, shield: true, summon: true, color: '#e0e0ff' }
];

const WORLD_DEFS = [
  {
    name: 'Задворки Интернета', short: 'Мир 1', bias: { normal: 0.6, fast: 0.2, tank: 0.1, thrower: 0.1 },
    palette: { bgA: '#141218', bgB: '#211f26', sky1: '#2b2930', sky2: '#141218' }
  },
  {
    name: 'Огород Квасоли', short: 'Мир 2', bias: { normal: 0.5, fast: 0.25, tank: 0.15, thrower: 0.1 },
    palette: { bgA: '#101a12', bgB: '#1c2a1e', sky1: '#1e3320', sky2: '#101a12' }
  },
  {
    name: 'Серверная', short: 'Мир 3', bias: { normal: 0.45, fast: 0.25, tank: 0.1, thrower: 0.2 },
    palette: { bgA: '#0e1622', bgB: '#182636', sky1: '#1b2a3e', sky2: '#0e1622' }
  },
  {
    name: 'Пустыня Хейта', short: 'Мир 4', bias: { normal: 0.4, fast: 0.3, tank: 0.2, thrower: 0.1 },
    palette: { bgA: '#1c1408', bgB: '#2a1f0c', sky1: '#3a2a0e', sky2: '#1c1408' }
  },
  {
    name: 'Подвал Токсичности', short: 'Мир 5', bias: { normal: 0.35, fast: 0.3, tank: 0.2, thrower: 0.15 },
    palette: { bgA: '#1c0f0e', bgB: '#2b1614', sky1: '#3a1c1a', sky2: '#1c0f0e' }
  },
  {
    name: 'Канализация Мемов', short: 'Мир 6', bias: { normal: 0.3, fast: 0.3, tank: 0.25, thrower: 0.15 },
    palette: { bgA: '#0c1a18', bgB: '#162926', sky1: '#1b3b36', sky2: '#0c1a18' }
  },
  {
    name: 'Грибной Мир', short: 'Мир 7', bias: { normal: 0.3, fast: 0.25, tank: 0.2, thrower: 0.25 },
    palette: { bgA: '#1a0f22', bgB: '#2a1834', sky1: '#382046', sky2: '#1a0f22' }
  },
  {
    name: 'Радиоактивная Свалка', short: 'Мир 8', bias: { normal: 0.25, fast: 0.3, tank: 0.25, thrower: 0.2 },
    palette: { bgA: '#12180a', bgB: '#202b12', sky1: '#2d3d18', sky2: '#12180a' }
  },
  {
    name: 'Вулкан Плохих Комментов', short: 'Мир 9', bias: { normal: 0.25, fast: 0.3, tank: 0.25, thrower: 0.2 },
    palette: { bgA: '#1a1008', bgB: '#2b1a0c', sky1: '#3d2414', sky2: '#1a1008' }
  },
  {
    name: 'Трон Императора', short: 'Мир 10', bias: { normal: 0.2, fast: 0.3, tank: 0.3, thrower: 0.2 },
    palette: { bgA: '#08080f', bgB: '#14132a', sky1: '#232147', sky2: '#08080f' }
  }
];

const BASE_ACCENTS = ['#d0bcff', '#a6e3a1', '#89b4fa', '#f9a825', '#f2b8b5', '#80cbc4', '#ce93d8', '#b0ff6b', '#ff8a65', '#e0e0ff'];

const GEN_ADJ = ['Забытые', 'Кибер', 'Ледяные', 'Огненные', 'Проклятые', 'Кристальные', 'Затопленные', 'Лунные', 'Звёздные', 'Ядовитые', 'Грозовые', 'Ржавые', 'Неоновые', 'Тёмные', 'Зеркальные', 'Пыльные', 'Стеклянные', 'Кровавые', 'Механические', 'Древние'];
const GEN_NOUN = ['Пещеры', 'Руины', 'Пустоши', 'Болота', 'Чертоги', 'Тоннели', 'Полисы', 'Острова', 'Шахты', 'Лабиринты', 'Башни', 'Врата', 'Колодцы', 'Купола', 'Провалы', 'Мосты', 'Пески', 'Джунгли', 'Горы', 'Окраины'];
const BOSS_PREFIX = ['Лорд', 'Барон', 'Теневой', 'Кибер', 'Железный', 'Безумный', 'Древний', 'Космический', 'Проклятый', 'Кровавый', 'Ледяной', 'Огненный', 'Громовой', 'Ядовитый', 'Призрачный', 'Механический', 'Демонический', 'Королевский', 'Забытый', 'Фиолетовый'];
const BOSS_SUFFIX = ['Хейта', 'Троллинга', 'Спама', 'Токсичности', 'Банхаммера', 'Дизлайка', 'Шитпоста', 'Флуда', 'Крипты', 'Доксинга', 'Мемов', 'Флейма', 'Агрессии', 'Зависти', 'Ненависти', 'Сарказма', 'Кибербуллинга', 'Провокации', 'Обиды', 'Печали'];

const TOTAL_WORLDS = 90;

const GENERATED_WORLDS = [];
for (let i = 10; i < TOTAL_WORLDS; i++) {
  const n = i - 10;
  const hue = (i * 137.508 + 20) % 360;
  const hue2 = (hue + 38) % 360;
  const adj = GEN_ADJ[n % GEN_ADJ.length];
  const noun = GEN_NOUN[(5 * Math.floor(n / 20) + 7 * (n % 20)) % GEN_NOUN.length];
  const name = `${adj} ${noun}`;
  const accent = hslToHex(hue, 72, 72);
  const palette = {
    bgA: hslToHex(hue, 30, 7),
    bgB: hslToHex(hue, 34, 13),
    sky1: hslToHex(hue2, 45, 20),
    sky2: hslToHex(hue, 40, 8)
  };
  const bossName = `${BOSS_PREFIX[n % BOSS_PREFIX.length]} ${BOSS_SUFFIX[(7 * (n % 20) + Math.floor(n / 20)) % BOSS_SUFFIX.length]}`;
  const ranged = i % 2 === 0 || i % 5 === 3;
  const shield = i % 3 === 0;
  const summon = i % 4 === 0 || i % 7 === 0;
  GENERATED_WORLDS.push({
    name,
    short: `Мир ${i + 1}`,
    accent,
    palette,
    boss: {
      name: bossName,
      hp: Math.round(60800 * Math.pow(1 + (i - 9) * 0.085, 1.5)),
      damage: Math.round(141 * Math.pow(1 + (i - 9) * 0.035, 1.3)),
      speed: 86 + (i % 12) * 5,
      ranged,
      shield,
      summon,
      color: accent,
      generated: true
    }
  });
}

export const WORLDS = [
  ...WORLD_DEFS.map((def, i) => ({
    id: i,
    name: def.name,
    short: def.short,
    accent: BASE_ACCENTS[i],
    palette: def.palette,
    worldLength: 1900 + i * 140,
    enemyBias: def.bias,
    waves: makeWaves(i, def.bias),
    boss: { ...BOSSES[i], worldIndex: i, generated: false }
  })),
  ...GENERATED_WORLDS.map((def, k) => {
    const i = 10 + k;
    return {
      id: i,
      name: def.name,
      short: def.short,
      accent: def.accent,
      palette: def.palette,
      worldLength: 1900 + i * 140,
      enemyBias: null,
      waves: makeWaves(i, null),
      boss: { ...def.boss, worldIndex: i }
    };
  })
];

export function getWorld(index) {
  return WORLDS[Math.max(0, Math.min(WORLDS.length - 1, index))];
}

export function worldUnlockCost(index) {
  if (index <= 0) return 0;
  return Math.min(1000000, Math.round(800 * Math.pow(1.12, index - 1)));
}
