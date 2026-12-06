export type Rarity = 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';

export type WeaponPattern =
  | 'single'
  | 'double'
  | 'triple'
  | 'spread5'
  | 'spread7'
  | 'laser'
  | 'dual_laser'
  | 'homing'
  | 'homing_swarm'
  | 'boomerang'
  | 'lightning'
  | 'ice'
  | 'rocket'
  | 'wave'
  | 'orbit';

export type WeaponId = string;
export type OutfitId = string;
export type AgentId = string;
export type BiomeId = 'meadow' | 'clouds' | 'cosmos';
export type GameScreen = 'title' | 'playing' | 'shop' | 'gameover';

export type BossPattern =
  | 'laser'
  | 'spread'
  | 'homing'
  | 'dash'
  | 'minions'
  | 'shield'
  | 'meteor'
  | 'shockwave';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  desc: string;
  rarity: Rarity;
  price: number;
  bpOnly?: boolean;
  cooldownMs: number;
  damage: number;
  pattern: WeaponPattern;
  projectileSpeed: number;
  piercing?: boolean;
  splashRadius?: number;
  slowFactor?: number;
  colorHex: string;
  colorInt: number;
  badgeBg: string;
  symbol: string;
  texture: string;
}

export interface OutfitDef {
  id: OutfitId;
  name: string;
  desc: string;
  rarity: Rarity;
  price: number;
  bpOnly?: boolean;
  /** Existing raster texture key for the 4 classic outfits; undefined for procedural outfits */
  textureKey?: string;
  imagePath?: string;
  scaleAdjust: number;
  /** Procedural visual styling for new outfits */
  suitColor: string;
  trimColor: string;
  hatStyle:
    | 'none'
    | 'crown'
    | 'hood'
    | 'helmet'
    | 'wizard'
    | 'pirate'
    | 'viking'
    | 'halo'
    | 'horns'
    | 'chef'
    | 'samurai'
    | 'headphones'
    | 'pharaoh'
    | 'shark'
    | 'bee'
    | 'dino'
    | 'unicorn'
    | 'visor';
  auraColor?: string;
}

export interface AgentPerks {
  jumpMult?: number; // e.g. 0.12 => +12% jump
  speedMult?: number; // e.g. 0.15 => +15% horizontal speed
  magnetBonus?: number; // extra magnet px
  critChance?: number; // 0..1 chance for 2x damage
  shieldIntervalSec?: number; // regenerating shield cooldown
  coinMult?: number; // extra carrot multiplier
  fireRateMult?: number; // faster shooting (e.g. 0.15 => 15% shorter cooldown)
  extraLives?: number; // +1 max heart
}

export interface AgentDef {
  id: AgentId;
  name: string;
  title: string;
  desc: string;
  rarity: Rarity;
  price: number;
  bpOnly?: boolean;
  isCustom?: boolean;
  furColor: string;
  bellyColor: string;
  earInnerColor: string;
  eyeColor: string;
  accessory:
    | 'none'
    | 'bow'
    | 'bandana'
    | 'goggles'
    | 'scarf'
    | 'glasses'
    | 'star_pin'
    | 'crown_mini'
    | 'visor'
    | 'earrings'
    | 'cape'
    | 'halo_mini'
    | 'antenna'
    | 'monocle';
  accessoryColor: string;
  perks: AgentPerks;
}

export interface FloorDef {
  floor: number; // 1..40
  name: string;
  baseBiome: BiomeId;
  skyTop: number;
  skyBottom: number;
  platTint: number;
  ambientColor: number;
  ambientKind: 'petal' | 'cloud' | 'snow' | 'ember' | 'star' | 'spark' | 'bubble';
}

export interface BossDef {
  id: string;
  index: number; // 1..28
  name: string;
  subtitle: string;
  floorMilestone: number;
  primaryPattern: BossPattern;
  secondaryPattern: BossPattern;
  baseHp: number;
  speed: number;
  rewardCoins: number;
  rewardXp: number;
  useRasterKey?: string;
  bodyShape: 'round' | 'hex' | 'diamond' | 'mech' | 'saucer' | 'dragon' | 'crown';
  primaryColor: string;
  secondaryColor: string;
  eyeColor: string;
  accentColor: string;
  weaponColor: number;
}

export type BattlePassRewardType = 'coins' | 'weapon' | 'outfit' | 'agent';

export interface BattlePassReward {
  type: BattlePassRewardType;
  amount?: number;
  itemId?: string;
  label: string;
}

export interface BattlePassTier {
  tier: number; // 1..30
  free: BattlePassReward;
  premium: BattlePassReward;
}

export interface SaveData {
  schemaVersion: number;
  coins: number;
  bestAltitude: number;
  maxFloorReached: number;
  bossesDefeated: number;
  xp: number;
  level: number;
  bpXp: number;
  bpPremium: boolean;
  bpClaimedFree: number[];
  bpClaimedPremium: number[];
  unlockedWeapons: WeaponId[];
  unlockedOutfits: OutfitId[];
  unlockedAgents: AgentId[];
  equippedWeapon: WeaponId;
  equippedOutfit: OutfitId;
  equippedAgent: AgentId;
  customAgentImage: string | null;
  hardcoreMode: boolean;
  muted: boolean;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  altitude: number;
  bestAltitude: number;
  floor: number;
  floorName: string;
  coins: number;
  runCoins: number;
  lives: number;
  maxLives: number;
  level: number;
  xp: number;
  hardcoreMode: boolean;
  biome: BiomeId;
  equippedWeapon: WeaponId;
  equippedOutfit: OutfitId;
  equippedAgent: AgentId;
  bossActive: boolean;
  bossName: string;
  bossHp: number;
  bossMaxHp: number;
  player: { x: number; y: number; vx: number; vy: number } | null;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  openShop(fromMidAir?: boolean): void;
  closeShop(): void;
  addCoins(amount: number): void;
  addXp(amount: number): void;
  spawnBossNow(bossIndex?: number): void;
  setHardcore(enabled: boolean): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
        set<T>(key: string, value: T): Promise<T>;
        delete(key: string): Promise<void>;
        clear(): Promise<void>;
        keys(): Promise<string[]>;
        onAutoSave?(
          callback: (reason: string) => Record<string, unknown> | unknown | void,
          options?: { intervalMs?: number; key?: string },
        ): () => void;
      };
      gamepad?: unknown;
      multiplayer?: unknown;
    };
  }
}
