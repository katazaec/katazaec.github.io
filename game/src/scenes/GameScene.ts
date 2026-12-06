import Phaser from 'phaser';
import { audio } from '../audio';
import {
  AGENTS,
  BOSS_INTERVAL_METERS,
  BOSS_STOMP_VELOCITY,
  FIRST_BOSS_ALTITUDE,
  FLOORS,
  FONT_BODY,
  FONT_DISPLAY,
  getBossForEncounter,
  getFloorForAltitude,
  GRAVITY,
  HARDCORE_BASE_LIVES,
  HARDCORE_REWARD_MULT,
  JUMP_VELOCITY,
  MAX_LIVES,
  MAX_MOVE_SPEED,
  MOVE_ACCEL,
  MOVE_DRAG,
  PIXELS_PER_METER,
  SPRING_VELOCITY,
  STOMP_VELOCITY,
  TOTAL_FLOORS,
  WEAPONS,
  WORLD_WIDTH,
} from '../config';
import {
  addBankCoins,
  addPlayerXp,
  getSave,
  incrementBossesDefeated,
  updateBestAltitude,
} from '../platform';
import { ensureBossTexture, resolvePlayerTexture } from '../proceduralArt';
import { shopUI } from '../shopUI';
import {
  AgentPerks,
  BiomeId,
  BossDef,
  BossPattern,
  FloorDef,
  GameScreen,
  GameStateSnapshot,
} from '../types';

type PlatformKind = 'normal' | 'moving' | 'breakable' | 'spring' | 'shop';

interface PlatformItem {
  sprite: Phaser.GameObjects.Image;
  springSprite?: Phaser.GameObjects.Image;
  kind: PlatformKind;
  x: number;
  y: number;
  width: number;
  vx: number;
  broken: boolean;
  shopUsed: boolean;
}

interface CoinItem {
  sprite: Phaser.GameObjects.Image;
  x: number;
  y: number;
  baseY: number;
  phase: number;
  collected: boolean;
}

interface EnemyItem {
  sprite: Phaser.GameObjects.Image;
  kind: 'drone' | 'cloud';
  x: number;
  y: number;
  baseY: number;
  vx: number;
  hp: number;
  phase: number;
  radius: number;
  slowTimer: number;
  shootTimer: number;
  canShoot: boolean;
  trackPlayer: boolean;
}

interface ProjectileItem {
  sprite: Phaser.GameObjects.Image;
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  homing: boolean;
  piercing: boolean;
  boomerang: boolean;
  wavePhase: number;
  waveAmp: number;
  waveOriginX: number;
  splashRadius: number;
  slowFactor: number;
  lightning: boolean;
  color: number;
  life: number;
  maxLife: number;
  hitIds: Set<object>;
}

interface BossProjectile {
  sprite: Phaser.GameObjects.Image;
  x: number;
  y: number;
  vx: number;
  vy: number;
  homing: boolean;
  life: number;
  radius: number;
}

interface BossShockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  color: number;
  hitPlayer: boolean;
}

interface BossState {
  def: BossDef;
  sprite: Phaser.GameObjects.Image;
  fxGfx: Phaser.GameObjects.Graphics;
  x: number;
  y: number;
  targetY: number;
  vx: number;
  hp: number;
  maxHp: number;
  encounterIndex: number;
  state: 'enter' | 'patrol' | 'telegraph' | 'attack';
  activePattern: BossPattern;
  useSecondaryNext: boolean;
  stateTimer: number;
  orbTimer: number;
  dashTargetX: number;
  dashTargetY: number;
  dashBurstDone: boolean;
  laserSweepOffset: number;
  enraged: boolean;
  shieldAngle: number;
  shieldOrbs: number;
  stompCooldown: number;
  hurtFlash: number;
  slowTimer: number;
}

export class GameScene extends Phaser.Scene {
  // Background layers (screen-fixed)
  private skyGfx!: Phaser.GameObjects.Graphics;
  private bgMeadow!: Phaser.GameObjects.Image;
  private bgClouds!: Phaser.GameObjects.Image;
  private bgCosmos!: Phaser.GameObjects.Image;
  private railLeft!: Phaser.GameObjects.Rectangle;
  private railRight!: Phaser.GameObjects.Rectangle;

  // World container
  private worldContainer!: Phaser.GameObjects.Container;
  private worldScale = 1;
  private worldOffsetX = 0;

  // Player state
  private playerSprite!: Phaser.GameObjects.Image;
  private playerShieldGfx!: Phaser.GameObjects.Graphics;
  private lightningGfx!: Phaser.GameObjects.Graphics;
  private playerBaseScale = 0.32;
  private playerX = WORLD_WIDTH / 2;
  private playerY = 0;
  private playerVx = 0;
  private playerVy = 0;
  private playerSquashX = 1;
  private playerSquashY = 1;
  private invulnTimer = 0;
  private fireCooldown = 0;
  private spinTimer = 0;
  private shieldReady = false;
  private shieldTimer = 0;
  private lightningFlashTimer = 0;

  // Camera & climb state
  private cameraY = 0;
  private startY = 0;
  private highestY = 0;
  private altitudeMeters = 0;
  private lastXpAltitude = 0;
  private runCoins = 0;
  private runXp = 0;
  private lives = MAX_LIVES;
  private maxLives = MAX_LIVES;
  private hardcore = false;
  private currentFloor: FloorDef = FLOORS[0];
  private currentBiome: BiomeId = 'meadow';
  private bossEncounterIndex = 0;
  private nextBossAltitude = FIRST_BOSS_ALTITUDE;
  private highestSpawnedY = 0;
  private lastShopSpawnAltitude = 0;
  private ambientTimer = 0;

  // Entities
  private platforms: PlatformItem[] = [];
  private coins: CoinItem[] = [];
  private enemies: EnemyItem[] = [];
  private projectiles: ProjectileItem[] = [];
  private bossProjectiles: BossProjectile[] = [];
  private bossShockwaves: BossShockwave[] = [];
  private boss: BossState | null = null;

  // Input state
  private keys!: {
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    a: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
    w: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
  };
  private pointerDown = false;
  private pointerTargetX: number | null = null;

  // HUD elements (screen-space)
  private hudAltText!: Phaser.GameObjects.Text;
  private hudFloorText!: Phaser.GameObjects.Text;
  private hudHardcoreBadge!: Phaser.GameObjects.Text;
  private hudCoinsText!: Phaser.GameObjects.Text;
  private hudLivesText!: Phaser.GameObjects.Text;
  private hudWeaponText!: Phaser.GameObjects.Text;
  private muteBtn!: Phaser.GameObjects.Container;
  private muteLabel!: Phaser.GameObjects.Text;

  // Boss HUD
  private bossHudContainer!: Phaser.GameObjects.Container;
  private bossNameText!: Phaser.GameObjects.Text;
  private bossHpFill!: Phaser.GameObjects.Rectangle;
  private bannerText!: Phaser.GameObjects.Text;

  // Game Over overlay
  private gameOverContainer: Phaser.GameObjects.Container | null = null;

  // Lifecycle flags
  private screenState: GameScreen = 'playing';
  private paused = false;
  private destroyed = false;
  private elapsedSec = 0;
  private shakeTimer = 0;
  private shakeIntensity = 0;

  constructor() {
    super('GameScene');
  }

  private getAgentPerks(): AgentPerks {
    const save = getSave();
    return (AGENTS[save.equippedAgent] ?? AGENTS.classic_bunny).perks;
  }

  init(): void {
    this.destroyed = false;
    this.platforms = [];
    this.coins = [];
    this.enemies = [];
    this.projectiles = [];
    this.bossProjectiles = [];
    this.bossShockwaves = [];
    this.boss = null;
    this.gameOverContainer = null;

    const save = getSave();
    const perks = this.getAgentPerks();
    this.hardcore = save.hardcoreMode;
    // Hardcore is strictly 1 life regardless of agent extraLives
    this.maxLives = this.hardcore ? HARDCORE_BASE_LIVES : MAX_LIVES + (perks.extraLives ?? 0);
    this.lives = this.maxLives;

    this.playerX = WORLD_WIDTH / 2;
    this.playerY = -60;
    this.playerVx = 0;
    this.playerVy = JUMP_VELOCITY * (1 + (perks.jumpMult ?? 0));
    this.playerSquashX = 1;
    this.playerSquashY = 1;
    this.invulnTimer = 0;
    this.fireCooldown = 0;
    this.spinTimer = 0;
    this.shieldReady = !this.hardcore && Boolean(perks.shieldIntervalSec);
    this.shieldTimer = 0;
    this.lightningFlashTimer = 0;

    this.startY = -60;
    this.highestY = -60;
    this.cameraY = -360;
    this.altitudeMeters = 0;
    this.lastXpAltitude = 0;
    this.runCoins = 0;
    this.runXp = 0;
    this.currentFloor = FLOORS[0];
    this.currentBiome = 'meadow';
    this.bossEncounterIndex = 0;
    this.nextBossAltitude = FIRST_BOSS_ALTITUDE;
    this.highestSpawnedY = 0;
    this.lastShopSpawnAltitude = 0;
    this.ambientTimer = 0;

    this.screenState = 'playing';
    this.paused = false;
    this.elapsedSec = 0;
    this.shakeTimer = 0;
    this.shakeIntensity = 0;
    this.pointerDown = false;
    this.pointerTargetX = null;
  }

  create(): void {
    audio.attach(this);
    audio.unlockAndStartBgm();

    const w = this.scale.width;
    const h = this.scale.height;

    // 1. Dynamic 40-floor sky gradient + cross-fading biome art plates
    this.skyGfx = this.add.graphics().setDepth(0);
    this.bgMeadow = this.add.image(w / 2, h / 2, 'bg_meadow').setDepth(1).setAlpha(0.75);
    this.bgClouds = this.add.image(w / 2, h / 2, 'bg_clouds').setDepth(2).setAlpha(0);
    this.bgCosmos = this.add.image(w / 2, h / 2, 'bg_cosmos').setDepth(3).setAlpha(0);

    // Edge rails on wider screens
    this.railLeft = this.add.rectangle(0, h / 2, 4, h, 0xffffff, 0.25).setDepth(4);
    this.railRight = this.add.rectangle(w, h / 2, 4, h, 0xffffff, 0.25).setDepth(4);

    // 2. World container
    this.worldContainer = this.add.container(0, 0).setDepth(5);
    this.lightningGfx = this.add.graphics().setDepth(22);
    this.playerShieldGfx = this.add.graphics().setDepth(21);
    this.worldContainer.add([this.playerShieldGfx, this.lightningGfx]);

    // 3. Player sprite
    this.playerSprite = this.add
      .image(this.playerX, this.playerY, 'catbunny_classic')
      .setOrigin(0.5, 1)
      .setDepth(20);
    this.worldContainer.add(this.playerSprite);

    // 4. Initial starter platforms
    this.spawnPlatform(WORLD_WIDTH / 2, 20, 'normal');
    this.highestSpawnedY = 20;
    for (let i = 0; i < 16; i++) {
      this.spawnNextPlatformRow();
    }

    // 5. Setup HUD
    this.createHud();
    this.redrawFloorSky(w, h);

    // 6. Setup Input
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = {
        left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      };
    }

