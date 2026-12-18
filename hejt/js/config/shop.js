export const UPGRADES = [
  {
    id: 'armor',
    name: 'Броня',
    desc: 'Увеличивает максимальное ХП Квасоли',
    icon: '🛡',
    maxLevel: 20,
    baseValue: 20,
    perLevel: 20,
    valueLabel: (lvl) => `+${lvl * 20} ХП`,
    cost: (lvl) => 120 + lvl * lvl * 45
  },
  {
    id: 'sneakers',
    name: 'Кроссовки',
    desc: 'Повышает скорость передвижения',
    icon: '👟',
    maxLevel: 20,
    baseValue: 0,
    perLevel: 0.08,
    valueLabel: (lvl) => `+${Math.round(lvl * 8)}% скорость`,
    cost: (lvl) => 150 + lvl * lvl * 50
  },
  {
    id: 'magnet',
    name: 'Магнит монет',
    desc: 'Увеличивает радиус сбора монет',
    icon: '🧲',
    maxLevel: 15,
    baseValue: 0,
    perLevel: 22,
    valueLabel: (lvl) => `+${lvl * 22} радиус`,
    cost: (lvl) => 100 + lvl * lvl * 60
  },
  {
    id: 'charisma',
    name: 'Харизма',
    desc: 'Больше монет с каждого хейтера',
    icon: '✨',
    maxLevel: 20,
    baseValue: 0,
    perLevel: 0.06,
    valueLabel: (lvl) => `+${Math.round(lvl * 6)}% монет`,
    cost: (lvl) => 200 + lvl * lvl * 65
  },
  {
    id: 'motivation',
    name: 'Мотивация отряда',
    desc: 'Ослабляет дебаффы помощников',
    icon: '🔥',
    maxLevel: 15,
    baseValue: 0,
    perLevel: 0.03,
    valueLabel: (lvl) => `-${Math.round(lvl * 3)}% дебафф`,
    cost: (lvl) => 260 + lvl * lvl * 80
  }
];

export const POTIONS = [
  {
    id: 'heal',
    name: 'Хил',
    desc: 'Восстанавливает 60% ХП и поднимает Йосула',
    key: '1',
    price: 250,
    duration: 0,
    color: '#7ddc9c'
  },
  {
    id: 'rage',
    name: 'Ярость',
    desc: 'Двойной урон на 15 секунд',
    key: '2',
    price: 400,
    duration: 15,
    color: '#f2b8b5'
  },
  {
    id: 'shield',
    name: 'Щит',
    desc: 'Неуязвимость на 12 секунд',
    key: '3',
    price: 600,
    duration: 12,
    color: '#89b4fa'
  },
  {
    id: 'turbo',
    name: 'Турбо-энергетик',
    desc: 'x2 скорость и отключение дебаффов на 15 секунд',
    key: '4',
    price: 500,
    duration: 15,
    color: '#f9a825'
  }
];

export function getUpgrade(id) {
  return UPGRADES.find((u) => u.id === id) || null;
}

export function getPotion(id) {
  return POTIONS.find((p) => p.id === id) || null;
}
