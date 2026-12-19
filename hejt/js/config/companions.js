const LERP = (a, b, t) => a + (b - a) * t;

function t(level) {
  return Math.max(0, Math.min(1, (level - 1) / 24));
}

export const COMPANIONS = [
  {
    id: 'kozyavka',
    name: 'Козявка',
    sprite: 'козявка',
    cost: 100,
    role: 'Бьёт врагов и пылесосит монеты',
    color: '#a6e3a1',
    damage: (lvl) => Math.round(LERP(4, 60, t(lvl))),
    maxHp: (lvl) => Math.round(LERP(20, 300, t(lvl))),
    speed: 150,
    attackRange: 42,
    attackCooldown: 0.9,
    vacuumRadius: (lvl) => Math.round(LERP(60, 160, t(lvl))),
    debuff: {
      key: 'lazy',
      label: 'Лень',
      chance: (lvl) => LERP(0.40, 0.05, t(lvl)),
      duration: (lvl) => LERP(3.0, 0.8, t(lvl)),
      interval: 12
    }
  },
  {
    id: 'red_cat',
    name: 'Рыжий кот',
    sprite: 'рыжий кот',
    cost: 600,
    role: 'Сильный мяв: оглушает всех врагов вокруг',
    color: '#ff8a65',
    damage: (lvl) => Math.round(LERP(8, 120, t(lvl))),
    maxHp: (lvl) => Math.round(LERP(40, 500, t(lvl))),
    speed: 170,
    attackRange: 70,
    attackCooldown: 10,
    meowStun: (lvl) => LERP(4, 9, t(lvl)),
    debuff: {}
  },
  {
    id: 'cool_cat',
    name: 'Крутой удивленный кот',
    sprite: 'крутой удивленный кот',
    cost: 2500,
    role: 'AoE-удар, ломает щиты',
    color: '#89b4fa',
    damage: (lvl) => Math.round(LERP(20, 400, t(lvl))),
    maxHp: (lvl) => Math.round(LERP(60, 800, t(lvl))),
    speed: 140,
    attackRange: 90,
    attackCooldown: 1.8,
    aoeRadius: (lvl) => Math.round(LERP(70, 160, t(lvl))),
    debuff: {
      key: 'stun',
      label: 'Ступор',
      duration: (lvl) => LERP(2.5, 0.4, t(lvl)),
      missChance: (lvl) => LERP(0.20, 0.0, t(lvl))
    }
  },
  {
    id: 'yosul',
    name: 'Йосул',
    sprite: 'йосул',
    cost: 10000,
    role: 'Молниеносные криты с кровотечением',
    color: '#f38ba8',
    damage: (lvl) => Math.round(LERP(60, 1200, t(lvl))),
    maxHp: (lvl) => Math.round(LERP(80, 1500, t(lvl))),
    speed: 210,
    attackRange: 56,
    attackCooldown: 0.5,
    critChance: (lvl) => LERP(0.35, 0.9, t(lvl)),
    critMult: 2.0,
    bleed: (lvl) => LERP(5, 60, t(lvl)),
    debuff: {
      key: 'berserk',
      label: 'Берсерк',
      lifesteal: (lvl) => LERP(0.0, 0.5, t(lvl)),
      knockoutTime: (lvl) => LERP(12, 3, t(lvl))
    }
  },
  {
    id: 'neversin',
    name: 'Неверсин',
    sprite: 'неверсин',
    cost: 20000,
    role: 'Тяжёлая бита: жёстко бьёт, но слабее Киви Катазайца',
    color: '#9e9e9e',
    damage: (lvl) => Math.round(LERP(110, 2400, t(lvl))),
    maxHp: (lvl) => Math.round(LERP(90, 1800, t(lvl))),
    speed: 165,
    attackRange: 78,
    attackCooldown: 1.1,
    debuff: {}
  },
  {
    id: 'kiwi',
    name: 'Киви Катазаец',
    sprite: 'киви катазаец',
    cost: 50000,
    role: 'Ваншотит обычных, сносит боссам пол-лица',
    color: '#b0ff6b',
    damage: (lvl) => Math.round(LERP(300, 5000, t(lvl))),
    maxHp: (lvl) => Math.round(LERP(150, 3000, t(lvl))),
    speed: 230,
    attackRange: 64,
    attackCooldown: 0.8,
    debuff: {
      key: 'cool_fatigue',
      label: 'Усталость от крутости',
      activeTime: (lvl) => LERP(12, 24, t(lvl)),
      chillTime: (lvl) => LERP(20, 6, t(lvl)),
      tax: (lvl) => LERP(0.20, 0.05, t(lvl))
    }
  }
];

export function getCompanion(id) {
  return COMPANIONS.find((c) => c.id === id) || null;
}

export function companionStats(def, level) {
  const lvl = Math.max(1, Math.min(25, Math.floor(level || 1)));
  const stats = {
    level: lvl,
    damage: def.damage(lvl),
    maxHp: def.maxHp(lvl),
    speed: def.speed,
    attackRange: def.attackRange,
    attackCooldown: def.attackCooldown,
    deathPenalty: 1 - t(lvl) * 0.85
  };
  if (def.vacuumRadius) stats.vacuumRadius = def.vacuumRadius(lvl);
  if (def.meowStun) stats.meowStun = def.meowStun(lvl);
  if (def.aoeRadius) stats.aoeRadius = def.aoeRadius(lvl);
  if (def.critChance) stats.critChance = def.critChance(lvl);
  if (def.critMult) stats.critMult = def.critMult;
  if (def.bleed) stats.bleed = def.bleed(lvl);
  stats.debuff = {};
  const d = def.debuff || {};
  for (const k in d) {
    if (typeof d[k] === 'function') stats.debuff[k] = d[k](lvl);
    else stats.debuff[k] = d[k];
  }
  return stats;
}

export function companionLevelCost(level) {
  return Math.round(80 * Math.pow(1.35, level - 1));
}
