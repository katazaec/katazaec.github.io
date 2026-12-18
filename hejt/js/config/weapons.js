export const WEAPONS = [
  { id: 'carrot', name: 'Свежая морковка', tier: 0, type: 'melee', damage: 10, attackSpeed: 3.2, range: 55, price: 0, color: '#ff8a3d', swing: { width: 34, arc: 1.1 } },
  { id: 'slipper', name: 'Тапок', tier: 0, type: 'melee', damage: 12, attackSpeed: 2.8, range: 60, price: 150, color: '#c98b6b', swing: { width: 36, arc: 1.0 } },
  { id: 'pan', name: 'Сковородка', tier: 0, type: 'melee', damage: 16, attackSpeed: 2.5, range: 65, price: 300, color: '#9aa0a6', swing: { width: 40, arc: 1.2 } },
  { id: 'keyboard', name: 'Клавиатура', tier: 0, type: 'melee', damage: 14, attackSpeed: 3.0, range: 58, price: 250, color: '#5f6368', swing: { width: 38, arc: 1.0 } },
  { id: 'belt', name: 'Ремень', tier: 0, type: 'melee', damage: 18, attackSpeed: 2.6, range: 62, price: 400, color: '#6d4c2f', swing: { width: 40, arc: 1.1 } },
  { id: 'fork', name: 'Вилка', tier: 0, type: 'melee', damage: 22, attackSpeed: 2.4, range: 50, price: 550, color: '#cfd8dc', swing: { width: 30, arc: 0.9 } },
  { id: 'mop', name: 'Швабра', tier: 0, type: 'melee', damage: 20, attackSpeed: 2.2, range: 80, price: 700, color: '#8d6e63', swing: { width: 50, arc: 1.2 } },
  { id: 'ladle', name: 'Поварёшка', tier: 0, type: 'melee', damage: 17, attackSpeed: 2.7, range: 56, price: 650, color: '#b0bec5', swing: { width: 34, arc: 1.0 } },
  { id: 'slingshot', name: 'Рогатка', tier: 0, type: 'ranged', damage: 15, attackSpeed: 1.8, range: 90, price: 800, color: '#8d6e63', projectile: { speed: 520, size: 6, color: '#ffd180', pierce: 0 } },
  { id: 'fist', name: 'Кулак Квасоли', tier: 0, type: 'melee', damage: 24, attackSpeed: 2.0, range: 60, price: 1000, color: '#ffcc80', swing: { width: 42, arc: 1.3 } },

  { id: 'yosul_knife', name: 'Нож Йосула', tier: 1, type: 'melee', damage: 45, attackSpeed: 3.4, range: 60, price: 1500, color: '#e0e0e0', swing: { width: 32, arc: 0.9 }, bleed: 8 },
  { id: 'chainsaw', name: 'Бензопила', tier: 1, type: 'melee', damage: 55, attackSpeed: 3.0, range: 70, price: 2200, color: '#d84315', swing: { width: 46, arc: 1.1 } },
  { id: 'bat', name: 'Бита', tier: 1, type: 'melee', damage: 50, attackSpeed: 2.4, range: 75, price: 1800, color: '#a1887f', swing: { width: 48, arc: 1.2 } },
  { id: 'katana', name: 'Катана', tier: 1, type: 'melee', damage: 60, attackSpeed: 2.8, range: 80, price: 2600, color: '#b0bec5', swing: { width: 52, arc: 1.3 } },
  { id: 'bow', name: 'Лук', tier: 1, type: 'ranged', damage: 48, attackSpeed: 2.0, range: 95, price: 1700, color: '#8d6e63', projectile: { speed: 680, size: 6, color: '#aed581', pierce: 1 } },
  { id: 'shotgun', name: 'Дробовик', tier: 1, type: 'ranged', damage: 70, attackSpeed: 1.3, range: 85, price: 3000, color: '#5d4037', projectile: { speed: 560, size: 9, color: '#ffab40', pierce: 0, spread: 3 } },
  { id: 'uzi', name: 'Узи', tier: 1, type: 'ranged', damage: 30, attackSpeed: 5.0, range: 90, price: 2800, color: '#455a64', projectile: { speed: 760, size: 5, color: '#ffe082', pierce: 0 } },
  { id: 'machete', name: 'Мачете', tier: 1, type: 'melee', damage: 58, attackSpeed: 2.6, range: 72, price: 2400, color: '#cfd8dc', swing: { width: 46, arc: 1.2 } },
  { id: 'taser', name: 'Электрошокер', tier: 1, type: 'melee', damage: 65, attackSpeed: 2.1, range: 65, price: 3200, color: '#4dd0e1', swing: { width: 38, arc: 1.0 }, stun: 0.8 },
  { id: 'crossbow', name: 'Арбалет', tier: 1, type: 'ranged', damage: 85, attackSpeed: 1.2, range: 100, price: 3600, color: '#795548', projectile: { speed: 900, size: 7, color: '#bcaaa4', pierce: 2 } },

  { id: 'ak47', name: 'АК-47', tier: 2, type: 'ranged', damage: 95, attackSpeed: 6.0, range: 100, price: 7000, color: '#5d4037', projectile: { speed: 980, size: 5, color: '#ffcc80', pierce: 0 } },
  { id: 'grenade_launcher', name: 'Гранатомёт', tier: 2, type: 'ranged', damage: 180, attackSpeed: 0.9, range: 80, price: 9000, color: '#455a64', projectile: { speed: 480, size: 12, color: '#7cb342', pierce: 0, explode: 90 } },
  { id: 'flamethrower', name: 'Огнемёт', tier: 2, type: 'ranged', damage: 60, attackSpeed: 8.0, range: 70, price: 8500, color: '#d84315', projectile: { speed: 380, size: 14, color: '#ff7043', pierce: 2, life: 0.4 } },
  { id: 'sniper', name: 'Снайперка', tier: 2, type: 'ranged', damage: 300, attackSpeed: 0.7, range: 140, price: 11000, color: '#37474f', projectile: { speed: 1600, size: 5, color: '#ffeb3b', pierce: 3 } },
  { id: 'minigun', name: 'Миниган', tier: 2, type: 'ranged', damage: 80, attackSpeed: 12.0, range: 95, price: 13000, color: '#546e7a', projectile: { speed: 1000, size: 4, color: '#ffe082', pierce: 0 } },
  { id: 'rocket', name: 'Ракетница', tier: 2, type: 'ranged', damage: 220, attackSpeed: 1.1, range: 90, price: 10000, color: '#6d4c41', projectile: { speed: 640, size: 11, color: '#ff5252', pierce: 0, explode: 110 } },
  { id: 'plasmagun', name: 'Плазмаган', tier: 2, type: 'ranged', damage: 140, attackSpeed: 3.0, range: 100, price: 12000, color: '#7c4dff', projectile: { speed: 900, size: 10, color: '#b388ff', pierce: 1 } },
  { id: 'tesla', name: 'Тесла-пушка', tier: 2, type: 'ranged', damage: 120, attackSpeed: 4.0, range: 90, price: 11500, color: '#00e5ff', projectile: { speed: 1000, size: 8, color: '#84ffff', pierce: 2, chain: true } },
  { id: 'laser_sword', name: 'Лазерный меч', tier: 2, type: 'melee', damage: 260, attackSpeed: 3.2, range: 85, price: 14000, color: '#18ffff', swing: { width: 56, arc: 1.4 } },
  { id: 'graviton', name: 'Гравитон', tier: 2, type: 'ranged', damage: 200, attackSpeed: 2.0, range: 95, price: 16000, color: '#b0bec5', projectile: { speed: 720, size: 15, color: '#e1f5fe', pierce: 4 } },

  { id: 'banhammer', name: 'Банхаммер', tier: 3, type: 'melee', damage: 520, attackSpeed: 2.2, range: 100, price: 42000, color: '#ffb300', swing: { width: 70, arc: 1.5 } },
  { id: 'dox_decoder', name: 'Дешифратор доксеров', tier: 3, type: 'ranged', damage: 600, attackSpeed: 3.5, range: 120, price: 55000, color: '#00e676', projectile: { speed: 1200, size: 11, color: '#69f0ae', pierce: 2 } },
  { id: 'kiwi_cannon', name: 'Киви-пушка', tier: 3, type: 'ranged', damage: 700, attackSpeed: 4.0, range: 110, price: 60000, color: '#8bc34a', projectile: { speed: 1100, size: 14, color: '#c5e1a5', pierce: 2, explode: 80 } },
  { id: 'god_weapon', name: 'Оружие Бога', tier: 3, type: 'ranged', damage: 1200, attackSpeed: 3.0, range: 140, price: 120000, color: '#ffd740', projectile: { speed: 1500, size: 16, color: '#fff59d', pierce: 6, explode: 120 } },
  { id: 'blackhole', name: 'Чёрная дыра', tier: 3, type: 'ranged', damage: 900, attackSpeed: 2.5, range: 100, price: 95000, color: '#7c4dff', projectile: { speed: 600, size: 20, color: '#311b92', pierce: 6, explode: 140 } },
  { id: 'quantum_hammer', name: 'Квантовый молот', tier: 3, type: 'melee', damage: 800, attackSpeed: 2.6, range: 95, price: 85000, color: '#40c4ff', swing: { width: 68, arc: 1.4 } },
  { id: 'hate_banish', name: 'Изгнание хейта', tier: 3, type: 'ranged', damage: 1000, attackSpeed: 3.2, range: 120, price: 110000, color: '#ff6b9d', projectile: { speed: 1300, size: 13, color: '#ff8fb1', pierce: 3, explode: 100 } },
  { id: 'space_cutter', name: 'Космический резак', tier: 3, type: 'melee', damage: 950, attackSpeed: 3.0, range: 100, price: 100000, color: '#b388ff', swing: { width: 64, arc: 1.6 } },
  { id: 'singularity', name: 'Сингулярность', tier: 3, type: 'ranged', damage: 1500, attackSpeed: 2.0, range: 130, price: 150000, color: '#e040fb', projectile: { speed: 900, size: 22, color: '#ea80fc', pierce: 8, explode: 170 } },
  { id: 'absolute_pan', name: 'Абсолютная сковорода', tier: 3, type: 'melee', damage: 2000, attackSpeed: 2.4, range: 110, price: 250000, color: '#ffe082', swing: { width: 80, arc: 1.7 } }
];

export function getWeapon(id) {
  return WEAPONS.find((w) => w.id === id) || WEAPONS[0];
}
