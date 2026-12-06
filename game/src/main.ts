import Phaser from 'phaser';
import { FLOORS } from './config';
import { addBankCoins, addPlayerXp, getSave, setHardcoreMode } from './platform';
import { BootScene } from './scenes/BootScene';
import { GameScene } from './scenes/GameScene';
import { TitleScene } from './scenes/TitleScene';
import { shopUI } from './shopUI';
import { GameStateSnapshot } from './types';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#8fd3ff',
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  render: {
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
  },
  scene: [BootScene, TitleScene, GameScene],
};

const phaserGame = new Phaser.Game(config);

// Handle WebGL context loss gracefully
phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
});

function getActiveGameScene(): GameScene | null {
  if (phaserGame.scene.isActive('GameScene')) {
    return phaserGame.scene.getScene('GameScene') as GameScene;
  }
  return null;
}

function getActiveTitleScene(): TitleScene | null {
  if (phaserGame.scene.isActive('TitleScene')) {
    return phaserGame.scene.getScene('TitleScene') as TitleScene;
  }
  return null;
}

function getState(): GameStateSnapshot {
  const gs = getActiveGameScene();
  if (gs) return gs.getStateSnapshot();
  const ts = getActiveTitleScene();
  if (ts) return ts.getStateSnapshot();
  const save = getSave();
  return {
    screen: 'title',
    score: 0,
    altitude: 0,
    bestAltitude: save.bestAltitude,
    floor: 1,
    floorName: FLOORS[0].name,
    coins: save.coins,
    runCoins: 0,
    lives: save.hardcoreMode ? 1 : 3,
    maxLives: save.hardcoreMode ? 1 : 3,
    level: save.level,
    xp: save.xp,
    hardcoreMode: save.hardcoreMode,
    biome: 'meadow',
    equippedWeapon: save.equippedWeapon,
    equippedOutfit: save.equippedOutfit,
    equippedAgent: save.equippedAgent,
    bossActive: false,
    bossName: '',
    bossHp: 0,
    bossMaxHp: 0,
    player: null,
  };
}

window.game = {
  get state(): GameStateSnapshot {
    return getState();
  },
  sim(seconds: number): void {
    const gs = getActiveGameScene();
    if (!gs) return;
    const step = 1 / 60;
    const steps = Math.max(1, Math.round(seconds / step));
    for (let i = 0; i < steps; i++) {
      gs.stepSimulation(step);
    }
  },
  pause(): void {
    getActiveGameScene()?.setPaused(true);
  },
  resume(): void {
    getActiveGameScene()?.setPaused(false);
  },
  openShop(fromMidAir = false): void {
    const gs = getActiveGameScene();
    if (gs && fromMidAir) {
      gs.openMidAirShop();
    } else {
      shopUI.open();
    }
  },
  closeShop(): void {
    shopUI.close();
  },
  addCoins(amount: number): void {
    addBankCoins(amount);
  },
  addXp(amount: number): void {
    addPlayerXp(amount);
  },
  spawnBossNow(bossIndex?: number): void {
    getActiveGameScene()?.spawnBoss(bossIndex);
  },
  setHardcore(enabled: boolean): void {
    setHardcoreMode(enabled);
  },
};