    this.input.on('pointerdown', (ptr: Phaser.Input.Pointer) => {
      audio.unlockAndStartBgm();
      if (this.screenState !== 'playing' || this.paused) return;
      if (ptr.x > this.scale.width - 70 && ptr.y < 70) return;

      this.pointerDown = true;
      this.pointerTargetX = (ptr.x - this.worldOffsetX) / this.worldScale;
      this.tryShoot();
    });

    this.input.on('pointermove', (ptr: Phaser.Input.Pointer) => {
      if (!this.pointerDown || this.screenState !== 'playing' || this.paused) return;
      this.pointerTargetX = (ptr.x - this.worldOffsetX) / this.worldScale;
    });

    this.input.on('pointerup', () => {
      this.pointerDown = false;
      this.pointerTargetX = null;
    });

    this.layout(w, h);
    const onResize = (gameSize: Phaser.Structs.Size) => {
      if (!this.destroyed) {
        this.layout(gameSize.width, gameSize.height);
      }
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.destroyed = true;
      this.scale.off('resize', onResize);
      shopUI.clearCallbacks();
    });
  }

  private redrawFloorSky(w: number, h: number): void {
    if (!this.skyGfx || !this.skyGfx.active) return;
    this.skyGfx.clear();
    this.skyGfx.fillGradientStyle(
      this.currentFloor.skyTop,
      this.currentFloor.skyTop,
      this.currentFloor.skyBottom,
      this.currentFloor.skyBottom,
      1,
    );
    this.skyGfx.fillRect(0, 0, w, h);
  }

  private createHud(): void {
    const w = this.scale.width;

    // Top-left: Altitude + Floor 1/40 + Hardcore badge
    this.hudAltText = this.add
      .text(16, 12, '0 м', {
        fontFamily: FONT_DISPLAY,
        fontSize: '24px',
        color: '#fffef7',
        stroke: '#542a16',
        strokeThickness: 6,
      })
      .setDepth(40);

    this.hudFloorText = this.add
      .text(16, 42, `Этаж 1/${TOTAL_FLOORS}: ${FLOORS[0].name}`, {
        fontFamily: FONT_BODY,
        fontSize: '13.5px',
        color: '#fff9e6',
        backgroundColor: 'rgba(84, 42, 22, 0.84)',
        padding: { x: 9, y: 3 },
      })
      .setDepth(40);

    this.hudHardcoreBadge = this.add
      .text(16, 68, '💀 ХАРДКОР 1.6×', {
        fontFamily: FONT_DISPLAY,
        fontSize: '12px',
        color: '#fff3b0',
        backgroundColor: 'rgba(217, 68, 60, 0.92)',
        padding: { x: 9, y: 2 },
      })
      .setDepth(40)
      .setVisible(this.hardcore);

    // Top-right: Coins + Hearts + Mute button
    this.muteBtn = this.add.container(w - 30, 32).setDepth(45);
    const muteBg = this.add.circle(0, 0, 20, 0x542a16, 0.88).setStrokeStyle(3, 0xffe07a);
    this.muteLabel = this.add
      .text(0, 0, audio.isMuted() ? '🔇' : '🔊', { fontSize: '18px' })
      .setOrigin(0.5);
    this.muteBtn.add([muteBg, this.muteLabel]);
    muteBg.setInteractive({ useHandCursor: true }).on('pointerdown', () => {
      audio.unlockAndStartBgm();
      const muted = audio.toggleMute();
      if (this.muteLabel && this.muteLabel.active) {
        this.muteLabel.setText(muted ? '🔇' : '🔊');
      }
    });

    this.hudCoinsText = this.add
      .text(w - 64, 14, '🥕 0', {
        fontFamily: FONT_DISPLAY,
        fontSize: '21px',
        color: '#ffe88a',
        stroke: '#542a16',
        strokeThickness: 5,
      })
      .setOrigin(1, 0)
      .setDepth(40);

    this.hudLivesText = this.add
      .text(w - 64, 42, '', {
        fontSize: '16px',
      })
      .setOrigin(1, 0)
      .setDepth(40);

    // Bottom-left: Equipped weapon + agent + level
    this.hudWeaponText = this.add
      .text(16, this.scale.height - 38, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '14px',
        color: '#fffdf8',
        backgroundColor: 'rgba(84, 42, 22, 0.86)',
        padding: { x: 11, y: 5 },
      })
      .setDepth(40);

    // Cozy rounded Boss HP bar
    this.bossHudContainer = this.add.container(w / 2, 74).setDepth(42).setVisible(false);
    const barFrame = this.add.graphics();
    barFrame.fillStyle(0x542a16, 0.94);
    barFrame.fillRoundedRect(-128, 3, 256, 22, 11);
    barFrame.lineStyle(3, 0xffe07a, 1);
    barFrame.strokeRoundedRect(-128, 3, 256, 22, 11);
    this.bossHpFill = this.add.rectangle(-121, 14, 242, 12, 0xff6b5c).setOrigin(0, 0.5);
    this.bossNameText = this.add
      .text(0, -10, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '14px',
        color: '#fff5b8',
        stroke: '#542a16',
        strokeThickness: 5,
      })
      .setOrigin(0.5);
    this.bossHudContainer.add([barFrame, this.bossHpFill, this.bossNameText]);

    // Dramatic milestone/boss/level-up banner
    this.bannerText = this.add
      .text(w / 2, this.scale.height * 0.42, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '24px',
        align: 'center',
        color: '#fff8c4',
        stroke: '#5a2818',
        strokeThickness: 7,
      })
      .setOrigin(0.5)
      .setDepth(44)
      .setAlpha(0);

    this.updateLivesHud();
    this.refreshHudEquipment();
  }

  private refreshHudEquipment(): void {
    if (this.destroyed) return;
    const save = getSave();
    const weapon = WEAPONS[save.equippedWeapon] ?? WEAPONS.fluffy;
    const agent = AGENTS[save.equippedAgent] ?? AGENTS.classic_bunny;

    const resolved = resolvePlayerTexture(
      this,
      save.equippedAgent,
      save.equippedOutfit,
      save.customAgentImage,
      (readyKey) => {
        if (!this.destroyed && this.playerSprite?.active && this.textures.exists(readyKey)) {
          this.playerSprite.setTexture(readyKey);
        }
      },
    );
    this.playerBaseScale = resolved.scaleMult;
    if (this.playerSprite && this.playerSprite.active && this.textures.exists(resolved.key)) {
      this.playerSprite.setTexture(resolved.key);
    }

    if (this.hudWeaponText && this.hudWeaponText.active) {
      this.hudWeaponText.setText(`Ур.${save.level} • ${agent.name} • ${weapon.name}`);
    }
    if (this.hudCoinsText && this.hudCoinsText.active) {
      this.hudCoinsText.setText(`🥕 ${save.coins}`);
    }
  }

  private layout(w: number, h: number): void {
    this.redrawFloorSky(w, h);
    const bgScale = Math.max(w / 1024, h / 2048);
    this.bgMeadow.setPosition(w / 2, h / 2).setScale(bgScale);
    this.bgClouds.setPosition(w / 2, h / 2).setScale(bgScale);
    this.bgCosmos.setPosition(w / 2, h / 2).setScale(bgScale);

    const maxPlayWidth = Math.min(w, Math.max(460, h * 0.72));
    this.worldScale = maxPlayWidth / WORLD_WIDTH;
    this.worldOffsetX = (w - WORLD_WIDTH * this.worldScale) / 2;

    this.worldContainer.setScale(this.worldScale);
    this.syncWorldPosition();

    const hasMargins = this.worldOffsetX > 8;
    this.railLeft.setVisible(hasMargins).setPosition(this.worldOffsetX, h / 2).setSize(4, h);
    this.railRight.setVisible(hasMargins).setPosition(w - this.worldOffsetX, h / 2).setSize(4, h);

    this.hudAltText.setPosition(16, 12);
    this.hudFloorText.setPosition(16, 42);
    this.hudHardcoreBadge.setPosition(16, 68);
    this.muteBtn.setPosition(w - 30, 32);
    this.hudCoinsText.setPosition(w - 64, 14);
    this.hudLivesText.setPosition(w - 64, 42);
    this.hudWeaponText.setPosition(16, h - 40);
    this.bossHudContainer.setPosition(w / 2, w < 640 ? 96 : 34);
    this.bannerText.setPosition(w / 2, h * 0.42);

    if (this.gameOverContainer && this.gameOverContainer.active) {
      this.gameOverContainer.setPosition(w / 2, h / 2);
    }
  }

  private getLogicalViewHeight(): number {
    return this.scale.height / this.worldScale;
  }

  private syncWorldPosition(): void {
    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeTimer > 0) {
      shakeX = (Math.random() - 0.5) * this.shakeIntensity;
      shakeY = (Math.random() - 0.5) * this.shakeIntensity;
    }
    this.worldContainer.setPosition(
      this.worldOffsetX + shakeX,
      -this.cameraY * this.worldScale + shakeY,
    );
  }

  public stepSimulation(dt: number): void {
    if (this.screenState !== 'playing' || this.paused) return;

    this.elapsedSec += dt;
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    if (this.spinTimer > 0) this.spinTimer = Math.max(0, this.spinTimer - dt);
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

    if (this.lightningFlashTimer > 0) {
      this.lightningFlashTimer = Math.max(0, this.lightningFlashTimer - dt);
      if (this.lightningFlashTimer <= 0 && this.lightningGfx.active) {
        this.lightningGfx.clear();
      }
    }

    // Agent regenerating energy shield (2x slower in Hardcore)
    const perks = this.getAgentPerks();
    if (perks.shieldIntervalSec && !this.shieldReady) {
      const interval = perks.shieldIntervalSec * (this.hardcore ? 2 : 1);
      this.shieldTimer += dt;
      if (this.shieldTimer >= interval) {
        this.shieldReady = true;
        this.shieldTimer = 0;
        this.spawnFloatingText(this.playerX, this.playerY - 70, '🛡️ ЩИТ ГОТОВ!', '#70f8ff');
      }
    }

    this.handleInput(dt);
    this.updatePlayerPhysics(dt);
    this.updatePlatforms(dt);
    this.updateCoins(dt);
    this.updateEnemies(dt);
    this.updateProjectiles(dt);
    this.updateBoss(dt);
    this.updateCameraAndGeneration();
    this.updateFloorAndBiome(dt);
    this.updatePlayerVisuals(dt);
    this.syncWorldPosition();
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.stepSimulation(dt);
  }

  private handleInput(dt: number): void {
    let moveDir = 0;
    if (this.keys) {
      if (this.keys.left.isDown || this.keys.a.isDown) moveDir -= 1;
      if (this.keys.right.isDown || this.keys.d.isDown) moveDir += 1;
      if (this.keys.space.isDown || this.keys.up.isDown || this.keys.w.isDown) {
        this.tryShoot();
      }
    }

    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const pad of pads) {
      if (!pad) continue;
      const ax = pad.axes[0] ?? 0;
      if (Math.abs(ax) > 0.2) moveDir = Phaser.Math.Clamp(ax, -1, 1);
      if (pad.buttons[14]?.pressed) moveDir = -1;
      if (pad.buttons[15]?.pressed) moveDir = 1;
      if (pad.buttons[0]?.pressed || pad.buttons[7]?.pressed) {
        this.tryShoot();
      }
      break;
    }

    if (this.pointerDown && this.pointerTargetX !== null && moveDir === 0) {
      const diff = this.pointerTargetX - this.playerX;
      if (Math.abs(diff) > 10) {
        moveDir = Phaser.Math.Clamp(diff / 70, -1, 1);
      }
    }

    const speedBonus = 1 + (this.getAgentPerks().speedMult ?? 0);
    const maxSpd = MAX_MOVE_SPEED * speedBonus;
    if (moveDir !== 0) {
      this.playerVx += moveDir * MOVE_ACCEL * speedBonus * dt;
      this.playerVx = Phaser.Math.Clamp(this.playerVx, -maxSpd, maxSpd);
    } else {
      this.playerVx *= Math.pow(MOVE_DRAG, dt * 60);
      if (Math.abs(this.playerVx) < 4) this.playerVx = 0;
    }
  }

  private updatePlayerPhysics(dt: number): void {
    const prevY = this.playerY;
    const grav = GRAVITY * (this.hardcore ? 1.06 : 1);
    this.playerVy += grav * dt;
    this.playerX += this.playerVx * dt;
    this.playerY += this.playerVy * dt;

    if (this.playerX < -16) this.playerX = WORLD_WIDTH + 16;
    if (this.playerX > WORLD_WIDTH + 16) this.playerX = -16;

    if (this.playerVy > 0) {
      for (const plat of this.platforms) {
        if (plat.broken) continue;
        const halfW = plat.width * 0.5 + (this.hardcore ? 12 : 16);
        const platTop = plat.y - 12;
        if (
          Math.abs(this.playerX - plat.x) <= halfW &&
          prevY <= platTop + 14 &&
          this.playerY >= platTop - 4
        ) {
          this.playerY = platTop;
          this.onLandOnPlatform(plat);
          break;
        }
      }
    }

    // Track altitude & award climb XP every 50m
    if (this.playerY < this.highestY) {
      this.highestY = this.playerY;
      this.altitudeMeters = Math.max(
        this.altitudeMeters,
        Math.floor((this.startY - this.highestY) / PIXELS_PER_METER),
      );
      if (this.hudAltText && this.hudAltText.active) {
        this.hudAltText.setText(`${this.altitudeMeters} м`);
      }
      if (this.altitudeMeters - this.lastXpAltitude >= 50) {
        const chunks = Math.floor((this.altitudeMeters - this.lastXpAltitude) / 50);
        this.lastXpAltitude += chunks * 50;
        this.awardXp(chunks * 4);
      }
    }

    // Trigger Boss Battle at milestone altitude
    if (!this.boss && this.altitudeMeters >= this.nextBossAltitude) {
      this.spawnBoss();
    }

    const viewH = this.getLogicalViewHeight();
    if (this.playerY > this.cameraY + viewH + 90) {
      this.triggerGameOver();
    }
  }

  private onLandOnPlatform(plat: PlatformItem): void {
    const jumpBonus = 1 + (this.getAgentPerks().jumpMult ?? 0);

    if (plat.kind === 'breakable') {
      plat.broken = true;
      audio.play('sfx_break', 0.45);
      this.spawnBurst(plat.x, plat.y, 0xc98c4b, 8, 'fx_wood');
      plat.sprite.destroy();
      this.playerVy = JUMP_VELOCITY * 0.86 * jumpBonus;
      this.triggerSquash(1.22, 0.8);
      return;
    }

    if (plat.kind === 'spring') {
      this.playerVy = SPRING_VELOCITY * jumpBonus;
      this.spinTimer = 0.55;
      audio.play('sfx_spring', 0.5);
      this.triggerSquash(0.75, 1.38);
      this.spawnBurst(plat.x, plat.y - 16, 0xffe066, 14, 'fx_star');
      if (plat.springSprite && plat.springSprite.active) {
        this.tweens.add({
          targets: plat.springSprite,
          scaleY: 0.34,
          duration: 110,
          yoyo: true,
          ease: 'Back.easeOut',
        });
      }
      return;
    }

    if (plat.kind === 'shop' && !plat.shopUsed) {
      plat.shopUsed = true;
      this.playerVy = SPRING_VELOCITY * 0.78 * jumpBonus;
      this.triggerSquash(1.25, 0.78);
      audio.play('sfx_coin', 0.5);
      this.openMidAirShop();
      return;
    }

    this.playerVy = JUMP_VELOCITY * jumpBonus;
    audio.play('sfx_jump', 0.38, Phaser.Math.Between(-60, 60));
    this.triggerSquash(1.26, 0.76);
    this.spawnBurst(this.playerX, this.playerY, 0xffffff, 5, 'fx_puff');
  }

  private triggerSquash(sx: number, sy: number): void {
    this.playerSquashX = sx;
    this.playerSquashY = sy;
  }

  private updatePlayerVisuals(dt: number): void {
    if (!this.playerSprite || !this.playerSprite.active) return;

    this.playerSquashX = Phaser.Math.Linear(this.playerSquashX, 1, Math.min(1, dt * 12));
    this.playerSquashY = Phaser.Math.Linear(this.playerSquashY, 1, Math.min(1, dt * 12));

    const velStretch = Phaser.Math.Clamp(-this.playerVy / 2400, -0.1, 0.14);
    const sx = this.playerBaseScale * (this.playerSquashX - velStretch * 0.5);
    const sy = this.playerBaseScale * (this.playerSquashY + velStretch);

    this.playerSprite.setPosition(this.playerX, this.playerY);
    this.playerSprite.setScale(sx, sy);

    if (this.playerVx < -25) this.playerSprite.setFlipX(true);
    else if (this.playerVx > 25) this.playerSprite.setFlipX(false);

    if (this.spinTimer > 0) {
      this.playerSprite.rotation += dt * 14;
    } else {
      const targetRot = Phaser.Math.Clamp(this.playerVx / 1600, -0.22, 0.22);
      this.playerSprite.rotation = Phaser.Math.Linear(
        this.playerSprite.rotation,
        targetRot,
        Math.min(1, dt * 14),
      );
    }

    if (this.invulnTimer > 0) {
      this.playerSprite.setAlpha(Math.sin(this.elapsedSec * 28) > 0 ? 1 : 0.35);
    } else {
      this.playerSprite.setAlpha(1);
    }

    // Draw agent energy shield bubble if ready
    if (this.playerShieldGfx && this.playerShieldGfx.active) {
      this.playerShieldGfx.clear();
      if (this.shieldReady) {
        const pulse = 0.55 + Math.sin(this.elapsedSec * 6) * 0.2;
        this.playerShieldGfx.lineStyle(3, 0x70f8ff, pulse);
        this.playerShieldGfx.fillStyle(0x70f8ff, 0.14);
        this.playerShieldGfx.fillCircle(this.playerX, this.playerY - 36, 42);
        this.playerShieldGfx.strokeCircle(this.playerX, this.playerY - 36, 42);
      }
    }
  }

  // ==================== 28 WEAPONS SYSTEM ====================

  private tryShoot(): void {
    if (this.fireCooldown > 0 || this.screenState !== 'playing' || this.paused) return;

    const weaponId = getSave().equippedWeapon;
    const def = WEAPONS[weaponId] ?? WEAPONS.fluffy;
    const perks = this.getAgentPerks();
    const rateMult = Math.max(0.45, 1 - (perks.fireRateMult ?? 0));
    this.fireCooldown = (def.cooldownMs / 1000) * rateMult;

    const isCrit = Math.random() < (perks.critChance ?? 0);
    const dmg = isCrit ? def.damage * 2 : def.damage;
    const spd = def.projectileSpeed;
    const muzzleX = this.playerX;
    const muzzleY = this.playerY - 62;
    const tex = this.textures.exists(def.texture) ? def.texture : 'fx_star';
    const pierce = Boolean(def.piercing);
    const splash = def.splashRadius ?? 0;
    const slow = def.slowFactor ?? 0;

    if (def.pattern === 'laser' || def.pattern === 'dual_laser' || def.pattern === 'lightning') {
      audio.play('sfx_laser', 0.32, Phaser.Math.Between(-60, 60));
    } else {
      audio.play('sfx_shoot', 0.38, Phaser.Math.Between(-50, 120));
    }

    switch (def.pattern) {
      case 'single':
        this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.85, {
          piercing: pierce,
          splashRadius: splash,
          slowFactor: slow,
        });
        break;
      case 'double':
        this.createProjectile(muzzleX - 14, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.78, { piercing: pierce });
        this.createProjectile(muzzleX + 14, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.78, { piercing: pierce });
        break;
      case 'triple':
        this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.8, { piercing: pierce });
        this.createProjectile(muzzleX - 10, muzzleY + 4, -220, -spd * 0.94, dmg, def.colorInt, tex, 0.72, { piercing: pierce });
        this.createProjectile(muzzleX + 10, muzzleY + 4, 220, -spd * 0.94, dmg, def.colorInt, tex, 0.72, { piercing: pierce });
        break;
      case 'spread5':
        for (let k = -2; k <= 2; k++) {
          const ang = -Math.PI / 2 + k * 0.16;
          this.createProjectile(
            muzzleX,
            muzzleY,
            Math.cos(ang) * spd,
            Math.sin(ang) * spd,
            dmg,
            def.colorInt,
            tex,
            0.72,
            { piercing: pierce, slowFactor: slow },
          );
        }
        break;
      case 'spread7':
        for (let k = -3; k <= 3; k++) {
          const ang = -Math.PI / 2 + k * 0.13;
          this.createProjectile(
            muzzleX,
            muzzleY,
            Math.cos(ang) * spd,
            Math.sin(ang) * spd,
            dmg,
            def.colorInt,
            tex,
            0.74,
            { piercing: pierce, slowFactor: slow },
          );
        }
        break;
      case 'laser':
        this.createProjectile(muzzleX, muzzleY - 8, 0, -spd, dmg, def.colorInt, tex, 1.05, { piercing: true });
        break;
      case 'dual_laser':
        this.createProjectile(muzzleX - 15, muzzleY - 6, 0, -spd, dmg, def.colorInt, tex, 0.96, { piercing: true });
        this.createProjectile(muzzleX + 15, muzzleY - 6, 0, -spd, dmg, def.colorInt, tex, 0.96, { piercing: true });
        break;
      case 'homing':
        this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.92, {
          homing: true,
          piercing: pierce,
        });
        break;
      case 'homing_swarm':
        for (let k = -1; k <= 1; k++) {
          this.createProjectile(muzzleX + k * 16, muzzleY, k * 190, -spd * 0.85, dmg, def.colorInt, tex, 0.82, {
            homing: true,
            piercing: pierce,
          });
        }
        break;
      case 'boomerang':
        if (def.id === 'shuriken_storm') {
          for (let k = -1; k <= 1; k++) {
            this.createProjectile(muzzleX + k * 14, muzzleY, k * 170, -spd, dmg, def.colorInt, tex, 0.88, {
              piercing: true,
              boomerang: true,
            });
          }
        } else {
          this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.96, {
            piercing: true,
            boomerang: true,
          });
        }
        break;
      case 'lightning':
        this.createProjectile(muzzleX, muzzleY - 6, 0, -spd, dmg, def.colorInt, tex, 1.0, {
          piercing: pierce,
          lightning: true,
        });
        break;
      case 'ice':
        this.createProjectile(muzzleX - 10, muzzleY, -60, -spd, dmg, def.colorInt, tex, 0.86, { slowFactor: slow || 0.45 });
        this.createProjectile(muzzleX + 10, muzzleY, 60, -spd, dmg, def.colorInt, tex, 0.86, { slowFactor: slow || 0.45 });
        break;
      case 'rocket':
        this.createProjectile(muzzleX, muzzleY - 4, 0, -spd, dmg, def.colorInt, tex, 1.05, {
          splashRadius: splash || 100,
        });
        break;
      case 'wave':
        this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.82, {
          piercing: true,
          waveAmp: 46,
          wavePhase: 0,
        });
        this.createProjectile(muzzleX, muzzleY, 0, -spd, dmg, def.colorInt, tex, 0.82, {
          piercing: true,
          waveAmp: 46,
          wavePhase: Math.PI,
        });
        break;
      case 'orbit':
        for (let k = 0; k < 4; k++) {
          const ang = -Math.PI / 2 + (k - 1.5) * 0.22;
          this.createProjectile(
            muzzleX,
            muzzleY,
            Math.cos(ang) * spd,
            Math.sin(ang) * spd,
            dmg,
            def.colorInt,
            tex,
            0.85,
            { piercing: true, waveAmp: 24, wavePhase: k * 1.5 },
          );
        }
        break;
    }

    if (isCrit) {
      this.spawnFloatingText(muzzleX, muzzleY - 14, 'КРИТ!', '#ffdf4d');
    }
    this.spawnBurst(muzzleX, muzzleY, def.colorInt, 4, 'fx_puff');
    this.triggerSquash(1.1, 0.92);
  }

  private createProjectile(
    x: number,
    y: number,
    vx: number,
    vy: number,
    damage: number,
    color: number,
    texture: string,
    scale: number,
    opts: {
      homing?: boolean;
      piercing?: boolean;
      boomerang?: boolean;
      waveAmp?: number;
      wavePhase?: number;
      splashRadius?: number;
      slowFactor?: number;
      lightning?: boolean;
    } = {},
  ): void {
    const sprite = this.add.image(x, y, texture).setScale(scale).setTint(color).setDepth(18);
    this.worldContainer.add(sprite);
    const maxLife = opts.boomerang ? 1.85 : 1.55;
    this.projectiles.push({
      sprite,
      x,
      y,
      vx,
      vy,
      damage,
      homing: Boolean(opts.homing),
      piercing: Boolean(opts.piercing),
      boomerang: Boolean(opts.boomerang),
      wavePhase: opts.wavePhase ?? 0,
      waveAmp: opts.waveAmp ?? 0,
      waveOriginX: x,
      splashRadius: opts.splashRadius ?? 0,
      slowFactor: opts.slowFactor ?? 0,
      lightning: Boolean(opts.lightning),
      color,
      life: maxLife,
      maxLife,
      hitIds: new Set(),
    });
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;

      if (p.homing) {
        let bestTarget: { x: number; y: number } | null = null;
        let bestDist = 460;
        if (this.boss) {
          const d = Math.hypot(this.boss.x - p.x, this.boss.y - p.y);
          if (d < bestDist) {
            bestDist = d;
            bestTarget = { x: this.boss.x, y: this.boss.y };
          }
        }
        for (const e of this.enemies) {
          const d = Math.hypot(e.x - p.x, e.y - p.y);
          if (d < bestDist) {
            bestDist = d;
            bestTarget = { x: e.x, y: e.y };
          }
        }
        if (bestTarget) {
          const desiredAngle = Math.atan2(bestTarget.y - p.y, bestTarget.x - p.x);
          const speed = 920;
          p.vx = Phaser.Math.Linear(p.vx, Math.cos(desiredAngle) * speed, Math.min(1, dt * 11));
          p.vy = Phaser.Math.Linear(p.vy, Math.sin(desiredAngle) * speed, Math.min(1, dt * 11));
        }
        p.sprite.rotation += dt * 10;
      } else if (p.boomerang) {
        p.vy += 1550 * dt;
        p.sprite.rotation += dt * 18;
        if (p.vy > 0 && p.hitIds.size > 0 && p.life < p.maxLife * 0.55) {
          p.hitIds.clear(); // Allow hitting again on return!
        }
      }

      if (p.waveAmp > 0) {
        p.wavePhase += dt * 18;
        p.waveOriginX += p.vx * dt;
        p.x = p.waveOriginX + Math.sin(p.wavePhase) * p.waveAmp;
        p.y += p.vy * dt;
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
      p.sprite.setPosition(p.x, p.y);

      let remove = p.life <= 0 || p.y < this.cameraY - 140 || p.y > this.cameraY + this.getLogicalViewHeight() + 120;

      // Enemy hits
      if (!remove) {
        for (let j = this.enemies.length - 1; j >= 0; j--) {
          const e = this.enemies[j];
          if (p.hitIds.has(e)) continue;
          if (Math.hypot(p.x - e.x, p.y - e.y) <= e.radius + 16) {
            p.hitIds.add(e);
            this.hitEnemyWithProjectile(e, j, p);
            if (!p.piercing) {
              remove = true;
              break;
            }
          }
        }
      }

      // Boss orbital shield interception + boss hit
      if (!remove && this.boss && !p.hitIds.has(this.boss)) {
        const b = this.boss;
        let blockedByShield = false;
        if (b.shieldOrbs > 0) {
          for (let s = 0; s < b.shieldOrbs; s++) {
            const ang = b.shieldAngle + (Math.PI * 2 * s) / b.shieldOrbs;
            const sx = b.x + Math.cos(ang) * 86;
            const sy = b.y + Math.sin(ang) * 72;
            if (Math.hypot(p.x - sx, p.y - sy) < 22) {
              b.shieldOrbs = Math.max(0, b.shieldOrbs - 1);
              this.spawnBurst(sx, sy, 0x70f8ff, 8, 'fx_star');
              audio.play('sfx_hit', 0.35, 200);
              blockedByShield = true;
              remove = true;
              break;
            }
          }
        }

        if (!blockedByShield && Math.hypot(p.x - b.x, p.y - b.y) <= 78) {
          p.hitIds.add(b);
          if (p.slowFactor > 0) b.slowTimer = Math.max(b.slowTimer, 2.2);
          this.damageBoss(p.damage, false);
          if (p.splashRadius > 0) this.triggerSplashDamage(p.x, p.y, p.splashRadius, p.damage, p.color);
          this.spawnBurst(p.x, p.y, p.color, 8, 'fx_star');
          if (!p.piercing) remove = true;
        }
      }

      if (remove) {
        p.sprite.destroy();
        this.projectiles.splice(i, 1);
      }
    }
  }

  private hitEnemyWithProjectile(e: EnemyItem, index: number, p: ProjectileItem): void {
    e.hp -= p.damage;
    if (p.slowFactor > 0) e.slowTimer = Math.max(e.slowTimer, 2.5);
    this.spawnBurst(p.x, p.y, p.color, 6, 'fx_star');

    if (p.splashRadius > 0) {
      this.triggerSplashDamage(p.x, p.y, p.splashRadius, Math.ceil(p.damage * 0.7), p.color, e);
    }

    if (p.lightning) {
      this.triggerChainLightning(e.x, e.y, p.damage, p.color, e);
    }

    if (e.hp <= 0) {
      this.defeatEnemy(index);
    } else {
      audio.play('sfx_hit', 0.35);
      e.sprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
      this.time.delayedCall(80, () => {
        if (this.sys?.isActive() && e.sprite && e.sprite.active) {
          e.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      });
    }
  }

  private triggerSplashDamage(
    x: number,
    y: number,
    radius: number,
    damage: number,
    color: number,
    skipEnemy?: EnemyItem,
  ): void {
    this.spawnBurst(x, y, color, 14, 'fx_puff');
    this.triggerShake(0.14, 4);
    for (let j = this.enemies.length - 1; j >= 0; j--) {
      const other = this.enemies[j];
      if (other === skipEnemy) continue;
      if (Math.hypot(other.x - x, other.y - y) <= radius) {
        other.hp -= damage;
        if (other.hp <= 0) this.defeatEnemy(j);
      }
    }
  }

  private triggerChainLightning(
    x: number,
    y: number,
    damage: number,
    color: number,
    skipEnemy: EnemyItem,
  ): void {
    if (!this.lightningGfx || !this.lightningGfx.active) return;
    this.lightningGfx.lineStyle(3, color, 0.95);
    let jumps = 0;
    for (let j = this.enemies.length - 1; j >= 0 && jumps < 2; j--) {
      const other = this.enemies[j];
      if (other === skipEnemy) continue;
      if (Math.hypot(other.x - x, other.y - y) <= 190) {
        this.lightningGfx.lineBetween(x, y, other.x, other.y);
        this.lightningFlashTimer = 0.12;
        other.hp -= Math.max(1, Math.ceil(damage * 0.75));
        if (other.hp <= 0) this.defeatEnemy(j);
        jumps++;
      }
    }
  }

  // ==================== PLATFORMS, COINS, ENEMIES ====================

  private updatePlatforms(dt: number): void {
    const viewH = this.getLogicalViewHeight();
    for (let i = this.platforms.length - 1; i >= 0; i--) {
      const plat = this.platforms[i];
      if (!plat.broken && plat.kind === 'moving') {
        plat.x += plat.vx * dt;
        if (plat.x < 64) {
          plat.x = 64;
          plat.vx = Math.abs(plat.vx);
        } else if (plat.x > WORLD_WIDTH - 64) {
          plat.x = WORLD_WIDTH - 64;
          plat.vx = -Math.abs(plat.vx);
        }
        plat.sprite.setPosition(plat.x, plat.y);
      }

      if (plat.y > this.cameraY + viewH + 140) {
        plat.sprite.destroy();
        plat.springSprite?.destroy();
        this.platforms.splice(i, 1);
      }
    }
  }

  private updateCoins(dt: number): void {
    const viewH = this.getLogicalViewHeight();
    const magnetRange = 90 + (this.getAgentPerks().magnetBonus ?? 0);

    for (let i = this.coins.length - 1; i >= 0; i--) {
      const c = this.coins[i];
      c.phase += dt * 4;
      c.y = c.baseY + Math.sin(c.phase) * 6;

      const dx = this.playerX - c.x;
      const dy = this.playerY - 36 - c.y;
      const dist = Math.hypot(dx, dy);
      if (dist < magnetRange && dist > 1) {
        c.x += (dx / dist) * 320 * dt;
        c.baseY += (dy / dist) * 320 * dt;
      }

      c.sprite.setPosition(c.x, c.y);

      if (dist < 38) {
        this.collectCoin(c);
        c.sprite.destroy();
        this.coins.splice(i, 1);
        continue;
      }

      if (c.y > this.cameraY + viewH + 120) {
        c.sprite.destroy();
        this.coins.splice(i, 1);
      }
    }
  }

  private getCoinRewardMultiplier(): number {
    const hcMult = this.hardcore ? HARDCORE_REWARD_MULT : 1;
    const agentMult = 1 + (this.getAgentPerks().coinMult ?? 0);
    return hcMult * agentMult;
  }

  private awardCoins(baseAmount: number, x?: number, y?: number): number {
    const amount = Math.max(1, Math.round(baseAmount * this.getCoinRewardMultiplier()));
    this.runCoins += amount;
    addBankCoins(amount);
    if (this.hudCoinsText && this.hudCoinsText.active) {
      this.hudCoinsText.setText(`🥕 ${getSave().coins}`);
    }
    if (x !== undefined && y !== undefined) {
      this.spawnFloatingText(x, y, `+${amount} 🥕`, '#ffe57f');
    }
    return amount;
  }

  private awardXp(baseXp: number): void {
    const amount = Math.max(1, Math.round(baseXp * (this.hardcore ? HARDCORE_REWARD_MULT : 1)));
    this.runXp += amount;
    const res = addPlayerXp(amount);
    if (res.leveledUp) {
      audio.play('sfx_buy', 0.6);
      this.showBanner(`УРОВЕНЬ ПОВЫШЕН!\nУр. ${res.newLevel} (+${res.levelBonusCoins} 🥕)`);
      this.refreshHudEquipment();
    }
  }

  private collectCoin(c: CoinItem): void {
    this.awardCoins(1, c.x, c.y - 12);
    this.awardXp(1);
    audio.play('sfx_coin', 0.35, Phaser.Math.Between(-40, 80));
    this.spawnBurst(c.x, c.y, 0xffe066, 6, 'fx_star');
  }

  private updateEnemies(dt: number): void {
    const viewH = this.getLogicalViewHeight();
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);
      const speedScale = e.slowTimer > 0 ? 0.45 : 1;

      e.phase += dt * 3.8 * speedScale;
      if (e.trackPlayer && Math.abs(e.y - this.playerY) < 300) {
        const trackPull = (this.hardcore ? 110 : 72) * speedScale;
        const dir = Math.sign(this.playerX - e.x);
        e.vx = Phaser.Math.Linear(e.vx, dir * trackPull, Math.min(1, dt * 2.4));
      }

      e.x += e.vx * dt * speedScale;
      if (e.x < 44) {
        e.x = 44;
        e.vx = Math.abs(e.vx);
      } else if (e.x > WORLD_WIDTH - 44) {
        e.x = WORLD_WIDTH - 44;
        e.vx = -Math.abs(e.vx);
      }
      e.y = e.baseY + Math.sin(e.phase) * 12;
      e.sprite.setPosition(e.x, e.y);

      // Shooter drones fire aimed spark orbs when visible above the player
      if (e.canShoot && e.y > this.cameraY + 20 && e.y < this.cameraY + viewH - 60) {
        e.shootTimer -= dt * speedScale;
        if (e.shootTimer <= 0) {
          e.shootTimer = this.hardcore ? 1.85 : 2.55;
          const ang = Math.atan2(this.playerY - 30 - e.y, this.playerX - e.x);
          const spd = this.hardcore ? 310 : 235;
          this.spawnBossProj(
            e.x,
            e.y + 12,
            Math.cos(ang) * spd,
            Math.sin(ang) * spd,
            0xffa94d,
            false,
            'fx_orb',
            10,
          );
          audio.play('sfx_shoot', 0.22, -160);
        }
      }

      const dx = this.playerX - e.x;
      const dy = this.playerY - 32 - e.y;
      const dist = Math.hypot(dx, dy);
      if (dist < e.radius + 24) {
        if (this.playerVy > 0 && this.playerY - 12 < e.y + 8) {
          this.playerVy = STOMP_VELOCITY * (1 + (this.getAgentPerks().jumpMult ?? 0));
          this.triggerSquash(1.3, 0.72);
          this.defeatEnemy(i);
          continue;
        } else if (this.invulnTimer <= 0) {
          this.damagePlayer();
        }
      }

      if (e.y > this.cameraY + viewH + 140) {
        e.sprite.destroy();
        this.enemies.splice(i, 1);
      }
    }
  }

  private defeatEnemy(index: number): void {
    const e = this.enemies[index];
    audio.play('sfx_hit', 0.5);
    this.spawnBurst(e.x, e.y, 0xffd147, 12, 'fx_star');
    this.spawnBurst(e.x, e.y, 0xffffff, 8, 'fx_puff');
    this.awardCoins(1, e.x, e.y - 16);
    this.awardXp(8);
    e.sprite.destroy();
    this.enemies.splice(index, 1);
  }

  // ==================== 28 UNIQUE BOSSES ENGINE ====================

  public spawnBoss(explicitIndex?: number): void {
    if (this.boss) return;

    const idx = explicitIndex !== undefined ? Math.max(0, explicitIndex) : this.bossEncounterIndex;
    const def = getBossForEncounter(idx);
    const loopCount = Math.floor(idx / 28);
    const hcHpMult = this.hardcore ? 1.55 : 1;
    const maxHp = Math.round((def.baseHp + loopCount * 140) * hcHpMult);

    const spawnY = this.cameraY - 140;
    const targetY = this.cameraY + 135;

    const tex = ensureBossTexture(this, def);
    const sprite = this.add.image(WORLD_WIDTH / 2, spawnY, tex.key).setScale(tex.scale).setDepth(16);
    const fxGfx = this.add.graphics().setDepth(15);
    this.worldContainer.add([fxGfx, sprite]);

    const hcSpd = this.hardcore ? 1.38 : 1;

    this.boss = {
      def,
      sprite,
      fxGfx,
      x: WORLD_WIDTH / 2,
      y: spawnY,
      targetY,
      vx: def.speed * hcSpd,
      hp: maxHp,
      maxHp,
      encounterIndex: idx,
      state: 'enter',
      activePattern: def.primaryPattern,
      useSecondaryNext: false,
      stateTimer: 1.15,
      orbTimer: 0.95,
      dashTargetX: WORLD_WIDTH / 2,
      dashTargetY: targetY,
      dashBurstDone: false,
      laserSweepOffset: 0,
      enraged: false,
      shieldAngle: 0,
      shieldOrbs: def.primaryPattern === 'shield' ? (this.hardcore ? 5 : 4) : 0,
      stompCooldown: 0,
      hurtFlash: 0,
      slowTimer: 0,
    };

    this.ensureBossArenaPlatforms();

    this.bossHudContainer.setVisible(true);
    const mkSuffix = loopCount > 0 ? ` МК-${loopCount + 1}` : '';
    if (this.bossNameText && this.bossNameText.active) {
      this.bossNameText.setText(`#${def.index} ${def.name}${mkSuffix}`);
    }
    this.updateBossHpBar();
    this.showBanner(`БОСС #${def.index}/28!\n${def.name}\n${def.subtitle}`);
    audio.play('sfx_boss_laser', 0.45);
    this.triggerShake(0.35, 7);
  }

  private ensureBossArenaPlatforms(): void {
    const viewH = this.getLogicalViewHeight();
    const rows = [this.cameraY + viewH * 0.5, this.cameraY + viewH * 0.72, this.cameraY + viewH * 0.88];
    for (let r = 0; r < rows.length; r++) {
      const ry = rows[r];
      const hasNear = this.platforms.some((p) => !p.broken && Math.abs(p.y - ry) < 70);
      if (!hasNear) {
        const kind: PlatformKind = this.hardcore && r === 0 ? 'moving' : 'normal';
        this.spawnPlatform(Phaser.Math.Between(95, 205), ry, kind);
        this.spawnPlatform(Phaser.Math.Between(295, WORLD_WIDTH - 95), ry + 18, 'normal');
      }
    }
  }

  private updateBoss(dt: number): void {
    const viewH = this.getLogicalViewHeight();

    // Update boss & enemy projectiles
    for (let i = this.bossProjectiles.length - 1; i >= 0; i--) {
      const bp = this.bossProjectiles[i];
      bp.life -= dt;
      if (bp.homing) {
        const ang = Math.atan2(this.playerY - 32 - bp.y, this.playerX - bp.x);
        const spd = this.hardcore ? 315 : 255;
        bp.vx = Phaser.Math.Linear(bp.vx, Math.cos(ang) * spd, Math.min(1, dt * 4.2));
        bp.vy = Phaser.Math.Linear(bp.vy, Math.sin(ang) * spd, Math.min(1, dt * 4.2));
      }
      bp.x += bp.vx * dt;
      bp.y += bp.vy * dt;
      bp.sprite.setPosition(bp.x, bp.y);

      if (
        this.invulnTimer <= 0 &&
        Math.hypot(bp.x - this.playerX, bp.y - (this.playerY - 32)) < bp.radius + 14
      ) {
        this.damagePlayer();
        bp.sprite.destroy();
        this.bossProjectiles.splice(i, 1);
        continue;
      }

      if (bp.life <= 0 || bp.y > this.cameraY + viewH + 90 || bp.x < -50 || bp.x > WORLD_WIDTH + 50) {
        bp.sprite.destroy();
        this.bossProjectiles.splice(i, 1);
      }
    }

    const b = this.boss;
    if (!b) return;

    // Trigger Enrage phase below 40% HP
    if (!b.enraged && b.hp <= b.maxHp * 0.4) {
      b.enraged = true;
      b.vx *= 1.25;
      this.spawnFloatingText(b.x, b.y - 68, 'ЯРОСТЬ!', '#ff7066');
      this.spawnBurst(b.x, b.y, 0xff6b5c, 16, 'fx_star');
      this.triggerShake(0.3, 7);
    }

    b.fxGfx.clear();
    if (b.stompCooldown > 0) b.stompCooldown = Math.max(0, b.stompCooldown - dt);
    if (b.slowTimer > 0) b.slowTimer = Math.max(0, b.slowTimer - dt);
    if (b.hurtFlash > 0) {
      b.hurtFlash -= dt;
      if (b.hurtFlash <= 0 && b.sprite.active) {
        if (b.enraged) {
          b.sprite.setTint(0xffc2b8).setTintMode(Phaser.TintModes.MULTIPLY);
        } else {
          b.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      }
    }

    // Update & render expanding shockwaves
    for (let i = this.bossShockwaves.length - 1; i >= 0; i--) {
      const sw = this.bossShockwaves[i];
      sw.radius += sw.speed * dt;
      const alpha = Phaser.Math.Clamp(1 - sw.radius / sw.maxRadius, 0, 1);
      b.fxGfx.lineStyle(7, sw.color, alpha);
      b.fxGfx.strokeCircle(sw.x, sw.y, sw.radius);

      const d = Math.hypot(this.playerX - sw.x, this.playerY - 32 - sw.y);
      if (!sw.hitPlayer && this.invulnTimer <= 0 && Math.abs(d - sw.radius) < 19) {
        sw.hitPlayer = true;
        this.damagePlayer();
      }
      if (sw.radius >= sw.maxRadius) {
        this.bossShockwaves.splice(i, 1);
      }
    }

    // Render rotating orbital shields if active
    if (b.shieldOrbs > 0) {
      b.shieldAngle += dt * (b.enraged ? 3.5 : 2.8);
      for (let s = 0; s < b.shieldOrbs; s++) {
        const ang = b.shieldAngle + (Math.PI * 2 * s) / b.shieldOrbs;
        const sx = b.x + Math.cos(ang) * 86;
        const sy = b.y + Math.sin(ang) * 72;
        b.fxGfx.fillStyle(0x70f8ff, 0.85);
        b.fxGfx.fillCircle(sx, sy, 13);
        b.fxGfx.lineStyle(2.5, 0xffffff, 1);
        b.fxGfx.strokeCircle(sx, sy, 13);
      }
    }

    const slowScale = b.slowTimer > 0 ? 0.58 : 1;
    const rageRate = b.enraged ? 1.28 : 1;
    const hcRate = (this.hardcore ? 1.32 : 1) * rageRate;
    b.targetY = this.cameraY + 135;
    b.stateTimer -= dt * hcRate;

    if (b.state === 'enter') {
      b.y = Phaser.Math.Linear(b.y, b.targetY, Math.min(1, dt * 4.5));
      if (b.stateTimer <= 0) {
        b.state = 'patrol';
        b.stateTimer = this.hardcore ? 1.15 : 1.5;
      }
    } else if (b.state === 'patrol') {
      b.y = Phaser.Math.Linear(b.y, b.targetY + Math.sin(this.elapsedSec * 3.4) * 16, Math.min(1, dt * 6));
      b.x += b.vx * dt * slowScale;
      if (b.x < 86) {
        b.x = 86;
        b.vx = Math.abs(b.vx);
      } else if (b.x > WORLD_WIDTH - 86) {
        b.x = WORLD_WIDTH - 86;
        b.vx = -Math.abs(b.vx);
      }

      b.orbTimer -= dt * hcRate;
      if (b.orbTimer <= 0) {
        b.orbTimer = this.hardcore ? 0.72 : 0.96;
        this.fireBossOrb(b.x - 48, b.y + 20, b.def.weaponColor, false);
        this.fireBossOrb(b.x + 48, b.y + 20, b.def.weaponColor, false);
        if (b.enraged) {
          this.fireBossOrb(b.x, b.y + 26, 0xffe066, false);
        }
      }

      if (b.stateTimer <= 0) {
        b.activePattern = b.useSecondaryNext ? b.def.secondaryPattern : b.def.primaryPattern;
        b.useSecondaryNext = !b.useSecondaryNext;
        b.state = 'telegraph';
        b.stateTimer = this.hardcore ? 0.56 : 0.74;
        b.dashTargetX = Phaser.Math.Clamp(this.playerX, 75, WORLD_WIDTH - 75);
        b.dashTargetY = b.targetY + (this.hardcore ? 160 : 135);
        b.dashBurstDone = false;
        b.laserSweepOffset = 0;
        audio.play('sfx_boss_laser', 0.35);
      }
    } else if (b.state === 'telegraph') {
      b.y = b.targetY + Math.sin(this.elapsedSec * 28) * 3;
      const pulse = 0.38 + 0.48 * Math.abs(Math.sin(this.elapsedSec * 20));

      if (b.activePattern === 'laser') {
        b.fxGfx.lineStyle(6, b.def.weaponColor, pulse);
        b.fxGfx.lineBetween(b.x - 50, b.y + 24, b.x - 50, this.cameraY + viewH + 40);
        b.fxGfx.lineBetween(b.x + 50, b.y + 24, b.x + 50, this.cameraY + viewH + 40);
      } else if (b.activePattern === 'dash') {
        b.fxGfx.lineStyle(5, 0xffd166, pulse);
        b.fxGfx.lineBetween(b.x, b.y, b.dashTargetX, b.dashTargetY);
        b.fxGfx.strokeCircle(b.dashTargetX, b.dashTargetY, 34);
      } else {
        b.fxGfx.lineStyle(5, b.def.weaponColor, pulse);
        b.fxGfx.strokeCircle(b.x, b.y, 72 + pulse * 14);
      }

      if (b.stateTimer <= 0) {
        b.state = 'attack';
        b.stateTimer = b.activePattern === 'laser' || b.activePattern === 'dash' ? 0.92 : 0.42;
        this.executeBossInstantAttack(b);
      }
    } else if (b.state === 'attack') {
      if (b.activePattern === 'laser') {
        // Sweep boss smoothly toward player during laser so there are no static safe zones
        const sweepSpd = (this.hardcore ? 115 : 75) * slowScale * rageRate;
        b.x += Math.sign(this.playerX - b.x) * sweepSpd * dt;
        b.x = Phaser.Math.Clamp(b.x, 86, WORLD_WIDTH - 86);

        const beamTop = b.y + 24;
        const beamBot = this.cameraY + viewH + 40;
        const leftX = b.x - 50;
        const rightX = b.x + 50;

        b.fxGfx.fillStyle(b.def.weaponColor, 0.46);
        b.fxGfx.fillRect(leftX - 18, beamTop, 36, beamBot - beamTop);
        b.fxGfx.fillRect(rightX - 18, beamTop, 36, beamBot - beamTop);
        b.fxGfx.fillStyle(0xfff5b8, 0.96);
        b.fxGfx.fillRect(leftX - 7, beamTop, 14, beamBot - beamTop);
        b.fxGfx.fillRect(rightX - 7, beamTop, 14, beamBot - beamTop);

        if (this.invulnTimer <= 0 && this.playerY > beamTop) {
          if (Math.abs(this.playerX - leftX) < 26 || Math.abs(this.playerX - rightX) < 26) {
            this.damagePlayer();
          }
        }
      } else if (b.activePattern === 'dash') {
        b.x = Phaser.Math.Linear(b.x, b.dashTargetX, Math.min(1, dt * 10 * slowScale));
        b.y = Phaser.Math.Linear(b.y, b.dashTargetY, Math.min(1, dt * 10 * slowScale));
        if (!b.dashBurstDone && Math.hypot(b.x - b.dashTargetX, b.y - b.dashTargetY) < 26) {
          b.dashBurstDone = true;
          const burstCount = this.hardcore ? 6 : 4;
          for (let k = 0; k < burstCount; k++) {
            const ang = (Math.PI * 2 * k) / burstCount;
            this.spawnBossProj(b.x, b.y, Math.cos(ang) * 235, Math.sin(ang) * 235, b.def.weaponColor, false, 'fx_orb', 11);
          }
        }
      }

      if (b.stateTimer <= 0) {
        b.state = 'patrol';
        b.stateTimer = this.hardcore ? 1.05 : 1.45;
      }
    }

    b.sprite.setPosition(b.x, b.y);

    // Stomp on top button vs body hit
    const dx = this.playerX - b.x;
    const dy = this.playerY - 26 - b.y;
    if (Math.abs(dx) < 76 && Math.abs(dy) < 64) {
      if (this.playerVy > 0 && this.playerY < b.y + 8 && b.stompCooldown <= 0) {
        b.stompCooldown = 0.35;
        this.playerVy = BOSS_STOMP_VELOCITY * (1 + (this.getAgentPerks().jumpMult ?? 0));
        this.triggerSquash(1.35, 0.7);
        this.damageBoss(5, true);
      } else if (this.invulnTimer <= 0 && b.stompCooldown <= 0 && this.playerY >= b.y + 8) {
        this.damagePlayer();
      }
    }
  }

  private executeBossInstantAttack(b: BossState): void {
    const spdMult = (this.hardcore ? 1.32 : 1.08) * (b.enraged ? 1.15 : 1);
    switch (b.activePattern) {
      case 'spread': {
        const count = this.hardcore ? 9 : 7;
        for (let k = 0; k < count; k++) {
          const ang = Math.PI * 0.16 + (Math.PI * 0.68 * k) / (count - 1);
          this.spawnBossProj(b.x, b.y + 24, Math.cos(ang) * 275 * spdMult, Math.sin(ang) * 275 * spdMult, b.def.weaponColor, false, 'fx_orb', 12);
        }
        this.triggerShake(0.2, 4);
        break;
      }
      case 'homing': {
        const hCount = this.hardcore ? 4 : 3;
        for (let k = 0; k < hCount; k++) {
          const off = (k - (hCount - 1) / 2) * 38;
          this.spawnBossProj(b.x + off, b.y + 18, off * 2.4, 155 * spdMult, b.def.weaponColor, true, 'fx_orb', 13);
        }
        break;
      }
      case 'minions': {
        const cap = this.hardcore ? 6 : 5;
        if (this.enemies.length < cap) {
          this.spawnEnemy(Phaser.Math.Clamp(b.x - 85, 55, WORLD_WIDTH - 55), b.y + 80, 'drone');
          this.spawnEnemy(Phaser.Math.Clamp(b.x + 85, 55, WORLD_WIDTH - 55), b.y + 80, 'cloud');
          if (this.hardcore || b.enraged) {
            this.spawnEnemy(WORLD_WIDTH / 2, b.y + 105, 'drone');
          }
        }
        break;
      }
      case 'shield': {
        b.shieldOrbs = this.hardcore ? 6 : 4;
        this.spawnBurst(b.x, b.y, 0x70f8ff, 12, 'fx_star');
        break;
      }
      case 'meteor': {
        const meteors = this.hardcore ? 8 : 6;
        for (let m = 0; m < meteors; m++) {
          const mx = Phaser.Math.Between(48, WORLD_WIDTH - 48);
          this.spawnBossProj(mx, this.cameraY - 30 - m * 42, 0, (325 + m * 22) * spdMult, 0xff7b00, false, 'fx_meteor', 15);
        }
        this.triggerShake(0.25, 5);
        break;
      }
      case 'shockwave': {
        const rings = this.hardcore ? 3 : 2;
        for (let r = 0; r < rings; r++) {
          this.time.delayedCall(r * 240, () => {
            if (!this.destroyed && this.boss) {
              this.bossShockwaves.push({
                x: this.boss.x,
                y: this.boss.y,
                radius: 34,
                maxRadius: 360,
                speed: 280 * spdMult,
                color: b.def.weaponColor,
                hitPlayer: false,
              });
            }
          });
        }
        this.triggerShake(0.24, 6);
        break;
      }
      case 'laser':
      case 'dash':
        this.triggerShake(0.22, 5);
        break;
    }
  }

  private fireBossOrb(x: number, y: number, color: number, homing: boolean): void {
    const angle = Math.atan2(this.playerY - 30 - y, this.playerX - x);
    const speed = this.hardcore ? 375 : 305;
    this.spawnBossProj(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, color, homing, 'fx_orb', 12);
  }

  private spawnBossProj(
    x: number,
    y: number,
    vx: number,
    vy: number,
    tint: number,
    homing: boolean,
    texture: string,
    radius: number,
  ): void {
    const tex = this.textures.exists(texture) ? texture : 'fx_orb';
    const sprite = this.add.image(x, y, tex).setScale(0.78).setTint(tint).setDepth(17);
    this.worldContainer.add(sprite);
    this.bossProjectiles.push({ sprite, x, y, vx, vy, homing, life: 4.0, radius });
  }

  private damageBoss(amount: number, isStomp: boolean): void {
    const b = this.boss;
    if (!b) return;
    b.hp = Math.max(0, b.hp - amount);
    b.hurtFlash = 0.12;
    b.sprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
    this.updateBossHpBar();

    audio.play('sfx_boss_hit', isStomp ? 0.6 : 0.4);
    if (isStomp) {
      this.triggerShake(0.26, 9);
      this.spawnBurst(b.x, b.y - 45, 0xffe066, 16, 'fx_star');
      this.spawnFloatingText(b.x, b.y - 68, `БУМ! -${amount}`, '#ffdf4d');
    }

    if (b.hp <= 0) {
      this.defeatBoss();
    }
  }

  private updateBossHpBar(): void {
    if (!this.boss || !this.bossHpFill || !this.bossHpFill.active) return;
    const ratio = Phaser.Math.Clamp(this.boss.hp / this.boss.maxHp, 0, 1);
    this.bossHpFill.width = Math.max(0, 242 * ratio);
  }

  private defeatBoss(): void {
    const b = this.boss;
    if (!b) return;

    const bx = b.x;
    const by = b.y;
    const def = b.def;

    b.fxGfx.destroy();
    b.sprite.destroy();
    this.boss = null;
    this.bossShockwaves = [];
    this.bossHudContainer.setVisible(false);

    for (const bp of this.bossProjectiles) bp.sprite.destroy();
    this.bossProjectiles = [];

    this.triggerShake(0.5, 12);
    audio.play('sfx_buy', 0.65);
    this.spawnBurst(bx, by, 0xffe066, 28, 'fx_star');
    this.spawnBurst(bx, by, 0xff7aa2, 20, 'fx_puff');

    const gainedCoins = this.awardCoins(def.rewardCoins);
    this.awardXp(def.rewardXp);
    incrementBossesDefeated();

    if (!this.hardcore) {
      this.lives = Math.min(this.maxLives, this.lives + 1);
      this.updateLivesHud();
    }

    const jumpBonus = 1 + (this.getAgentPerks().jumpMult ?? 0);
    this.playerVy = SPRING_VELOCITY * 1.15 * jumpBonus;
    this.invulnTimer = 2.0;
    this.spinTimer = 0.7;

    this.bossEncounterIndex += 1;
    this.nextBossAltitude += BOSS_INTERVAL_METERS;
    this.showBanner(`БОСС #${def.index} ПОВЕРЖЕН!\n+${gainedCoins} 🥕 • +${def.rewardXp} XP`);
  }

  private damagePlayer(): void {
    // Energy shield absorbs hit!
    if (this.shieldReady) {
      this.shieldReady = false;
      this.shieldTimer = 0;
      this.invulnTimer = this.hardcore ? 0.7 : 1.0;
      audio.play('sfx_spring', 0.45, 250);
      this.spawnBurst(this.playerX, this.playerY - 34, 0x70f8ff, 14, 'fx_star');
      this.spawnFloatingText(this.playerX, this.playerY - 62, '🛡️ БЛОК!', '#70f8ff');
      return;
    }

    this.lives -= 1;
    this.invulnTimer = this.hardcore ? 0.7 : 1.1;
    this.updateLivesHud();
    audio.play('sfx_hit', 0.55, -200);
    this.triggerShake(0.26, 8);
    this.spawnBurst(this.playerX, this.playerY - 30, 0xff5470, 12, 'fx_puff');

    if (this.lives <= 0) {
      this.triggerGameOver();
    } else {
      this.playerVy = Math.min(this.playerVy, JUMP_VELOCITY * 0.65);
    }
  }

  private updateLivesHud(): void {
    if (!this.hudLivesText || !this.hudLivesText.active) return;
    const full = Math.max(0, this.lives);
    const empty = Math.max(0, this.maxLives - full);
    this.hudLivesText.setText('❤️'.repeat(full) + '🤍'.repeat(empty));
  }

  // ==================== CAMERA, GENERATION & 40 FLOORS ====================

  private updateCameraAndGeneration(): void {
    const viewH = this.getLogicalViewHeight();
    const desiredCamY = this.playerY - viewH * 0.44;
    if (desiredCamY < this.cameraY) {
      if (this.boss) {
        const capY = this.boss.targetY - 155;
        this.cameraY = Math.max(capY, desiredCamY);
      } else {
        this.cameraY = desiredCamY;
      }
    }

    while (this.highestSpawnedY > this.cameraY - 320) {
      this.spawnNextPlatformRow();
    }
  }

  private spawnNextPlatformRow(): void {
    const rowAltitude = Math.max(0, Math.floor((this.startY - this.highestSpawnedY) / PIXELS_PER_METER));
    const difficulty = Phaser.Math.Clamp(rowAltitude / 9500 + (this.currentFloor.floor - 1) / 26, 0, 1);

    const minGap = Math.floor(76 + difficulty * 26 + (this.hardcore ? 12 : 0));
    const maxGap = Math.min(176, Math.floor(118 + difficulty * 46 + (this.hardcore ? 18 : 0)));
    const gap = Phaser.Math.Between(minGap, Math.max(minGap + 8, maxGap));
    const y = this.highestSpawnedY - gap;
    this.highestSpawnedY = y;

    const x = Phaser.Math.Between(64, WORLD_WIDTH - 64);

    if (
      !this.boss &&
      rowAltitude >= 900 &&
      rowAltitude - this.lastShopSpawnAltitude >= 1300 &&
      Math.abs(rowAltitude - this.nextBossAltitude) > 220
    ) {
      this.lastShopSpawnAltitude = rowAltitude;
      this.spawnPlatform(WORLD_WIDTH / 2, y, 'shop');
      return;
    }

    const roll = Math.random();
    let kind: PlatformKind = 'normal';
    const springChance = this.hardcore ? 0.035 : 0.06;
    const movingThreshold = springChance + 0.2 + difficulty * 0.28 + (this.hardcore ? 0.12 : 0);
    const breakableThreshold = movingThreshold + 0.18 + difficulty * 0.22 + (this.hardcore ? 0.12 : 0);

    if (roll < springChance) {
      kind = 'spring';
    } else if (roll < movingThreshold) {
      kind = 'moving';
    } else if (roll < breakableThreshold) {
      kind = 'breakable';
    }

    this.spawnPlatform(x, y, kind);

    // Fewer backup safety platforms on breakables (0% in Hardcore!)
    if (kind === 'breakable') {
      const backupChance = this.hardcore ? 0 : Math.max(0.18, 0.52 - difficulty * 0.36);
      if (Math.random() < backupChance) {
        const backupX =
          x < WORLD_WIDTH / 2
            ? Phaser.Math.Between(WORLD_WIDTH / 2 + 45, WORLD_WIDTH - 64)
            : Phaser.Math.Between(64, WORLD_WIDTH / 2 - 45);
        this.spawnPlatform(backupX, y - Phaser.Math.Between(-14, 18), 'normal');
      }
    }

    // Much tighter carrot spawn rate
    if (Math.random() < 0.22) {
      const count = Math.random() < 0.15 ? 3 : 1;
      for (let c = 0; c < count; c++) {
        const cx = Phaser.Math.Clamp(x + (c - (count - 1) / 2) * 34, 42, WORLD_WIDTH - 42);
        const cy = y - 42 - (count === 3 && c === 1 ? 16 : 0);
        this.spawnCoin(cx, cy);
      }
    }

    // Denser, more aggressive enemy spawns (including dual hazards on higher floors)
    const enemyChance = (0.17 + difficulty * 0.19) * (this.hardcore ? 1.55 : 1);
    if (!this.boss && rowAltitude > 60 && Math.random() < enemyChance) {
      const ex = Phaser.Math.Between(65, WORLD_WIDTH - 65);
      const ey = y - 55;
      const eKind = Math.random() < 0.58 ? 'drone' : 'cloud';
      this.spawnEnemy(ex, ey, eKind);

      const multiFloor = this.hardcore ? 2 : 4;
      if (this.currentFloor.floor >= multiFloor && Math.random() < (this.hardcore ? 0.45 : 0.32)) {
        const ex2 = ex < WORLD_WIDTH / 2 ? Phaser.Math.Between(WORLD_WIDTH / 2 + 40, WORLD_WIDTH - 60) : Phaser.Math.Between(60, WORLD_WIDTH / 2 - 40);
        this.spawnEnemy(ex2, ey - 28, eKind === 'drone' ? 'cloud' : 'drone');
      }
    }
  }

  private spawnPlatform(x: number, y: number, kind: PlatformKind): void {
    const difficulty = Phaser.Math.Clamp(this.altitudeMeters / 9500 + (this.currentFloor.floor - 1) / 26, 0, 1);
    const widthShrink = kind === 'shop' ? 1 : Phaser.Math.Clamp(1 - difficulty * 0.2 - (this.hardcore ? 0.08 : 0), 0.72, 1);

    let key = this.currentBiome === 'meadow' ? 'plat_grass' : 'plat_cloud';
    let scale = 0.28 * widthShrink;
    let width = Math.round(104 * widthShrink);

    if (kind === 'breakable') {
      key = 'plat_breakable';
      scale = 0.27 * widthShrink;
      width = Math.round(100 * widthShrink);
    } else if (kind === 'shop') {
      key = 'plat_shop';
      scale = 0.38;
      width = 144;
    } else if (kind === 'moving') {
      key = 'plat_cloud';
      scale = 0.28 * widthShrink;
      width = Math.round(104 * widthShrink);
    }

    const sprite = this.add.image(x, y, key).setScale(scale, Math.max(0.24, scale)).setDepth(8);
    if (kind === 'moving') {
      sprite.setTint(0xb8ecff);
    } else if (kind === 'normal' || kind === 'spring') {
      sprite.setTint(this.currentFloor.platTint);
    }
    this.worldContainer.add(sprite);

    let springSprite: Phaser.GameObjects.Image | undefined;
    if (kind === 'spring') {
      springSprite = this.add
        .image(x, y - 22, 'plat_spring')
        .setOrigin(0.5, 1)
        .setScale(0.22)
        .setDepth(9);
      this.worldContainer.add(springSprite);
    }

    const baseMoveSpd = 115 + difficulty * 95;
    const moveSpd = this.hardcore ? baseMoveSpd * 1.42 : baseMoveSpd;
    this.platforms.push({
      sprite,
      springSprite,
      kind,
      x,
      y,
      width,
      vx: kind === 'moving' ? (Math.random() < 0.5 ? moveSpd : -moveSpd) : 0,
      broken: false,
      shopUsed: false,
    });
  }

  private spawnCoin(x: number, y: number): void {
    const sprite = this.add.image(x, y, 'coin_carrot').setScale(0.18).setDepth(10);
    this.worldContainer.add(sprite);
    this.coins.push({
      sprite,
      x,
      y,
      baseY: y,
      phase: Math.random() * Math.PI * 2,
      collected: false,
    });
  }

  private spawnEnemy(x: number, y: number, kind: 'drone' | 'cloud'): void {
    const key = kind === 'drone' ? 'enemy_drone' : 'enemy_cloud';
    const sprite = this.add.image(x, y, key).setScale(0.28).setDepth(12);
    this.worldContainer.add(sprite);
    const floor = this.currentFloor.floor;
    const hcSpd = this.hardcore ? 1.45 : 1;
    const baseVx = kind === 'drone' ? 122 + floor * 4 : 66 + floor * 2.5;
    const floorBonusHp = Math.floor(floor / 5) + (this.hardcore ? 1 : 0);
    const canShoot = kind === 'drone' && (this.hardcore || floor >= 2);
    const trackPlayer = kind === 'cloud' && (this.hardcore || floor >= 3);
    this.enemies.push({
      sprite,
      kind,
      x,
      y,
      baseY: y,
      vx: (Math.random() < 0.5 ? baseVx : -baseVx) * hcSpd,
      hp: (kind === 'cloud' ? 3 : 2) + floorBonusHp,
      phase: Math.random() * Math.PI * 2,
      radius: 28,
      slowTimer: 0,
      shootTimer: Phaser.Math.FloatBetween(0.9, 1.9),
      canShoot,
      trackPlayer,
    });
  }

  private updateFloorAndBiome(dt: number): void {
    const nextFloor = getFloorForAltitude(this.altitudeMeters);
    if (nextFloor.floor !== this.currentFloor.floor) {
      this.currentFloor = nextFloor;
      this.currentBiome = nextFloor.baseBiome;
      this.redrawFloorSky(this.scale.width, this.scale.height);
      if (this.hudFloorText && this.hudFloorText.active) {
        this.hudFloorText.setText(`Этаж ${nextFloor.floor}/${TOTAL_FLOORS}: ${nextFloor.name}`);
      }
      this.showBanner(`Этаж ${nextFloor.floor}/${TOTAL_FLOORS}\n${nextFloor.name}`);
      updateBestAltitude(this.altitudeMeters, nextFloor.floor);
    }

    const targetMeadow = this.currentBiome === 'meadow' ? 0.65 : 0;
    const targetClouds = this.currentBiome === 'clouds' ? 0.55 : 0;
    const targetCosmos = this.currentBiome === 'cosmos' ? 0.55 : 0;
    this.bgMeadow.setAlpha(Phaser.Math.Linear(this.bgMeadow.alpha, targetMeadow, Math.min(1, dt * 1.5)));
    this.bgClouds.setAlpha(Phaser.Math.Linear(this.bgClouds.alpha, targetClouds, Math.min(1, dt * 1.5)));
    this.bgCosmos.setAlpha(Phaser.Math.Linear(this.bgCosmos.alpha, targetCosmos, Math.min(1, dt * 1.5)));

    // Subtle atmospheric floor particles
    this.ambientTimer -= dt;
    if (this.ambientTimer <= 0) {
      this.ambientTimer = 0.42;
      const px = Phaser.Math.Between(20, WORLD_WIDTH - 20);
      const py = this.cameraY - 10;
      const tex = this.currentFloor.ambientKind === 'star' || this.currentFloor.ambientKind === 'spark' ? 'fx_star' : 'fx_puff';
      const p = this.add
        .image(px, py, tex)
        .setScale(Phaser.Math.FloatBetween(0.22, 0.45))
        .setTint(this.currentFloor.ambientColor)
        .setAlpha(0.65)
        .setDepth(6);
      this.worldContainer.add(p);
      this.tweens.add({
        targets: p,
        x: px + Phaser.Math.Between(-50, 50),
        y: py + 260,
        alpha: 0,
        duration: 1800,
        onComplete: () => {
          if (p.active) p.destroy();
        },
      });
    }
  }

  // ==================== VFX & FEEDBACK ====================

  private spawnBurst(x: number, y: number, color: number, count: number, texture: string): void {
    const tex = this.textures.exists(texture) ? texture : 'fx_puff';
    for (let i = 0; i < count; i++) {
      const p = this.add
        .image(x, y, tex)
        .setScale(Phaser.Math.FloatBetween(0.35, 0.7))
        .setTint(color)
        .setDepth(25);
      this.worldContainer.add(p);
      const angle = Math.random() * Math.PI * 2;
      const dist = Phaser.Math.Between(24, 72);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist + 16,
        alpha: 0,
        scale: 0.08,
        rotation: Phaser.Math.FloatBetween(-3, 3),
        duration: Phaser.Math.Between(260, 480),
        ease: 'Quad.easeOut',
        onComplete: () => {
          if (p.active) p.destroy();
        },
      });
    }
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: FONT_DISPLAY,
        fontSize: '17px',
        color,
        stroke: '#4b2414',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(30);
    this.worldContainer.add(t);
    this.tweens.add({
      targets: t,
      y: y - 42,
      alpha: 0,
      duration: 680,
      ease: 'Quad.easeOut',
      onComplete: () => {
        if (t.active) t.destroy();
      },
    });
  }

  private showBanner(text: string): void {
    if (!this.bannerText || !this.bannerText.active) return;
    this.tweens.killTweensOf(this.bannerText);
    this.bannerText.setText(text).setAlpha(0).setScale(0.85);
    this.tweens.add({
      targets: this.bannerText,
      alpha: 1,
      scale: 1,
      duration: 240,
      ease: 'Back.easeOut',
      hold: 1500,
      yoyo: true,
    });
  }

  private triggerShake(duration: number, intensity: number): void {
    this.shakeTimer = Math.max(this.shakeTimer, duration);
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
  }

  // ==================== SHOP & GAME OVER ====================

  public openMidAirShop(): void {
    if (this.screenState !== 'playing') return;
    this.screenState = 'shop';
    this.paused = true;
    shopUI.open({
      onEquipmentChanged: () => this.refreshHudEquipment(),
      onClose: () => {
        if (!this.sys || !this.sys.isActive()) return;
        this.refreshHudEquipment();
        this.paused = false;
        this.screenState = 'playing';
        this.invulnTimer = 1.4;
      },
    });
  }

  private triggerGameOver(): void {
    if (this.screenState === 'gameover') return;
    this.screenState = 'gameover';
    this.paused = true;
    audio.play('sfx_gameover', 0.5);

    const isNewRecord = updateBestAltitude(this.altitudeMeters, this.currentFloor.floor);
    const save = getSave();

    const w = this.scale.width;
    const h = this.scale.height;

    const container = this.add.container(w / 2, h / 2).setDepth(60);
    const backdrop = this.add.rectangle(0, 0, Math.max(w, 2000), Math.max(h, 2000), 0x382418, 0.6);

    const panelW = Math.min(356, w - 28);
    const panelH = 408;
    const panel = this.add.graphics();
    panel.fillStyle(0x542a16, 0.35);
    panel.fillRoundedRect(-panelW / 2, -panelH / 2 + 8, panelW, panelH, 26);
    panel.fillStyle(0xfffbf0, 1);
    panel.fillRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 26);
    panel.lineStyle(5, 0x6b3e26, 1);
    panel.strokeRoundedRect(-panelW / 2, -panelH / 2, panelW, panelH, 26);

    const title = this.add
      .text(0, -162, this.hardcore ? 'КОНЕЦ ХАРДКОРА' : 'КОНЕЦ ИГРЫ', {
        fontFamily: FONT_DISPLAY,
        fontSize: '28px',
        color: '#ef5c43',
        stroke: '#542a16',
        strokeThickness: 5,
      })
      .setOrigin(0.5);

    const recordBadge = isNewRecord ? ' ★ РЕКОРД!' : '';
    const formatStats = () => {
      const s = getSave();
      return (
        `Этаж: ${this.currentFloor.floor}/${TOTAL_FLOORS} (${this.currentFloor.name})\n` +
        `Высота: ${this.altitudeMeters} м${recordBadge}\n` +
        `За полёт: +${this.runCoins} 🥕 • +${this.runXp} XP\n` +
        `Уровень: ${s.level} • В банке: ${s.coins} 🥕`
      );
    };

    const stats = this.add
      .text(0, -76, formatStats(), {
        fontFamily: FONT_BODY,
        fontSize: '15.5px',
        align: 'center',
        lineSpacing: 6,
        color: '#4c2a16',
      })
      .setOrigin(0.5);

    const retryBtn = this.createOverlayBtn(0, 26, 236, 46, 'ЗАНОВО', 0x52dc6e, 0x267a38, () => {
      audio.unlockAndStartBgm();
      this.scene.restart();
    });

    const shopBtn = this.createOverlayBtn(0, 82, 236, 42, 'МАГАЗИН / ХАБ', 0xffc645, 0x8f4e0c, () => {
      audio.unlockAndStartBgm();
      shopUI.open(
        {
          onEquipmentChanged: () => {
            this.refreshHudEquipment();
            if (stats && stats.active && this.sys?.isActive()) {
              stats.setText(formatStats());
            }
          },
        },
        'weapons',
      );
    });

    const bpBtn = this.createOverlayBtn(0, 132, 236, 38, 'БАТТЛ-ПАСС', 0x9e6be8, 0x572b8f, () => {
      audio.unlockAndStartBgm();
      shopUI.open(
        {
          onEquipmentChanged: () => {
            this.refreshHudEquipment();
            if (stats && stats.active && this.sys?.isActive()) {
              stats.setText(formatStats());
            }
          },
        },
        'battlepass',
      );
    });

    const menuBtn = this.createOverlayBtn(0, 176, 156, 34, 'МЕНЮ', 0x74c9ff, 0x266ea6, () => {
      this.scene.start('TitleScene');
    });

    container.add([backdrop, panel, title, stats, retryBtn, shopBtn, bpBtn, menuBtn]);
    this.gameOverContainer = container;
  }

  private createOverlayBtn(
    x: number,
    y: number,
    width: number,
    height: number,
    label: string,
    fillColor: number,
    strokeColor: number,
    onClick: () => void,
  ): Phaser.GameObjects.Container {
    const c = this.add.container(x, y);
    const g = this.add.graphics();
    g.fillStyle(strokeColor, 1);
    g.fillRoundedRect(-width / 2, -height / 2 + 4, width, height, 15);
    g.fillStyle(fillColor, 1);
    g.fillRoundedRect(-width / 2, -height / 2, width, height, 15);
    g.fillStyle(0xffffff, 0.26);
    g.fillRoundedRect(-width / 2 + 7, -height / 2 + 3, width - 14, Math.max(7, height * 0.32), 7);
    g.lineStyle(3.5, strokeColor, 1);
    g.strokeRoundedRect(-width / 2, -height / 2, width, height, 15);

    const txt = this.add
      .text(0, 0, label, {
        fontFamily: FONT_DISPLAY,
        fontSize: height >= 42 ? '18px' : '15px',
        color: '#ffffff',
        stroke: '#4b2414',
        strokeThickness: 4,
      })
      .setOrigin(0.5);

    const hit = this.add.zone(0, 0, width, height).setInteractive({ useHandCursor: true });
    hit.on('pointerdown', onClick);
    c.add([g, txt, hit]);
    return c;
  }

  public setPaused(val: boolean): void {
    this.paused = val;
  }

  public getStateSnapshot(): GameStateSnapshot {
    const save = getSave();
    return {
      screen: shopUI.isOpen() ? 'shop' : this.screenState,
      score: this.altitudeMeters,
      altitude: this.altitudeMeters,
      bestAltitude: save.bestAltitude,
      floor: this.currentFloor.floor,
      floorName: this.currentFloor.name,
      coins: save.coins,
      runCoins: this.runCoins,
      lives: this.lives,
      maxLives: this.maxLives,
      level: save.level,
      xp: save.xp,
      hardcoreMode: this.hardcore,
      biome: this.currentBiome,
      equippedWeapon: save.equippedWeapon,
      equippedOutfit: save.equippedOutfit,
      equippedAgent: save.equippedAgent,
      bossActive: Boolean(this.boss),
      bossName: this.boss?.def.name ?? '',
      bossHp: this.boss?.hp ?? 0,
      bossMaxHp: this.boss?.maxHp ?? 0,
      player: {
        x: Math.round(this.playerX),
        y: Math.round(this.playerY),
        vx: Math.round(this.playerVx),
        vy: Math.round(this.playerVy),
      },
    };
  }
}
