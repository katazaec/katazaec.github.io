import Phaser from 'phaser';
import { audio } from '../audio';
import {
  AGENTS,
  FLOORS,
  FONT_BODY,
  FONT_DISPLAY,
  getXpForLevel,
  HARDCORE_BASE_LIVES,
  MAX_LIVES,
} from '../config';
import {
  countUnclaimedBattlePassRewards,
  getSave,
  setHardcoreMode,
} from '../platform';
import { resolvePlayerTexture } from '../proceduralArt';
import { shopUI } from '../shopUI';
import { GameStateSnapshot } from '../types';

export class TitleScene extends Phaser.Scene {
  private bgImage!: Phaser.GameObjects.Image;
  private heroSprite!: Phaser.GameObjects.Image;
  private heroPlatform!: Phaser.GameObjects.Image;
  private decoPlatforms: Phaser.GameObjects.Image[] = [];
  private titleText!: Phaser.GameObjects.Text;
  private subtitleText!: Phaser.GameObjects.Text;
  private levelPill!: Phaser.GameObjects.Text;
  private statsPill!: Phaser.GameObjects.Container;
  private statsLabel!: Phaser.GameObjects.Text;
  private playBtn!: Phaser.GameObjects.Container;
  private hardcoreBtn!: Phaser.GameObjects.Container;
  private hardcoreBg!: Phaser.GameObjects.Graphics;
  private hardcoreText!: Phaser.GameObjects.Text;
  private shopBtn!: Phaser.GameObjects.Container;
  private bpBtn!: Phaser.GameObjects.Container;
  private bpBadgeText!: Phaser.GameObjects.Text;
  private muteBtn!: Phaser.GameObjects.Container;
  private muteLabel!: Phaser.GameObjects.Text;
  private hintText!: Phaser.GameObjects.Text;

  private heroBaseScale = 0.42;
  private bounceTime = 0;
  private starting = false;
  private destroyed = false;

  constructor() {
    super('TitleScene');
  }

  init(): void {
    this.starting = false;
    this.destroyed = false;
    this.bounceTime = 0;
    this.decoPlatforms = [];
  }

  create(): void {
    audio.attach(this);

    const w = this.scale.width;
    const h = this.scale.height;

    // Live Sunny Meadow background
    this.bgImage = this.add.image(w / 2, h / 2, 'bg_meadow').setDepth(0);

    // Floating decorative platforms
    const p1 = this.add.image(w * 0.2, h * 0.36, 'plat_cloud').setScale(0.32).setAlpha(0.9).setDepth(2);
    const p2 = this.add.image(w * 0.82, h * 0.28, 'plat_grass').setScale(0.3).setAlpha(0.9).setDepth(2);
    const p3 = this.add.image(w * 0.78, h * 0.74, 'plat_cloud').setScale(0.28).setAlpha(0.85).setDepth(2);
    this.decoPlatforms = [p1, p2, p3];

    // Hero platform & bouncing cat-bunny
    this.heroPlatform = this.add.image(w / 2, h * 0.51, 'plat_grass').setScale(0.38).setDepth(4);
    this.heroSprite = this.add
      .image(w / 2, h * 0.47, 'catbunny_classic')
      .setOrigin(0.5, 1)
      .setDepth(5);

    // Top-left Player Level Pill
    this.levelPill = this.add
      .text(16, 16, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '14.5px',
        color: '#ffe88a',
        backgroundColor: 'rgba(84, 42, 22, 0.88)',
        padding: { x: 12, y: 6 },
      })
      .setDepth(20);

    // Title Typography
    this.titleText = this.add
      .text(w / 2, h * 0.14, 'Прыг-Скок\nКотозаяц', {
        fontFamily: FONT_DISPLAY,
        fontSize: '46px',
        align: 'center',
        color: '#fffef7',
        stroke: '#5e2e14',
        strokeThickness: 9,
        shadow: { offsetX: 0, offsetY: 5, color: 'rgba(65, 28, 10, 0.4)', blur: 8, fill: true },
      })
      .setOrigin(0.5)
      .setDepth(10);

