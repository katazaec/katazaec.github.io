import {
  AGENTS,
  BATTLE_PASS_TIERS,
  BP_PREMIUM_PRICE,
  DEFAULT_SAVE,
  getBattlePassTier,
  getXpForLevel,
  OUTFITS,
  WEAPONS,
} from './config';
import { AgentId, BattlePassReward, OutfitId, SaveData, WeaponId } from './types';

const STORAGE_KEY = 'catbunny_save_v1';
const memoryFallback = new Map<string, string>();

let currentSave: SaveData = structuredClone(DEFAULT_SAVE);
let autoSaveUnsub: (() => void) | null = null;

function sanitizeNumber(val: unknown, fallback = 0, min = 0): number {
  if (typeof val === 'number' && Number.isFinite(val) && val >= min) {
    return Math.floor(val);
  }
  return fallback;
}

function sanitizeSave(raw: unknown): SaveData {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_SAVE);
  }
  const obj = raw as Partial<SaveData>;

  const validWeapons: WeaponId[] = Array.isArray(obj.unlockedWeapons)
    ? obj.unlockedWeapons.filter((w): w is WeaponId => typeof w === 'string' && w in WEAPONS)
    : ['fluffy'];
  if (!validWeapons.includes('fluffy')) validWeapons.unshift('fluffy');

  const validOutfits: OutfitId[] = Array.isArray(obj.unlockedOutfits)
    ? obj.unlockedOutfits.filter((o): o is OutfitId => typeof o === 'string' && o in OUTFITS)
    : ['classic'];
  if (!validOutfits.includes('classic')) validOutfits.unshift('classic');

  const validAgents: AgentId[] = Array.isArray(obj.unlockedAgents)
    ? obj.unlockedAgents.filter((a): a is AgentId => typeof a === 'string' && a in AGENTS)
    : ['classic_bunny', 'custom'];
  if (!validAgents.includes('classic_bunny')) validAgents.unshift('classic_bunny');
  if (!validAgents.includes('custom')) validAgents.push('custom');

  const equippedWeapon: WeaponId =
    obj.equippedWeapon && validWeapons.includes(obj.equippedWeapon)
      ? obj.equippedWeapon
      : 'fluffy';

  const equippedOutfit: OutfitId =
    obj.equippedOutfit && validOutfits.includes(obj.equippedOutfit)
      ? obj.equippedOutfit
      : 'classic';

  const equippedAgent: AgentId =
    obj.equippedAgent && validAgents.includes(obj.equippedAgent)
      ? obj.equippedAgent
      : 'classic_bunny';

  const claimedFree = Array.isArray(obj.bpClaimedFree)
    ? obj.bpClaimedFree.filter((n): n is number => typeof n === 'number' && Number.isFinite(n))
    : [];

  const claimedPrem = Array.isArray(obj.bpClaimedPremium)
    ? obj.bpClaimedPremium.filter((n): n is number => typeof n === 'number' && Number.isFinite(n))
    : [];

  const customImg =
    typeof obj.customAgentImage === 'string' && obj.customAgentImage.startsWith('data:image/')
      ? obj.customAgentImage
      : null;

  return {
    schemaVersion: 2,
    coins: sanitizeNumber(obj.coins, 0, 0),
    bestAltitude: sanitizeNumber(obj.bestAltitude, 0, 0),
    maxFloorReached: sanitizeNumber(obj.maxFloorReached, 1, 1),
    bossesDefeated: sanitizeNumber(obj.bossesDefeated, 0, 0),
    xp: sanitizeNumber(obj.xp, 0, 0),
    level: sanitizeNumber(obj.level, 1, 1),
    bpXp: sanitizeNumber(obj.bpXp, 0, 0),
    bpPremium: Boolean(obj.bpPremium),
    bpClaimedFree: claimedFree,
    bpClaimedPremium: claimedPrem,
    unlockedWeapons: validWeapons,
    unlockedOutfits: validOutfits,
    unlockedAgents: validAgents,
    equippedWeapon,
    equippedOutfit,
    equippedAgent,
    customAgentImage: customImg,
    hardcoreMode: Boolean(obj.hardcoreMode),
    muted: Boolean(obj.muted),
  };
}

function readLocalFallback(): unknown {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    const mem = memoryFallback.get(STORAGE_KEY);
    if (mem) {
      try {
        return JSON.parse(mem);
      } catch {
        return null;
      }
    }
  }
  return null;
}

function writeLocalFallback(data: SaveData): void {
  const json = JSON.stringify(data);
  try {
    window.localStorage.setItem(STORAGE_KEY, json);
  } catch {
    memoryFallback.set(STORAGE_KEY, json);
  }
}

export function getSave(): SaveData {
  return currentSave;
}

export async function hydrateSave(): Promise<SaveData> {
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage) {
    try {
      const loaded = await Promise.race([
        pfStorage.get<SaveData>(STORAGE_KEY, undefined),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 600)),
      ]);
      if (loaded) {
        currentSave = sanitizeSave(loaded);
      }
    } catch {
      currentSave = sanitizeSave(readLocalFallback());
    }

    if (pfStorage.onAutoSave && !autoSaveUnsub) {
      autoSaveUnsub = pfStorage.onAutoSave(
        () => ({ [STORAGE_KEY]: currentSave }),
        { intervalMs: 10000 },
      );
    }
  } else {
    currentSave = sanitizeSave(readLocalFallback());
  }
  return currentSave;
}

export function persistSave(): void {
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage) {
    pfStorage.set(STORAGE_KEY, currentSave).catch(() => {
      writeLocalFallback(currentSave);
    });
  } else {
    writeLocalFallback(currentSave);
  }
}

