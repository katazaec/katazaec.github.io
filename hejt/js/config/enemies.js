export const ENEMY_DEFS = [
  { id: 'normal', name: 'Обычный хейтер', desc: 'Классика: бежит и бьёт. Основа любой волны.', icon: '', hp: 40, dmg: 8, speed: 72, scale: 1.0, color: '#b0bec5', xp: 12, coins: 8, minWorld: 0, weight: 1.0, attackRange: 70, cooldown: 1.3 },
  { id: 'fast', name: 'Шустрый хейтер', desc: 'Быстрый, но хрупкий. Не дай себя окружить.', icon: '»', hp: 26, dmg: 6, speed: 132, scale: 0.85, color: '#80cbc4', xp: 10, coins: 7, minWorld: 0, weight: 0.7, attackRange: 70, cooldown: 1.1 },
  { id: 'tank', name: 'Танк-хейтер', desc: 'Медленный, с щитом. Щит режется тяжёлыми ударами.', icon: '⬢', hp: 130, dmg: 14, speed: 54, scale: 1.3, color: '#f9a825', xp: 26, coins: 20, minWorld: 0, weight: 0.45, shield: true, attackRange: 74, cooldown: 1.3 },
  { id: 'thrower', name: 'Метатель', desc: 'Держит дистанцию и кидает снаряды.', icon: '◆', hp: 48, dmg: 9, speed: 58, scale: 1.0, color: '#ce93d8', xp: 16, coins: 12, minWorld: 0, weight: 0.45, ranged: true, attackRange: 280, cooldown: 2.4, projectile: { speed: 300, vyRatio: 0.73, size: 9, color: '#ff8a80' } },
  { id: 'brute', name: 'Громила', desc: 'Толстый и сильный. Хорошо держит удар.', icon: '✹', hp: 95, dmg: 16, speed: 62, scale: 1.35, color: '#ef5350', xp: 24, coins: 18, minWorld: 2, weight: 0.28, attackRange: 78, cooldown: 1.4, knockbackResist: 0.25 },
  { id: 'bomber', name: 'Подрывник', desc: 'Взрывается после смерти. Успей отбежать!', icon: '◉', hp: 55, dmg: 20, speed: 104, scale: 1.0, color: '#ff7043', xp: 20, coins: 16, minWorld: 4, weight: 0.2, attackRange: 70, cooldown: 1.2, explode: 110 },
  { id: 'shielded', name: 'Щитоносец', desc: 'Щит восстанавливается, если не ломать его.', icon: '◈', hp: 70, dmg: 10, speed: 70, scale: 1.05, color: '#90caf9', xp: 20, coins: 15, minWorld: 6, weight: 0.25, shield: true, regenShield: 5, attackRange: 72, cooldown: 1.3 },
  { id: 'healer', name: 'Целитель', desc: 'Лечит соседних хейтеров. Убей первым.', icon: '+', hp: 60, dmg: 7, speed: 68, scale: 1.0, color: '#a5d6a7', xp: 22, coins: 18, minWorld: 8, weight: 0.18, attackRange: 70, cooldown: 1.4, healAura: 220, healAmount: 0.12, healEvery: 4 },
  { id: 'summoner', name: 'Призыватель', desc: 'Призывает шустрых хейтеров, пока жив.', icon: '✦', hp: 75, dmg: 8, speed: 55, scale: 1.1, color: '#ba68c8', xp: 26, coins: 20, minWorld: 10, weight: 0.16, ranged: true, attackRange: 260, cooldown: 2.6, projectile: { speed: 280, vyRatio: 0.73, size: 9, color: '#e1bee7' }, summon: { every: 6, max: 3, type: 'fast' } },
  { id: 'splitter', name: 'Делящийся', desc: 'После смерти распадается на двух шустрых.', icon: '❂', hp: 85, dmg: 10, speed: 80, scale: 1.15, color: '#ffb74d', xp: 22, coins: 16, minWorld: 12, weight: 0.22, attackRange: 72, cooldown: 1.3, split: { count: 2, type: 'fast' } },
  { id: 'dasher', name: 'Рывковик', desc: 'Замирает на миг и делает рывок вперёд.', icon: '↯', hp: 50, dmg: 14, speed: 78, scale: 0.95, color: '#4dd0e1', xp: 20, coins: 16, minWorld: 15, weight: 0.22, attackRange: 74, cooldown: 1.2, dash: { range: 420, speed: 3.6, windup: 0.45, dur: 0.32, cooldown: 3.0 } },
  { id: 'archer', name: 'Лучник', desc: 'Стреляет быстрыми стрелами с дальней дистанции.', icon: '➤', hp: 42, dmg: 11, speed: 66, scale: 0.95, color: '#81c784', xp: 20, coins: 15, minWorld: 18, weight: 0.24, ranged: true, attackRange: 360, cooldown: 2.0, projectile: { speed: 460, vyRatio: 0.5, size: 7, color: '#aed581', life: 2.2 } },
  { id: 'mage', name: 'Маг', desc: 'Медленный самонаводящийся шар магии.', icon: '✧', hp: 46, dmg: 12, speed: 56, scale: 1.0, color: '#b39ddb', xp: 24, coins: 18, minWorld: 22, weight: 0.2, ranged: true, attackRange: 330, cooldown: 2.4, projectile: { speed: 230, vyRatio: 0.6, size: 11, color: '#b388ff', homing: 2.2, life: 4.5 } },
  { id: 'sniper', name: 'Снайпер', desc: 'Дальний и очень болезненный выстрел. Прячься.', icon: '◎', hp: 40, dmg: 22, speed: 50, scale: 1.0, color: '#ffd54f', xp: 26, coins: 20, minWorld: 26, weight: 0.15, ranged: true, attackRange: 640, cooldown: 3.2, projectile: { speed: 760, vyRatio: 0.18, size: 6, color: '#fff176', life: 2.0 } },
  { id: 'spinner', name: 'Вихрь', desc: 'Крутится и бьёт по кругу. Не подходи вплотную.', icon: '✺', hp: 90, dmg: 12, speed: 85, scale: 1.15, color: '#f48fb1', xp: 24, coins: 18, minWorld: 30, weight: 0.18, attackRange: 92, cooldown: 1.8, spin: true },
  { id: 'ghost', name: 'Призрак', desc: 'Часто уклоняется от ударов. Спасает огонь по площади.', icon: '◌', hp: 35, dmg: 9, speed: 112, scale: 0.95, color: '#cfd8dc', xp: 18, coins: 14, minWorld: 35, weight: 0.2, attackRange: 72, cooldown: 1.1, evade: 0.32 },
  { id: 'armored', name: 'Броненосец', desc: 'Постоянно снижает получаемый урон на 35%.', icon: '▣', hp: 110, dmg: 13, speed: 60, scale: 1.2, color: '#78909c', xp: 26, coins: 20, minWorld: 40, weight: 0.2, attackRange: 74, cooldown: 1.3, armor: 0.35 },
  { id: 'poisoner', name: 'Отравитель', desc: 'Его плевки отравляют Квасолю на несколько секунд.', icon: '≈', hp: 48, dmg: 8, speed: 74, scale: 1.0, color: '#9ccc65', xp: 22, coins: 17, minWorld: 45, weight: 0.18, ranged: true, attackRange: 250, cooldown: 2.2, projectile: { speed: 280, vyRatio: 0.6, size: 10, color: '#9ccc65', poison: 0.45, life: 3 } },
  { id: 'blocker', name: 'Заслон', desc: 'Щит и аура: соседние хейтеры получают меньше урона.', icon: '⬟', hp: 100, dmg: 9, speed: 48, scale: 1.35, color: '#8d6e63', xp: 26, coins: 22, minWorld: 55, weight: 0.16, attackRange: 76, cooldown: 1.4, shield: true, blocker: true, auraRange: 170, auraReduce: 0.3 },
  { id: 'elite', name: 'Элита', desc: 'Мини-босс: много здоровья, щит и стойкость к отбрасыванию.', icon: '★', hp: 220, dmg: 18, speed: 95, scale: 1.45, color: '#ffd740', xp: 60, coins: 50, minWorld: 65, weight: 0.1, attackRange: 82, cooldown: 1.2, shield: true, knockbackResist: 0.5, elite: true }
];

export const ENEMY_BASE = {};
for (const def of ENEMY_DEFS) ENEMY_BASE[def.id] = def;

export const ENEMY_TYPES = ENEMY_DEFS.map((def) => ({
  id: def.id,
  name: def.name,
  desc: def.desc,
  icon: def.icon,
  color: def.color,
  minWorld: def.minWorld
}));

export function getEnemyDef(type) {
  return ENEMY_BASE[type] || ENEMY_BASE.normal;
}
