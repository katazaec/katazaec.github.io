/* Vehicle mode: data-driven parts catalog (1440 parts) and world catalog (540 worlds) */

export const RARITIES = [
  { name: 'Обычная', color: '#9e9e9e' },
  { name: 'Необычная', color: '#66bb6a' },
  { name: 'Редкая', color: '#42a5f5' },
  { name: 'Эпическая', color: '#ab47bc' },
  { name: 'Легендарная', color: '#ffa726' }
];

export const MATS = [
  { name: 'Дуб',     w: 1.00, hp: 1.00, price: 1.00, stat: 1.00, color: '#b9855a' },
  { name: 'Сосна',   w: 0.85, hp: 0.85, price: 0.90, stat: 0.95, color: '#c9a06a' },
  { name: 'Железо',  w: 1.15, hp: 1.30, price: 1.25, stat: 1.05, color: '#9aa0a6' },
  { name: 'Сталь',   w: 1.30, hp: 1.70, price: 1.60, stat: 1.12, color: '#b0bec5' },
  { name: 'Титан',   w: 1.10, hp: 2.20, price: 2.30, stat: 1.20, color: '#90a4ae' },
  { name: 'Углерод', w: 0.90, hp: 2.00, price: 2.80, stat: 1.25, color: '#546e7a' },
  { name: 'Хром',    w: 1.20, hp: 2.80, price: 3.60, stat: 1.32, color: '#cfd8dc' },
  { name: 'Обсидиан',w: 1.40, hp: 3.20, price: 4.40, stat: 1.40, color: '#5c5470' },
  { name: 'Кристалл',w: 0.80, hp: 2.60, price: 5.50, stat: 1.55, color: '#7fd6ff' },
  { name: 'Мифрил',  w: 1.00, hp: 4.00, price: 7.00, stat: 1.70, color: '#b9f6ca' },
  { name: 'Адамант', w: 1.50, hp: 5.50, price: 9.00, stat: 1.85, color: '#ffd54f' },
  { name: 'Квант',   w: 0.75, hp: 4.60, price: 12.0, stat: 2.10, color: '#b388ff' }
];

export const SIZES = [
  { name: 'Мини',     w: 0.55, hp: 0.60, price: 0.50, stat: 0.60 },
  { name: 'Малый',    w: 0.80, hp: 0.80, price: 0.75, stat: 0.80 },
  { name: 'Средний',  w: 1.00, hp: 1.00, price: 1.00, stat: 1.00 },
  { name: 'Большой',  w: 1.30, hp: 1.40, price: 1.45, stat: 1.35 },
  { name: 'Гигант',   w: 1.70, hp: 2.00, price: 2.10, stat: 1.80 }
];