    this.subtitleText = this.add
      .text(w / 2, h * 0.25, '40 этажей • 28 боссов • 28 пушек • Агенты и Баттл-пасс!', {
        fontFamily: FONT_BODY,
        fontSize: '15px',
        align: 'center',
        color: '#542a16',
        backgroundColor: 'rgba(255, 250, 236, 0.9)',
        padding: { x: 13, y: 5 },
      })
      .setOrigin(0.5)
      .setDepth(10);

    // Stats pill
    this.statsPill = this.add.container(w / 2, h * 0.59).setDepth(10);
    const pillBg = this.add.graphics();
    pillBg.fillStyle(0x542a16, 0.92);
    pillBg.fillRoundedRect(-176, -21, 352, 42, 21);
    pillBg.lineStyle(3.5, 0xffe07a, 1);
    pillBg.strokeRoundedRect(-176, -21, 352, 42, 21);
    this.statsLabel = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '15px',
        color: '#ffe88a',
      })
      .setOrigin(0.5);
    this.statsPill.add([pillBg, this.statsLabel]);

    // Primary Play CTA Button
    this.playBtn = this.createButton(w / 2, h * 0.68, 254, 56, 'ИГРАТЬ', 0x52dc6e, 0x267a38, 25, () => {
      this.startGame();
    });

    // Hardcore Mode Toggle Button
    this.hardcoreBtn = this.add.container(w / 2, h * 0.77).setDepth(12);
    this.hardcoreBg = this.add.graphics();
    this.hardcoreText = this.add
      .text(0, 0, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '14.5px',
        color: '#fffdf8',
        stroke: '#4f2214',
        strokeThickness: 4,
      })
      .setOrigin(0.5);
    const hcHit = this.add.zone(0, 0, 296, 42).setInteractive({ useHandCursor: true });
    hcHit.on('pointerdown', () => {
      audio.unlockAndStartBgm();
      const next = !getSave().hardcoreMode;
      setHardcoreMode(next);
      audio.play(next ? 'sfx_boss_laser' : 'sfx_coin', 0.35);
      this.refreshHardcoreVisual();
    });
    this.hardcoreBtn.add([this.hardcoreBg, this.hardcoreText, hcHit]);

    // Shop / Hub Button & Battle Pass Button (side-by-side)
    this.shopBtn = this.createButton(w / 2 - 96, h * 0.86, 178, 46, 'МАГАЗИН', 0xffc645, 0x8f4e0c, 18, () => {
      audio.unlockAndStartBgm();
      shopUI.open(
        {
          onEquipmentChanged: () => this.refreshStatsAndHero(),
          onClose: () => this.refreshStatsAndHero(),
        },
        'weapons',
      );
    });

    this.bpBtn = this.createButton(w / 2 + 96, h * 0.86, 178, 46, 'БАТТЛ-ПАСС', 0x9e6be8, 0x572b8f, 17, () => {
      audio.unlockAndStartBgm();
      shopUI.open(
        {
          onEquipmentChanged: () => this.refreshStatsAndHero(),
          onClose: () => this.refreshStatsAndHero(),
        },
        'battlepass',
      );
    });

    this.bpBadgeText = this.add
      .text(74, -20, '', {
        fontFamily: FONT_DISPLAY,
        fontSize: '12px',
        color: '#ffffff',
        backgroundColor: '#ef5350',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5);
    this.bpBtn.add(this.bpBadgeText);

    // Mute button top-right
    this.muteBtn = this.add.container(w - 34, 34).setDepth(20);
    const muteBg = this.add.circle(0, 0, 22, 0x542a16, 0.88).setStrokeStyle(3, 0xffe07a);
    this.muteLabel = this.add
      .text(0, 0, audio.isMuted() ? '🔇' : '🔊', { fontSize: '20px' })
      .setOrigin(0.5);
    this.muteBtn.add([muteBg, this.muteLabel]);
    muteBg.setInteractive({ useHandCursor: true }).on('pointerdown', () => {
      audio.unlockAndStartBgm();
      const muted = audio.toggleMute();
      if (this.muteLabel && this.muteLabel.active) {
        this.muteLabel.setText(muted ? '🔇' : '🔊');
      }
    });

    // Controls hint
    this.hintText = this.add
      .text(w / 2, h - 18, 'A/D или Стрелки — движение • Пробел/Клик — выстрел', {
        fontFamily: FONT_BODY,
        fontSize: '13px',
        color: '#542a16',
        backgroundColor: 'rgba(255, 250, 236, 0.86)',
        padding: { x: 11, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(10);

    // Keyboard shortcut to start
    this.input.keyboard?.on('keydown-ENTER', () => {
      if (!shopUI.isOpen()) this.startGame();
    });
    this.input.keyboard?.on('keydown-SPACE', () => {
      if (!shopUI.isOpen()) this.startGame();
    });

    this.refreshStatsAndHero();
    this.refreshHardcoreVisual();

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

  private createButton(
    x: number,
    y: number,
    width: number,
    height: number,
    label: string,
    fillColor: number,
    strokeColor: number,
    fontSize: number,
    onClick: () => void,
  ): Phaser.GameObjects.Container {
    const container = this.add.container(x, y).setDepth(12);
    const shadow = this.add.graphics();
    shadow.fillStyle(strokeColor, 1);
    shadow.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, 18);

    const bg = this.add.graphics();
    bg.fillStyle(fillColor, 1);
    bg.fillRoundedRect(-width / 2, -height / 2, width, height, 18);
    // Soft cartoon top gloss
    bg.fillStyle(0xffffff, 0.28);
    bg.fillRoundedRect(-width / 2 + 8, -height / 2 + 4, width - 16, Math.max(8, height * 0.34), 9);
    bg.lineStyle(4, strokeColor, 1);
    bg.strokeRoundedRect(-width / 2, -height / 2, width, height, 18);

    const text = this.add
      .text(0, -1, label, {
        fontFamily: FONT_DISPLAY,
        fontSize: `${fontSize}px`,
        color: '#ffffff',
        stroke: '#4b2414',
        strokeThickness: 5,
      })
      .setOrigin(0.5);

    const hit = this.add.zone(0, 0, width, height).setInteractive({ useHandCursor: true });
    hit.on('pointerover', () => container.setScale(1.04));
    hit.on('pointerout', () => container.setScale(1.0));
    hit.on('pointerdown', () => {
      container.setScale(0.96);
      onClick();
    });

    container.add([shadow, bg, text, hit]);
    return container;
  }

  private refreshHardcoreVisual(): void {
    if (this.destroyed) return;
    const hc = getSave().hardcoreMode;
    if (this.hardcoreBg && this.hardcoreBg.active) {
      this.hardcoreBg.clear();
      this.hardcoreBg.fillStyle(hc ? 0x992622 : 0x5c4338, 1);
      this.hardcoreBg.fillRoundedRect(-150, -17, 300, 41, 18);
      this.hardcoreBg.fillStyle(hc ? 0xf25c54 : 0x917568, 1);
      this.hardcoreBg.fillRoundedRect(-150, -21, 300, 40, 18);
      this.hardcoreBg.fillStyle(0xffffff, 0.22);
      this.hardcoreBg.fillRoundedRect(-142, -17, 284, 12, 8);
      this.hardcoreBg.lineStyle(3.5, hc ? 0xffe07a : 0x542a16, 1);
      this.hardcoreBg.strokeRoundedRect(-150, -21, 300, 40, 18);
    }
    if (this.hardcoreText && this.hardcoreText.active) {
      this.hardcoreText.setText(
        hc ? '💀 ХАРДКОР: ВКЛ (1 ❤️ • 1.6× 🥕/XP)' : 'ХАРДКОР: ВЫКЛ (1 ❤️ • 1.6× 🥕/XP)',
      );
    }
  }

  private refreshStatsAndHero(): void {
    if (this.destroyed) return;
    const save = getSave();
    const resolved = resolvePlayerTexture(
      this,
      save.equippedAgent,
      save.equippedOutfit,
      save.customAgentImage,
      (readyKey) => {
        if (!this.destroyed && this.heroSprite?.active && this.textures.exists(readyKey)) {
          this.heroSprite.setTexture(readyKey);
        }
      },
    );
    this.heroBaseScale = resolved.scaleMult * 1.24;
    if (this.heroSprite && this.heroSprite.active && this.textures.exists(resolved.key)) {
      this.heroSprite.setTexture(resolved.key);
      this.heroSprite.setScale(this.heroBaseScale);
    }
    if (this.statsLabel && this.statsLabel.active) {
      this.statsLabel.setText(
        `Этаж ${save.maxFloorReached}/40 • ${save.bestAltitude} м • 🥕 ${save.coins}`,
      );
    }
    if (this.levelPill && this.levelPill.active) {
      const req = getXpForLevel(save.level);
      const agent = AGENTS[save.equippedAgent] ?? AGENTS.classic_bunny;
      this.levelPill.setText(`Ур. ${save.level} (${save.xp}/${req} XP) • ${agent.name}`);
    }
    if (this.bpBadgeText && this.bpBadgeText.active) {
      const unclaimed = countUnclaimedBattlePassRewards();
      this.bpBadgeText.setVisible(unclaimed > 0);
      if (unclaimed > 0) this.bpBadgeText.setText(`+${unclaimed}`);
    }
  }

  private startGame(): void {
    if (this.starting || shopUI.isOpen()) return;
    this.starting = true;
    audio.unlockAndStartBgm();
    audio.play('sfx_jump', 0.45);
    this.scene.start('GameScene');
  }

  private layout(w: number, h: number): void {
    const bgScale = Math.max(w / 1024, h / 2048);
    this.bgImage.setPosition(w / 2, h / 2).setScale(bgScale);

    const compact = w < 520;
    this.levelPill
      .setPosition(14, 14)
      .setFontSize(compact ? '12px' : '14px');

    this.titleText
      .setPosition(w / 2, Math.max(74, h * 0.125))
      .setFontSize(compact ? '34px' : '44px');
    this.subtitleText
      .setPosition(w / 2, Math.max(134, h * 0.225))
      .setFontSize(compact ? '11.5px' : '14.5px');

    this.heroPlatform.setPosition(w / 2, h * 0.525);
    this.statsPill.setPosition(w / 2, h * 0.6);
    this.playBtn.setPosition(w / 2, h * 0.69);
    this.hardcoreBtn.setPosition(w / 2, h * 0.775);

    const btnOffset = compact ? 88 : 98;
    const btnScale = compact ? 0.9 : 1;
    this.shopBtn.setPosition(w / 2 - btnOffset, h * 0.865).setScale(btnScale);
    this.bpBtn.setPosition(w / 2 + btnOffset, h * 0.865).setScale(btnScale);

    this.hintText
      .setPosition(w / 2, h - 18)
      .setFontSize(compact ? '11px' : '13px');
    this.muteBtn.setPosition(w - 34, 34);

    if (this.decoPlatforms.length >= 3) {
      this.decoPlatforms[0].setPosition(w * 0.18, h * 0.4);
      this.decoPlatforms[1].setPosition(w * 0.82, h * 0.34);
      this.decoPlatforms[2].setPosition(w * 0.78, h * 0.7);
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.bounceTime += dt * 4.2;

    const w = this.scale.width;
    const h = this.scale.height;
    const baseY = h * 0.52;
    const jumpArc = Math.abs(Math.sin(this.bounceTime));

    if (this.heroSprite && this.heroSprite.active) {
      this.heroSprite.setPosition(w / 2, baseY - jumpArc * 72);
      const squash = jumpArc < 0.12 ? 1 + (0.12 - jumpArc) * 1.4 : 1 - jumpArc * 0.08;
      const stretch = jumpArc < 0.12 ? 1 - (0.12 - jumpArc) * 1.2 : 1 + jumpArc * 0.09;
      this.heroSprite.setScale(this.heroBaseScale * squash, this.heroBaseScale * stretch);
    }

    for (let i = 0; i < this.decoPlatforms.length; i++) {
      this.decoPlatforms[i].y += Math.sin(this.bounceTime * 0.5 + i * 2) * 0.18;
    }
  }

  getStateSnapshot(): GameStateSnapshot {
    const save = getSave();
    const agent = AGENTS[save.equippedAgent] ?? AGENTS.classic_bunny;
    const maxLives = (save.hardcoreMode ? HARDCORE_BASE_LIVES : MAX_LIVES) + (agent.perks.extraLives ?? 0);
    return {
      screen: shopUI.isOpen() ? 'shop' : 'title',
      score: 0,
      altitude: 0,
      bestAltitude: save.bestAltitude,
      floor: 1,
      floorName: FLOORS[0].name,
      coins: save.coins,
      runCoins: 0,
      lives: maxLives,
      maxLives,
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
}