export function addBankCoins(amount: number): void {
  if (!Number.isFinite(amount) || amount <= 0) return;
  currentSave.coins += Math.floor(amount);
  persistSave();
}

export interface XpGainResult {
  leveledUp: boolean;
  newLevel: number;
  levelBonusCoins: number;
}

export function addPlayerXp(amount: number): XpGainResult {
  if (!Number.isFinite(amount) || amount <= 0) {
    return { leveledUp: false, newLevel: currentSave.level, levelBonusCoins: 0 };
  }
  const gained = Math.floor(amount);
  currentSave.xp += gained;
  currentSave.bpXp += gained;

  let leveledUp = false;
  let levelBonusCoins = 0;

  while (currentSave.xp >= getXpForLevel(currentSave.level)) {
    currentSave.xp -= getXpForLevel(currentSave.level);
    currentSave.level += 1;
    const bonus = 10 + Math.min(40, currentSave.level * 2);
    currentSave.coins += bonus;
    levelBonusCoins += bonus;
    leveledUp = true;
  }

  persistSave();
  return { leveledUp, newLevel: currentSave.level, levelBonusCoins };
}

export function updateBestAltitude(meters: number, floor = 1): boolean {
  const m = Math.floor(meters);
  let changed = false;
  if (floor > currentSave.maxFloorReached) {
    currentSave.maxFloorReached = Math.floor(floor);
    changed = true;
  }
  let isNewRecord = false;
  if (m > currentSave.bestAltitude) {
    currentSave.bestAltitude = m;
    isNewRecord = true;
    changed = true;
  }
  if (changed) persistSave();
  return isNewRecord;
}

export function incrementBossesDefeated(): void {
  currentSave.bossesDefeated += 1;
  persistSave();
}

export function setHardcoreMode(enabled: boolean): void {
  currentSave.hardcoreMode = Boolean(enabled);
  persistSave();
}

export function setCustomAgentImage(dataUrl: string | null): void {
  currentSave.customAgentImage = dataUrl;
  if (dataUrl) {
    if (!currentSave.unlockedAgents.includes('custom')) {
      currentSave.unlockedAgents.push('custom');
    }
    currentSave.equippedAgent = 'custom';
  }
  persistSave();
}

export function setMutedState(muted: boolean): void {
  currentSave.muted = muted;
  persistSave();
}

function grantBattlePassReward(reward: BattlePassReward): void {
  if (reward.type === 'coins' && reward.amount) {
    currentSave.coins += reward.amount;
  } else if (reward.type === 'weapon' && reward.itemId && reward.itemId in WEAPONS) {
    if (!currentSave.unlockedWeapons.includes(reward.itemId)) {
      currentSave.unlockedWeapons.push(reward.itemId);
    } else {
      currentSave.coins += 45;
    }
  } else if (reward.type === 'outfit' && reward.itemId && reward.itemId in OUTFITS) {
    if (!currentSave.unlockedOutfits.includes(reward.itemId)) {
      currentSave.unlockedOutfits.push(reward.itemId);
    } else {
      currentSave.coins += 45;
    }
  } else if (reward.type === 'agent' && reward.itemId && reward.itemId in AGENTS) {
    if (!currentSave.unlockedAgents.includes(reward.itemId)) {
      currentSave.unlockedAgents.push(reward.itemId);
    } else {
      currentSave.coins += 60;
    }
  }
}

export function buyBattlePassPremium(): boolean {
  if (currentSave.bpPremium || currentSave.coins < BP_PREMIUM_PRICE) return false;
  currentSave.coins -= BP_PREMIUM_PRICE;
  currentSave.bpPremium = true;
  persistSave();
  return true;
}

export function claimBattlePassReward(tier: number, track: 'free' | 'premium'): boolean {
  const currentTier = getBattlePassTier(currentSave.bpXp);
  if (tier > currentTier) return false;
  if (track === 'premium' && !currentSave.bpPremium) return false;

  const claimedArr = track === 'free' ? currentSave.bpClaimedFree : currentSave.bpClaimedPremium;
  if (claimedArr.includes(tier)) return false;

  const def = BATTLE_PASS_TIERS.find((t) => t.tier === tier);
  if (!def) return false;

  claimedArr.push(tier);
  grantBattlePassReward(track === 'free' ? def.free : def.premium);
  persistSave();
  return true;
}

export function claimAllAvailableBattlePass(): number {
  const currentTier = getBattlePassTier(currentSave.bpXp);
  let count = 0;
  for (const def of BATTLE_PASS_TIERS) {
    if (def.tier > currentTier) break;
    if (!currentSave.bpClaimedFree.includes(def.tier)) {
      currentSave.bpClaimedFree.push(def.tier);
      grantBattlePassReward(def.free);
      count++;
    }
    if (currentSave.bpPremium && !currentSave.bpClaimedPremium.includes(def.tier)) {
      currentSave.bpClaimedPremium.push(def.tier);
      grantBattlePassReward(def.premium);
      count++;
    }
  }
  if (count > 0) persistSave();
  return count;
}

export function countUnclaimedBattlePassRewards(): number {
  const currentTier = getBattlePassTier(currentSave.bpXp);
  let count = 0;
  for (const def of BATTLE_PASS_TIERS) {
    if (def.tier > currentTier) break;
    if (!currentSave.bpClaimedFree.includes(def.tier)) count++;
    if (currentSave.bpPremium && !currentSave.bpClaimedPremium.includes(def.tier)) count++;
  }
  return count;
}
