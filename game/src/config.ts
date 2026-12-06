import { BiomeId, Rarity, SaveData } from './types';

export { AGENTS, AGENTS_LIST, AGENT_ORDER } from './data/agents';
export {
  BATTLE_PASS_TIERS,
  BP_MAX_TIER,
  BP_PREMIUM_PRICE,
  BP_XP_PER_TIER,
  getBattlePassTier,
  getXpForLevel,
} from './data/battlepass';
export { BOSSES, getBossForEncounter } from './data/bosses';
export { FLOORS, FLOOR_HEIGHT_METERS, getFloorForAltitude, TOTAL_FLOORS } from './data/floors';
export { OUTFITS, OUTFITS_LIST, OUTFIT_ORDER } from './data/outfits';
export { WEAPONS, WEAPONS_LIST, WEAPON_ORDER } from './data/weapons';

export const WORLD_WIDTH = 500;
export const GRAVITY = 1520;
export const JUMP_VELOCITY = -760;
export const SPRING_VELOCITY = -1320;
export const STOMP_VELOCITY = -880;
export const BOSS_STOMP_VELOCITY = -1040;
export const MOVE_ACCEL = 2800;
export const MAX_MOVE_SPEED = 460;
export const MOVE_DRAG = 0.86;
export const PIXELS_PER_METER = 6;
export const FIRST_BOSS_ALTITUDE = 2100;
export const BOSS_INTERVAL_METERS = 2800;
export const MAX_LIVES = 3;
export const HARDCORE_BASE_LIVES = 1;
export const HARDCORE_REWARD_MULT = 1.6;

export const FONT_DISPLAY = "'GameDisplay', 'Trebuchet MS', serif";
export const FONT_BODY = "'GameBody', 'Trebuchet MS', sans-serif";

export const RARITY_LABELS: Record<Rarity, string> = {
  common: 'Обычный',
  rare: 'Редкий',
  epic: 'Эпический',
  legendary: 'Легендарный',
  mythic: 'Мифический',
};

export const RARITY_COLORS: Record<Rarity, string> = {
  common: '#7f8c8d',
  rare: '#2980b9',
  epic: '#8e44ad',
  legendary: '#e67e22',
  mythic: '#e84393',
};

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 2,
  coins: 0,
  bestAltitude: 0,
  maxFloorReached: 1,
  bossesDefeated: 0,
  xp: 0,
  level: 1,
  bpXp: 0,
  bpPremium: false,
  bpClaimedFree: [],
  bpClaimedPremium: [],
  unlockedWeapons: ['fluffy'],
  unlockedOutfits: ['classic'],
  unlockedAgents: ['classic_bunny', 'custom'],
  equippedWeapon: 'fluffy',
  equippedOutfit: 'classic',
  equippedAgent: 'classic_bunny',
  customAgentImage: null,
  hardcoreMode: false,
  muted: false,
};

export const BIOME_NAMES: Record<BiomeId, string> = {
  meadow: 'Солнечный луг',
  clouds: 'Облачное королевство',
  cosmos: 'Звёздный космос',
};

export function getBiomeForAltitude(meters: number): BiomeId {
  if (meters >= 11900) return 'cosmos';
  if (meters >= 4200) return 'clouds';
  return 'meadow';
}
