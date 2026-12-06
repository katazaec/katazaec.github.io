import { BattlePassTier } from '../types';

export const BP_PREMIUM_PRICE = 650;
export const BP_XP_PER_TIER = 320;
export const BP_MAX_TIER = 30;

export function getXpForLevel(level: number): number {
  const lv = Math.max(1, level);
  return Math.floor(180 + (lv - 1) * 110 + Math.pow(lv - 1, 1.45) * 32);
}

export function getBattlePassTier(bpXp: number): number {
  return Math.min(BP_MAX_TIER, Math.floor(Math.max(0, bpXp) / BP_XP_PER_TIER) + 1);
}

export const BATTLE_PASS_TIERS: BattlePassTier[] = [
  { tier: 1, free: { type: 'coins', amount: 12, label: '12 🥕' }, premium: { type: 'coins', amount: 25, label: '25 🥕' } },
  { tier: 2, free: { type: 'coins', amount: 15, label: '15 🥕' }, premium: { type: 'weapon', itemId: 'carrot_twin', label: 'Парные морковки' } },
  { tier: 3, free: { type: 'outfit', itemId: 'bee_suit', label: 'Пчела-Гроза' }, premium: { type: 'coins', amount: 35, label: '35 🥕' } },
  { tier: 4, free: { type: 'coins', amount: 18, label: '18 🥕' }, premium: { type: 'agent', itemId: 'peach', label: 'Агент Персик' } },
  { tier: 5, free: { type: 'weapon', itemId: 'ice_shard', label: 'Ледяные иглы' }, premium: { type: 'outfit', itemId: 'star_wizard', label: 'Звёздный Маг' } },
  { tier: 6, free: { type: 'coins', amount: 22, label: '22 🥕' }, premium: { type: 'coins', amount: 45, label: '45 🥕' } },
  { tier: 7, free: { type: 'agent', itemId: 'minty', label: 'Агент Мятка' }, premium: { type: 'weapon', itemId: 'lightning_arc', label: 'Грозовая катушка' } },
  { tier: 8, free: { type: 'coins', amount: 26, label: '26 🥕' }, premium: { type: 'coins', amount: 55, label: '55 🥕' } },
  { tier: 9, free: { type: 'outfit', itemId: 'pirate_sky', label: 'Пират Облаков' }, premium: { type: 'agent', itemId: 'lavender', label: 'Агент Лаванда' } },
  { tier: 10, free: { type: 'weapon', itemId: 'boomerang_blade', label: 'Бумеранг-лист' }, premium: { type: 'outfit', itemId: 'astro_omega', label: 'Астронавт Омега' } },
  { tier: 11, free: { type: 'coins', amount: 30, label: '30 🥕' }, premium: { type: 'coins', amount: 65, label: '65 🥕' } },
  { tier: 12, free: { type: 'coins', amount: 34, label: '34 🥕' }, premium: { type: 'weapon', itemId: 'dual_laser', label: 'Двойной лазер' } },
  { tier: 13, free: { type: 'agent', itemId: 'sky_bolt', label: 'Агент Молния' }, premium: { type: 'coins', amount: 75, label: '75 🥕' } },
  { tier: 14, free: { type: 'coins', amount: 38, label: '38 🥕' }, premium: { type: 'outfit', itemId: 'cyber_punk', label: 'Кибер-Панк' } },
  { tier: 15, free: { type: 'weapon', itemId: 'mini_rocket', label: 'Морковная ракета' }, premium: { type: 'agent', itemId: 'nebula_cat', label: 'Агент Небула' } },
  { tier: 16, free: { type: 'coins', amount: 42, label: '42 🥕' }, premium: { type: 'coins', amount: 85, label: '85 🥕' } },
  { tier: 17, free: { type: 'outfit', itemId: 'neon_dj', label: 'Неоновый Диджей' }, premium: { type: 'weapon', itemId: 'bee_swarm', label: 'Рой мини-ракет' } },
  { tier: 18, free: { type: 'coins', amount: 48, label: '48 🥕' }, premium: { type: 'coins', amount: 95, label: '95 🥕' } },
  { tier: 19, free: { type: 'agent', itemId: 'frostbite', label: 'Агент Иней' }, premium: { type: 'outfit', itemId: 'dragon_fire', label: 'Огненный Дракон' } },
  { tier: 20, free: { type: 'weapon', itemId: 'orbit_chakram', label: 'Орбитальные диски' }, premium: { type: 'weapon', itemId: 'rainbow_prism', label: 'Радужная призма' } },
  { tier: 21, free: { type: 'coins', amount: 55, label: '55 🥕' }, premium: { type: 'coins', amount: 110, label: '110 🥕' } },
  { tier: 22, free: { type: 'outfit', itemId: 'samurai_red', label: 'Самурай Заката' }, premium: { type: 'agent', itemId: 'valkyrie', label: 'Агент Валькирия' } },
  { tier: 23, free: { type: 'coins', amount: 62, label: '62 🥕' }, premium: { type: 'coins', amount: 125, label: '125 🥕' } },
  { tier: 24, free: { type: 'weapon', itemId: 'tesla_storm', label: 'Шторм Теслы' }, premium: { type: 'outfit', itemId: 'rainbow_slime', label: 'Радужный Призрак' } },
  { tier: 25, free: { type: 'agent', itemId: 'astro_luna', label: 'Агент Луна' }, premium: { type: 'agent', itemId: 'titan_bunny', label: 'Агент Титан' } },
  { tier: 26, free: { type: 'coins', amount: 72, label: '72 🥕' }, premium: { type: 'coins', amount: 140, label: '140 🥕' } },
  { tier: 27, free: { type: 'outfit', itemId: 'sky_angel', label: 'Ангел Небес' }, premium: { type: 'weapon', itemId: 'galaxy_swarm', label: 'Галактический рой' } },
  { tier: 28, free: { type: 'coins', amount: 85, label: '85 🥕' }, premium: { type: 'coins', amount: 180, label: '180 🥕' } },
  { tier: 29, free: { type: 'weapon', itemId: 'quantum_sniper', label: 'Квантовая винтовка' }, premium: { type: 'outfit', itemId: 'golden_champ', label: 'Золотой Чемпион' } },
  { tier: 30, free: { type: 'coins', amount: 120, label: '120 🥕' }, premium: { type: 'weapon', itemId: 'void_annihilator', label: 'Аннигилятор Бездны' } },
];
