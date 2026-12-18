function makeWaves(worldIndex, bias) {
  const waves = [];
  for (let w = 1; w <= 5; w++) {
    const base = 4 + w * 2 + worldIndex * 2;
    const isBoss = w === 5;
    const count = isBoss ? Math.round(base * 0.4) : base;
    const types = { normal: 0, fast: 0, tank: 0, thrower: 0 };
    if (isBoss) {
      types.normal = Math.max(1, Math.round(count * 0.5));
      types.fast = Math.max(0, Math.round(count * 0.3));
      types.tank = Math.max(0, Math.round(count * 0.2));
      types.thrower = 0;
    } else {
      types.normal = Math.max(1, Math.round(count * bias.normal));
      types.fast = Math.round(count * bias.fast);
      types.tank = Math.round(count * bias.tank);
      types.thrower = Math.round(count * bias.thrower);
      if (types.normal + types.fast + types.tank + types.thrower < count) {
        types.normal += count - (types.normal + types.fast + types.tank + types.thrower);
      }
    }
    waves.push({
      index: w,
      isBoss,
      count,
      types,
      spawnGap: Math.max(0.35, 0.9 - worldIndex * 0.05),
      hpMult: 1 + worldIndex * 0.55 + (w - 1) * 0.15,
      dmgMult: 1 + worldIndex * 0.4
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

export const WORLDS = WORLD_DEFS.map((def, i) => ({
  id: i,
  name: def.name,
  short: def.short,
  accent: ['#d0bcff', '#a6e3a1', '#89b4fa', '#f9a825', '#f2b8b5', '#80cbc4', '#ce93d8', '#b0ff6b', '#ff8a65', '#e0e0ff'][i],
  palette: def.palette,
  worldLength: 1900 + i * 140,
  enemyBias: def.bias,
  waves: makeWaves(i, def.bias),
  boss: { ...BOSSES[i], worldIndex: i }
}));

export function getWorld(index) {
  return WORLDS[Math.max(0, Math.min(WORLDS.length - 1, index))];
}

export function worldUnlockCost(index) {
  if (index <= 0) return 0;
  return Math.round(2000 * Math.pow(3.6, index - 1));
}
