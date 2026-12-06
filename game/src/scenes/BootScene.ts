import Phaser from 'phaser';
import { FONT_DISPLAY } from '../config';
import { hydrateSave } from '../platform';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    this.cameras.main.setBackgroundColor('#8fd3ff');

    const title = this.add
      .text(w / 2, h / 2 - 44, 'Прыг-Скок Котозаяц', {
        fontFamily: FONT_DISPLAY,
        fontSize: '32px',
        color: '#ffffff',
        stroke: '#5a3118',
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    const barBg = this.add.rectangle(w / 2, h / 2 + 12, 260, 22, 0x5a3118, 0.85);
    const barFill = this.add.rectangle(w / 2 - 126, h / 2 + 12, 4, 14, 0xffd147).setOrigin(0, 0.5);

    this.load.on('progress', (p: number) => {
      if (barFill && barFill.active) {
        barFill.width = Math.max(4, 252 * p);
      }
    });
    this.load.once('complete', () => {
      if (title.active) title.destroy();
      if (barBg.active) barBg.destroy();
      if (barFill.active) barFill.destroy();
    });

    // Backgrounds
    this.load.image('bg_meadow', 'assets/backgrounds/bg_meadow.png');
    this.load.image('bg_clouds', 'assets/backgrounds/bg_clouds.png');
    this.load.image('bg_cosmos', 'assets/backgrounds/bg_cosmos.png');

    // Player outfits (4 classic raster sprites)
    this.load.image('catbunny_classic', 'assets/sprites/catbunny_classic.png');
    this.load.image('catbunny_bird', 'assets/sprites/catbunny_bird.png');
    this.load.image('catbunny_space', 'assets/sprites/catbunny_space.png');
    this.load.image('catbunny_ninja', 'assets/sprites/catbunny_ninja.png');

    // Platforms & collectibles
    this.load.image('plat_grass', 'assets/sprites/plat_grass.png');
    this.load.image('plat_cloud', 'assets/sprites/plat_cloud.png');
    this.load.image('plat_breakable', 'assets/sprites/plat_breakable.png');
    this.load.image('plat_spring', 'assets/sprites/plat_spring.png');
    this.load.image('plat_shop', 'assets/sprites/plat_shop.png');
    this.load.image('coin_carrot', 'assets/sprites/coin_carrot.png');

    // Enemies & Boss #1
    this.load.image('enemy_drone', 'assets/sprites/enemy_drone.png');
    this.load.image('enemy_cloud', 'assets/sprites/enemy_cloud.png');
    this.load.image('boss_vacuum', 'assets/sprites/boss_vacuum.png');

    // Audio
    this.load.audio('bgm_sky_hop', 'assets/audio/bgm_sky_hop.wav');
    this.load.audio('sfx_jump', 'assets/audio/sfx_jump.wav');
    this.load.audio('sfx_spring', 'assets/audio/sfx_spring.wav');
    this.load.audio('sfx_shoot', 'assets/audio/sfx_shoot.wav');
    this.load.audio('sfx_laser', 'assets/audio/sfx_laser.wav');
    this.load.audio('sfx_coin', 'assets/audio/sfx_coin.wav');
    this.load.audio('sfx_hit', 'assets/audio/sfx_hit.wav');
    this.load.audio('sfx_boss_hit', 'assets/audio/sfx_boss_hit.wav');
    this.load.audio('sfx_boss_laser', 'assets/audio/sfx_boss_laser.wav');
    this.load.audio('sfx_break', 'assets/audio/sfx_break.wav');
    this.load.audio('sfx_buy', 'assets/audio/sfx_buy.wav');
    this.load.audio('sfx_gameover', 'assets/audio/sfx_gameover.wav');
  }

  create(): void {
    this.createParticleTextures();

    const fontsReady = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    Promise.all([hydrateSave(), fontsReady]).finally(() => {
      if (this.scene && this.scene.isActive('BootScene')) {
        this.scene.start('TitleScene');
      }
    });
  }

  private createParticleTextures(): void {
    const outline = 0x542e1b;

    if (!this.textures.exists('fx_puff')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 0.95);
      g.fillCircle(16, 16, 12);
      g.fillCircle(10, 15, 7);
      g.fillCircle(22, 15, 7);
      g.fillStyle(0xfff1f7, 0.9);
      g.fillCircle(14, 13, 6);
      g.generateTexture('fx_puff', 32, 32);
      g.destroy();
    }

    if (!this.textures.exists('fx_star')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 1);
      g.lineStyle(2.5, outline, 0.65);
      const cx = 16;
      const cy = 16;
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 13 : 6.5;
        const a = (Math.PI / 5) * i - Math.PI / 2;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.closePath();
      g.fillPath();
      g.strokePath();
      g.fillStyle(0xffffff, 0.95);
      g.fillCircle(14, 13, 3.2);
      g.generateTexture('fx_star', 32, 32);
      g.destroy();
    }

    if (!this.textures.exists('fx_laser')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0x74f2ff, 0.55);
      g.fillRoundedRect(1, 0, 14, 36, 7);
      g.fillStyle(0xffffff, 0.98);
      g.fillRoundedRect(4, 3, 8, 30, 4);
      g.lineStyle(2, 0x3b6d8c, 0.55);
      g.strokeRoundedRect(2, 1, 12, 34, 6);
      g.generateTexture('fx_laser', 16, 36);
      g.destroy();
    }

    if (!this.textures.exists('fx_orb')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xff6b8b, 0.35);
      g.fillCircle(16, 16, 15);
      g.fillStyle(0xff7aa2, 1);
      g.fillCircle(16, 16, 10.5);
      g.lineStyle(2.5, outline, 0.85);
      g.strokeCircle(16, 16, 10.5);
      g.fillStyle(0xfff6c2, 1);
      g.fillCircle(13, 13, 4.2);
      g.generateTexture('fx_orb', 32, 32);
      g.destroy();
    }

    if (!this.textures.exists('fx_wood')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xc98a52, 1);
      g.fillRoundedRect(2, 5, 28, 13, 5);
      g.fillStyle(0xe3a86b, 0.85);
      g.fillRoundedRect(5, 7, 22, 4, 2);
      g.lineStyle(2.5, outline, 1);
      g.strokeRoundedRect(2, 5, 28, 13, 5);
      g.generateTexture('fx_wood', 32, 24);
      g.destroy();
    }

    if (!this.textures.exists('fx_ice')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xa8efff, 0.96);
      g.lineStyle(2.5, 0x3a6f8f, 0.85);
      g.fillRoundedRect(6, 3, 12, 26, 6);
      g.strokeRoundedRect(6, 3, 12, 26, 6);
      g.fillStyle(0xffffff, 0.92);
      g.fillRoundedRect(9, 7, 4, 14, 2);
      g.generateTexture('fx_ice', 24, 32);
      g.destroy();
    }

    if (!this.textures.exists('fx_boomerang')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.lineStyle(9, outline, 0.8);
      g.beginPath();
      g.arc(16, 16, 10.5, -Math.PI * 0.85, Math.PI * 0.25);
      g.strokePath();
      g.lineStyle(5.5, 0xffffff, 1);
      g.beginPath();
      g.arc(16, 16, 10.5, -Math.PI * 0.85, Math.PI * 0.25);
      g.strokePath();
      g.generateTexture('fx_boomerang', 32, 32);
      g.destroy();
    }

    if (!this.textures.exists('fx_rocket')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xff845c, 1);
      g.fillRoundedRect(5, 5, 14, 22, 7);
      g.lineStyle(2.5, outline, 0.95);
      g.strokeRoundedRect(5, 5, 14, 22, 7);
      g.fillStyle(0xffe066, 1);
      g.fillCircle(12, 13, 4);
      g.fillStyle(0xffffff, 0.9);
      g.fillCircle(10.5, 11.5, 1.8);
      g.generateTexture('fx_rocket', 24, 32);
      g.destroy();
    }

    if (!this.textures.exists('fx_meteor')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xff8a47, 0.45);
      g.fillCircle(18, 19, 16);
      g.fillStyle(0x8c5334, 1);
      g.fillCircle(18, 19, 11.5);
      g.lineStyle(2.5, outline, 1);
      g.strokeCircle(18, 19, 11.5);
      g.fillStyle(0xffd166, 0.95);
      g.fillCircle(14.5, 15.5, 4.5);
      g.generateTexture('fx_meteor', 36, 36);
      g.destroy();
    }
  }
}