const BASE_CATS = [
  { id: 'wood',        name: 'Дерево',      kind: 'frame',   icon: '🪵', w: 8,  hp: 40,  price: 14,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Лёгкая деревянная рама' },
  { id: 'metal',       name: 'Металл',      kind: 'frame',   icon: '🔩', w: 12, hp: 90,  price: 26,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Крепкая металлическая рама' },
  { id: 'reinforced',  name: 'Броня',       kind: 'frame',   icon: '🛡️', w: 16, hp: 150, price: 44,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 1, desc: 'Усиленная бронированная рама' },
  { id: 'carbon',      name: 'Карбон',      kind: 'frame',   icon: '🪶', w: 5,  hp: 110, price: 70,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 2, desc: 'Лёгкая и прочная карбоновая рама' },
  { id: 'stone',       name: 'Камень',      kind: 'frame',   icon: '🪨', w: 20, hp: 70,  price: 18,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Тяжёлая каменная рама' },
  { id: 'ice',         name: 'Лёд',         kind: 'frame',   icon: '❄️', w: 7,  hp: 30,  price: 16,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Скользкая ледяная рама' },

  { id: 'wheels',      name: 'Колесо',      kind: 'wheel',   icon: '🛞', w: 6,  hp: 30,  price: 20,  power: 0,    thrust: 0,    lift: 0,    grip: 1.0, eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Простое колесо: сцепление с землёй' },
  { id: 'tracks',      name: 'Гусеница',    kind: 'wheel',   icon: '⛓️', w: 14, hp: 60,  price: 55,  power: 0,    thrust: 0,    lift: 0,    grip: 1.6, eUse: 0, eStore: 0,   bounce: 0, tier: 1, desc: 'Гусеница: отличное сцепление' },

  { id: 'engine',      name: 'Двигатель',   kind: 'engine',  icon: '⚙️', w: 10, hp: 35,  price: 40,  power: 1.0,  thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Крутит колёса' },
  { id: 'motor',       name: 'Мотор',       kind: 'engine',  icon: '🔧', w: 8,  hp: 30,  price: 70,  power: 1.5,  thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 1, desc: 'Мощный мотор' },
  { id: 'piston',      name: 'Поршень',     kind: 'engine',  icon: '🏗️', w: 7,  hp: 45,  price: 48,  power: 0.6,  thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 1, desc: 'Добавляет тягу колёсам' },
  { id: 'gear',        name: 'Шестерня',    kind: 'engine',  icon: '⚙',  w: 4,  hp: 35,  price: 36,  power: 0.4,  thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Передаёт усилие' },

  { id: 'rocket',      name: 'Ракета',      kind: 'thruster',icon: '🚀', w: 5,  hp: 20,  price: 55,  power: 0,    thrust: 1.6,  lift: 0,    grip: 0,   eUse: 1, eStore: 0,   bounce: 0, tier: 1, desc: 'Тяга на ускорении, жрёт топливо' },
  { id: 'propeller',   name: 'Пропеллер',   kind: 'thruster',icon: '🌀', w: 4,  hp: 22,  price: 45,  power: 0,    thrust: 0.55, lift: 0,    grip: 0,   eUse: 1, eStore: 0,   bounce: 0, tier: 1, desc: 'Постоянная тяга, тратит мало топлива' },

  { id: 'wings',       name: 'Крыло',       kind: 'aero',    icon: '🪽', w: 4,  hp: 25,  price: 35,  power: 0,    thrust: 0,    lift: 1.1,  grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Подъёмная сила на скорости' },
  { id: 'balloon',     name: 'Шар',         kind: 'aero',    icon: '🎈', w: 2,  hp: 18,  price: 30,  power: 0,    thrust: 0,    lift: 1.4,  grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 0, desc: 'Поднимает машину вверх' },
  { id: 'rotator',     name: 'Вращатель',   kind: 'aero',    icon: '🔄', w: 3,  hp: 25,  price: 42,  power: 0,    thrust: 0,    lift: 0.4,  grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 1, desc: 'Стабилизирует машину' },

  { id: 'spring',      name: 'Пружина',     kind: 'susp',    icon: '🪀', w: 3,  hp: 30,  price: 28,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 1.2, tier: 0, desc: 'Мягко гасит удары' },
  { id: 'suspension',  name: 'Подвеска',    kind: 'susp',    icon: '🛠️', w: 5,  hp: 40,  price: 32,  power: 0,    thrust: 0,    lift: 0,    grip: 0.6, eUse: 0, eStore: 0,   bounce: 0.6, tier: 0, desc: 'Улучшает сцепление и амортизацию' },

  { id: 'fuel',        name: 'Бак',         kind: 'fuel',    icon: '⛽', w: 6,  hp: 35,  price: 24,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 1.0, bounce: 0, tier: 0, desc: 'Запас топлива' },
  { id: 'battery',     name: 'Батарея',     kind: 'fuel',    icon: '🔋', w: 5,  hp: 28,  price: 50,  power: 0,    thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 1.6, bounce: 0, tier: 1, desc: 'Много энергии' },
  { id: 'control',     name: 'Кабина',      kind: 'control', icon: '🎮', w: 9,  hp: 45,  price: 60,  power: 0.15, thrust: 0,    lift: 0,    grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 1, desc: 'Управляемая кабина (не обязательна)' },
  { id: 'experimental',name: 'Эксперимент', kind: 'special', icon: '🧪', w: 7,  hp: 55,  price: 110, power: 0.5,  thrust: 0.4,  lift: 0.4,  grip: 0,   eUse: 0, eStore: 0,   bounce: 0, tier: 2, desc: 'Универсальная чудо-деталь' },
  { id: 'catparts',    name: 'Кошачья деталь', kind: 'special', icon: '🐱', w: 6, hp: 60, price: 90,  power: 0.2,  thrust: 0,    lift: 0.3,  grip: 0.2, eUse: 0, eStore: 0,   bounce: 0.3, tier: 2, desc: 'Секретная деталь кота' }
];

export const CATS = BASE_CATS.map((c) => ({
  id: c.id, name: c.name, kind: c.kind, icon: c.icon, desc: c.desc
}));

export const PARTS = [];
export const PART_BY_ID = new Map();

function r1(v) { return Math.round(v * 10) / 10; }
function r2(v) { return Math.round(v * 100) / 100; }

BASE_CATS.forEach((base, ci) => {
  for (let mi = 0; mi < MATS.length; mi++) {
    const mat = MATS[mi];
    for (let si = 0; si < SIZES.length; si++) {
      const sz = SIZES[si];
      const score = mat.price > 4 ? 3 + (mat.price > 7 ? 2 : 0) + (mat.price > 9 ? 2 : 0) : mi + si + base.tier;
      let rarity;
      if (score < 4) rarity = 0;
      else if (score < 7) rarity = 1;
      else if (score < 11) rarity = 2;
      else if (score < 14) rarity = 3;
      else rarity = 4;
      const id = base.id + '_' + mi + '_' + si;
      const stat = mat.stat * sz.stat;
      const p = {
        id,
        cat: base.id,
        catName: base.name,
        kind: base.kind,
        matIdx: mi,
        sizeIdx: si,
        material: mat.name,
        size: sz.name,
        name: base.name + ' · ' + mat.name + ' · ' + sz.name,
        shortName: base.name,
        icon: base.icon,
        color: mat.color,
        rarity,
        rarityName: RARITIES[rarity].name,
        weight: r1(base.w * mat.w * sz.w),
        hp: Math.max(1, Math.round(base.hp * mat.hp * sz.hp)),
        price: Math.max(5, Math.round(base.price * mat.price * sz.price)),
        power: r2(base.power * stat),
        thrust: r2(base.thrust * stat),
        lift: r2(base.lift * stat),
        grip: r2(base.grip * stat),
        energyUse: r2(base.eUse),
        energyStore: r2(base.eStore * stat),
        bounce: r2(base.bounce * sz.stat * (0.7 + mat.hp * 0.3)),
        tier: base.tier
      };
      PARTS.push(p);
      PART_BY_ID.set(id, p);
    }
  }
});

export const THEMES = [
  { id: 'forest',      name: 'Лес',          sky: ['#4f8a5b', '#16261d'], ground: '#3e6b3a', groundTop: '#6aa84f', accent: '#8bc34a', mods: { gravity: 1.0,  wind: 0.0,  rough: 0.5, gaps: 0.15 } },
  { id: 'desert',      name: 'Пустыня',      sky: ['#e0a15a', '#5a3a1a'], ground: '#c98f4a', groundTop: '#e8c07a', accent: '#ffcc80', mods: { gravity: 1.0,  wind: 0.2,  rough: 0.6, gaps: 0.3 } },
  { id: 'snow',        name: 'Снега',        sky: ['#9fc5e8', '#2c3e50'], ground: '#e8f1f8', groundTop: '#ffffff', accent: '#81d4fa', mods: { gravity: 1.0,  wind: 0.1,  rough: 0.7, gaps: 0.25 } },
  { id: 'volcano',     name: 'Вулкан',       sky: ['#4a1c1c', '#120606'], ground: '#3a2320', groundTop: '#6d3b2a', accent: '#ff5722', mods: { gravity: 1.05, wind: 0.0,  rough: 0.9, gaps: 0.3 } },
  { id: 'industrial',  name: 'Завод',        sky: ['#455a64', '#1c262b'], ground: '#546e7a', groundTop: '#78909c', accent: '#ffca28', mods: { gravity: 1.0,  wind: 0.0,  rough: 0.5, gaps: 0.45 } },
  { id: 'space',       name: 'Космос',       sky: ['#0b0b2a', '#050510'], ground: '#5c6bc0', groundTop: '#9fa8da', accent: '#b388ff', mods: { gravity: 0.45, wind: 0.0,  rough: 0.4, gaps: 0.7 } },
  { id: 'underwater',  name: 'Под водой',    sky: ['#0a3d5c', '#031926'], ground: '#1b6a7a', groundTop: '#2e9aaa', accent: '#4dd0e1', mods: { gravity: 0.8,  wind: -0.1, rough: 0.3, gaps: 0.2 } },
  { id: 'neon',        name: 'Неон',         sky: ['#2a0845', '#0d0221'], ground: '#b3246b', groundTop: '#ff2a85', accent: '#00e5ff', mods: { gravity: 1.0,  wind: 0.1,  rough: 0.4, gaps: 0.35 } },
  { id: 'ruins',       name: 'Руины',        sky: ['#6d5b48', '#2a2118'], ground: '#8a7a63', groundTop: '#a8977f', accent: '#ffb74d', mods: { gravity: 1.0,  wind: 0.1,  rough: 0.8, gaps: 0.5 } },
  { id: 'candy',       name: 'Сладости',     sky: ['#ff9ab5', '#7b3f61'], ground: '#ffd1dc', groundTop: '#ffe4ec', accent: '#ff4081', mods: { gravity: 0.95, wind: 0.0,  rough: 0.3, gaps: 0.25 } },
  { id: 'mechanical',  name: 'Механизмы',    sky: ['#37474f', '#101418'], ground: '#607d8b', groundTop: '#90a4ae', accent: '#ff8f00', mods: { gravity: 1.0,  wind: 0.0,  rough: 0.6, gaps: 0.55 } },
  { id: 'islands',     name: 'Острова',      sky: ['#3aa6d0', '#0f3b57'], ground: '#e6c46a', groundTop: '#f5dd90', accent: '#4fc3f7', mods: { gravity: 1.0,  wind: 0.25, rough: 0.4, gaps: 0.75 } },
  { id: 'alien',       name: 'Чужие',        sky: ['#311b47', '#0a0414'], ground: '#6a1b9a', groundTop: '#8e24aa', accent: '#76ff03', mods: { gravity: 0.8,  wind: 0.2,  rough: 0.7, gaps: 0.6 } },
  { id: 'underground', name: 'Подземелье',   sky: ['#2b1d14', '#0c0705'], ground: '#5d4037', groundTop: '#795548', accent: '#ffab40', mods: { gravity: 1.0,  wind: 0.0,  rough: 0.9, gaps: 0.35 } },
  { id: 'storm',       name: 'Гроза',        sky: ['#1c2a3a', '#05080d'], ground: '#455a64', groundTop: '#607d8b', accent: '#ffee58', mods: { gravity: 1.0,  wind: 0.45, rough: 0.6, gaps: 0.4 } }
];

const ADJ = ['Тихий','Дикий','Забытый','Яркий','Тёмный','Далёкий','Ближний','Старый','Новый','Смелый','Сонный','Бурный','Ледяной','Огненный','Лунный','Солнечный','Ветреный','Гулкий','Пыльный','Звёздный','Кривой','Ровный','Высокий','Глубокий','Быстрый','Медленный','Весёлый','Грустный','Хитрый','Добрый'];
const NOUN = ['Луг','Овраг','Холм','Пик','Кратер','Мост','Тоннель','Остров','Ручей','Каньон','Плато','Лабиринт','Двор','Полигон','Трасса','Шахта','Рубеж','Предел'];
const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII'];

export const WORLDS = [];
for (let i = 0; i < 540; i++) {
  const theme = THEMES[i % THEMES.length];
  const adj = ADJ[i % ADJ.length];
  const noun = NOUN[Math.floor(i / ADJ.length) % NOUN.length];
  const roman = ROMAN[Math.floor(i / (ADJ.length * NOUN.length)) % ROMAN.length];
  const diff = 1 + Math.floor(i / 60);
  WORLDS.push({
    i,
    name: adj + ' ' + noun + ' ' + roman,
    theme,
    themeId: theme.id,
    difficulty: diff,
    seed: (i + 1) * 7919 + 13,
    levels: 3,
    reward: 120 + i * 8,
    length: 2600 + (i % 9) * 180 + Math.min(i, 60) * 18,
    mods: {
      gravity: theme.mods.gravity,
      wind: theme.mods.wind * (1 + diff * 0.08),
      rough: Math.min(1.2, theme.mods.rough + (i % 5) * 0.03 + diff * 0.015),
      gaps: Math.min(0.9, theme.mods.gaps + diff * 0.02)
    }
  });
}

export const PartsDB = {
  parts: PARTS,
  byId: PART_BY_ID,
  categories: CATS,
  materials: MATS,
  sizes: SIZES,
  rarities: RARITIES,
  get(id) { return PART_BY_ID.get(id) || null; },
  filter(opts) {
    opts = opts || {};
    const q = (opts.q || '').trim().toLowerCase();
    const cat = opts.cat || '';
    const owned = opts.owned instanceof Set ? opts.owned : null;
    const sort = opts.sort || 'price';
    let list = PARTS.filter((p) => {
      if (cat && p.cat !== cat) return false;
      if (opts.kind && p.kind !== opts.kind) return false;
      if (opts.rarity != null && p.rarity !== opts.rarity) return false;
      if (opts.maxPrice != null && p.price > opts.maxPrice) return false;
      if (owned && !owned.has(p.id)) return false;
      if (q && p.name.toLowerCase().indexOf(q) < 0 && p.catName.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    if (sort === 'price') list.sort((a, b) => a.price - b.price);
    else if (sort === 'priceDesc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rarity') list.sort((a, b) => b.rarity - a.rarity || b.price - a.price);
    else if (sort === 'power') list.sort((a, b) => (b.power + b.thrust + b.lift + b.grip) - (a.power + a.thrust + a.lift + a.grip));
    else if (sort === 'weight') list.sort((a, b) => a.weight - b.weight);
    else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    return list;
  }
};

export const WorldDB = {
  worlds: WORLDS,
  themes: THEMES,
  total: WORLDS.length,
  get(i) { return WORLDS[i] || null; },
  isCompleted(gal, i) { return !!(gal && gal.completed && gal.completed[i]); },
  levelDone(gal, i, lvl) {
    const bits = gal && gal.completed ? (gal.completed[i] || 0) : 0;
    return !!(bits & (1 << (lvl - 1)));
  },
  isUnlocked(gal, i) {
    if (i <= 0) return true;
    return !!(gal && gal.completed && (gal.completed[i - 1] & 1));
  }
};

export function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
