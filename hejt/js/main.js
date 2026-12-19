import { AssetLoader } from './core/assets.js?v=20261218n';
import { AudioSynth } from './core/audio.js?v=20261218n';
import { InputManager } from './core/input.js?v=20261218n';
import { SaveManager } from './core/storage.js?v=20261218n';
import { Player } from './entities/Player.js?v=20261218n';
import { Companion } from './entities/Companion.js?v=20261218n';
import { Enemy } from './entities/Enemy.js?v=20261218n';
import { ENEMY_BASE } from './config/enemies.js?v=20261218n';
import { HazardManager } from './entities/Hazards.js?v=20261218n';
import { UIManager } from './ui/UIManager.js?v=20261218n';
import { WORLDS, worldUnlockCost } from './config/worlds.js?v=20261218n';
import { COLOR_MODES, ACCENTS } from './config/settings.js?v=20261218n';
import { getWeapon, WEAPONS } from './config/weapons.js?v=20261218n';
import { getUpgrade, getPotion, POTIONS } from './config/shop.js?v=20261218n';
import { COMPANIONS, getCompanion, companionLevelCost } from './config/companions.js?v=20261218n';
import { drawWorldBg, drawMenuBg, drawCoin, drawProjectile, drawEffects, drawVignette } from './core/rendering.js?v=20261218n';

let ENTITY_ID = 1;

class Game {
  constructor() {
    this.canvas = document.getElementById('game');
    this.ctx = this.canvas.getContext('2d');
    this.dpr = 1;
    this.assets = new AssetLoader();
    this.audio = new AudioSynth();
    this.save = new SaveManager();
    this.input = new InputManager();
    this.ui = new UIManager(this);

    document.querySelectorAll('.potion-slot').forEach((el) => {
      el.addEventListener('click', () => {
        const i = parseInt(el.getAttribute('data-potion'), 10);
        if (!Number.isNaN(i)) this.usePotion(i);
      });
    });

    this.state = 'loading';
    this.worldIndex = 0;
    this.currentWave = 1;
    this.worldLength = WORLDS[0].worldLength;
    this.groundTop = 0;
    this.groundBottom = 0;
    this.viewWidth = window.innerWidth;
    this.viewHeight = window.innerHeight;
    this.camera = { x: 0 };
    this.shakeTime = 0;
    this.shakeMag = 0;
    this.sessionCoins = 0;
    this.kills = 0;
    this.elapsed = 0;
    this.debuffSuppressed = 0;
    this.equippedWeapon = getWeapon(this.save.player.weaponId);

    this.player = null;
    this.enemies = [];
    this.companions = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.coins = [];
    this.particles = [];
    this.damageTexts = [];
    this.rings = [];
    this.drawables = [];
    this.spawnQueue = [];
    this.spawnTimer = 0;
    this.spawnGap = 0.8;
    this.waveActive = false;
    this.waveDelayTimer = 0;
    this.activeBoss = null;
    this.currentBossName = '';
    this.hazards = new HazardManager(this);
    this.finished = false;

    this._lastTime = 0;
    this._rafLast = 0;
    this._fpsFrames = 0;
    this._fpsAcc = 0;
    this._fpsEl = null;
    this._settingsReturn = 'menu';
    this._loop = this._loop.bind(this);
    this.applySettings();
    window.addEventListener('resize', () => this._resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this._resize(), 150));
    const unlock = () => {
      this.ensureAudio();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('touchstart', unlock);
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    window.addEventListener('touchstart', unlock, { passive: true });
    this._boot();
  }

  _resize() {
    this.viewWidth = window.innerWidth;
    this.viewHeight = window.innerHeight;
    this.canvas.width = Math.floor(this.viewWidth * this.dpr);
    this.canvas.height = Math.floor(this.viewHeight * this.dpr);
    this.canvas.style.width = this.viewWidth + 'px';
    this.canvas.style.height = this.viewHeight + 'px';
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.groundTop = this.viewHeight * 0.52;
    this.groundBottom = this.viewHeight * 0.9;
  }

  async _boot() {
    this.ui.show('loading');
    try {
      await this.assets.loadAll((p) => {
        const fill = document.getElementById('loading-fill');
        if (fill) fill.style.width = Math.round(Math.max(10, p * 100)) + '%';
      });
    } catch (e) { console.warn('[boot]', e); }
    this.state = 'menu';
    this.ui.refreshMenu();
    this.ui.show('menu');
    requestAnimationFrame(this._loop);
  }

  ensureAudio() { this.audio.init(); }

  get settings() { return this.save.state.settings; }

  applySettings() {
    const s = this.settings;
    const maxDpr = Math.min(window.devicePixelRatio || 1, 2);
    this.dpr = Math.max(0.5, maxDpr * s.renderScale);
    const mode = COLOR_MODES.find((m) => m.id === s.colorMode);
    this.canvas.style.filter = mode ? mode.filter : '';
    document.body.classList.toggle('crt', !!s.crt);
    document.body.classList.toggle('joystick-right', s.joystick === 'right');
    const root = document.documentElement && document.documentElement.style;
    if (root) {
      root.setProperty('--ui-scale', String(s.uiScale));
      root.setProperty('--hud-opacity', String(s.hudOpacity));
    }
    this.audio.setVolumes(s.musicVolume, s.sfxVolume);
    this.applyAccent();
    this._fpsEl = document.getElementById('fps-counter');
    if (this._fpsEl) this._fpsEl.style.display = s.showFps ? '' : 'none';
    this._lastTime = 0;
    this._rafLast = 0;
    this._resize();
  }

  applyAccent() {
    const s = this.settings;
    if (s.accent !== 'auto') {
      const a = ACCENTS.find((x) => x.id === s.accent);
      if (a && a.color) document.body.style.setProperty('--accent', a.color);
      return;
    }
    const world = WORLDS[this.worldIndex];
    if (world && world.accent) document.body.style.setProperty('--accent', world.accent);
  }

  openSettings(from) {
    this._settingsReturn = from === 'pause' ? 'pause' : 'menu';
    this.ui.renderSettings();
    this.ui.show('settings');
  }

  closeSettings() {
    const back = this._settingsReturn;
    this._settingsReturn = 'menu';
    if (back === 'pause' && this.state === 'paused') this.ui.show('pause');
    else this.ui.show('menu');
  }

  scaleForY(y) {
    const t = (y - this.groundTop) / Math.max(1, this.groundBottom - this.groundTop);
    return 0.8 + Math.max(0, Math.min(1, t)) * 0.35;
  }

  shake(mag, time) {
    const mult = this.settings ? this.settings.shake : 1;
    if (mult <= 0) return;
    this.shakeMag = Math.max(this.shakeMag, mag * mult);
    this.shakeTime = Math.max(this.shakeTime, time);
  }

  _loop(ts) {
    const cap = this.settings ? this.settings.fpsCap : 0;
    if (cap > 0 && this._rafLast && ts - this._rafLast < (1000 / cap) - 0.6) {
      requestAnimationFrame(this._loop);
      return;
    }
    const rawDt = this._rafLast ? (ts - this._rafLast) / 1000 : 0;
    this._rafLast = ts;
    const dt = Math.min(0.05, this._lastTime ? (ts - this._lastTime) / 1000 : 0);
    this._lastTime = ts;
    if (this._fpsEl) {
      this._fpsFrames += 1;
      this._fpsAcc += rawDt;
      if (this._fpsAcc >= 0.5) {
        this._fpsEl.textContent = Math.round(this._fpsFrames / this._fpsAcc) + ' FPS';
        this._fpsFrames = 0;
        this._fpsAcc = 0;
      }
    }
    if (this.state === 'playing') this.update(dt);
    this.draw(dt);
    requestAnimationFrame(this._loop);
  }

  update(dt) {
    this.elapsed += dt;
    this.debuffSuppressed = Math.max(0, this.debuffSuppressed - dt);
    this.shakeTime = Math.max(0, this.shakeTime - dt);
    if (this.shakeTime <= 0) this.shakeMag = 0;

    const pi = this.input.consumePotion();
    if (pi >= 0) this.usePotion(pi);

    this.player.update(dt, this.input);
    this.updateCamera(dt);
    this.updateWave(dt);
    this.hazards.update(dt);
    for (const e of this.enemies) e.update(dt);
    this.enemies = this.enemies.filter((e) => !e.dead);
    for (const c of this.companions) c.update(dt);
    this.updateProjectiles(dt);
    this.updateEnemyProjectiles(dt);
    this.updateCoins(dt);
    this.updateEffects(dt);
    this.ui.updateHUD();
  }

  updateCamera(dt) {
    const target = Math.max(0, Math.min(this.worldLength - this.viewWidth, this.player.x - this.viewWidth * 0.4));
    this.camera.x += (target - this.camera.x) * Math.min(1, dt * 6);
    if (this.camera.x < 0) this.camera.x = 0;
  }

  updateWave(dt) {
    if (this.waveDelayTimer > 0) {
      this.waveDelayTimer -= dt;
      if (this.waveDelayTimer <= 0) this.startWave(this.currentWave + 1);
      return;
    }
    if (!this.waveActive) return;
    if (this.spawnQueue.length > 0) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        const item = this.spawnQueue.shift();
        this.spawnEnemy(item.type, item.boss);
        this.spawnTimer = this.spawnGap;
      }
    } else if (this.enemies.length === 0) {
      this.waveActive = false;
      if (this.currentWave >= 5) this.onVictory();
      else { this.waveDelayTimer = 1.3; this.ui.toast(`Волна ${this.currentWave} зачищена!`); }
    }
  }

  startWave(waveNum) {
    this.currentWave = waveNum;
    const w = WORLDS[this.worldIndex].waves[waveNum - 1];
    this.spawnGap = w.spawnGap;
    this.spawnQueue = [];
    for (const [type, count] of Object.entries(w.types || {})) {
      for (let i = 0; i < (count || 0); i++) this.spawnQueue.push({ type });
    }
    if (w.isBoss) this.spawnQueue.push({ type: 'normal', boss: true });
    this._waveHpMult = w.hpMult;
    this._waveDmgMult = w.dmgMult;
    this.waveActive = true;
    this.spawnTimer = 0.4;
    if (w.isBoss) {
      this.audio.play('boss');
      this.ui.toast('БОСС: ' + WORLDS[this.worldIndex].boss.name);
    }
  }

  spawnEnemy(type, boss) {
    const x = this.camera.x + this.viewWidth + 40 + Math.random() * 120;
    const y = this.groundTop + Math.random() * (this.groundBottom - this.groundTop);
    let enemy;
    if (boss) {
      const def = WORLDS[this.worldIndex].boss;
      enemy = new Enemy(this, 'normal', x, y, { boss: def, worldIndex: this.worldIndex, hpMult: this._waveHpMult, dmgMult: this._waveDmgMult });
      this.activeBoss = enemy;
      this.currentBossName = def.name;
    } else {
      enemy = new Enemy(this, type, x, y, { hpMult: this._waveHpMult, dmgMult: this._waveDmgMult, worldIndex: this.worldIndex });
    }
    enemy.id = ENTITY_ID++;
    this.enemies.push(enemy);
  }

  spawnMinion(x, y, type, source) {
    const base = ENEMY_BASE[type] || ENEMY_BASE.normal;
    const sx = Math.max(10, Math.min(this.worldLength - 10, x - 40 + Math.random() * 80));
    const sy = this.groundTop + Math.random() * (this.groundBottom - this.groundTop);
    const e = new Enemy(this, base.id, sx, sy, {
      hpMult: (this._waveHpMult || 1) * 0.5,
      dmgMult: (this._waveDmgMult || 1) * 0.7,
      worldIndex: this.worldIndex
    });
    e.id = ENTITY_ID++;
    e.summonedBy = source ? source.id : 0;
    this.enemies.push(e);
    return e;
  }

  summonMinions(x, y, count) {
    for (let i = 0; i < count; i++) this.spawnMinion(x, y, 'fast');
    this.spawnRing(x, y, 60, WORLDS[this.worldIndex].accent);
  }

  spawnSplit(x, y, split) {
    const count = split.count || 2;
    const type = split.type || 'fast';
    for (let i = 0; i < count; i++) {
      const off = (i - (count - 1) / 2) * 46;
      const e = new Enemy(this, type, Math.max(10, Math.min(this.worldLength - 10, x + off)), y, {
        hpMult: (this._waveHpMult || 1) * 0.55,
        dmgMult: (this._waveDmgMult || 1) * 0.6,
        worldIndex: this.worldIndex
      });
      e.id = ENTITY_ID++;
      this.enemies.push(e);
    }
    this.spawnRing(x, y - 24, 44, (ENEMY_BASE[type] || ENEMY_BASE.normal).color);
  }

  blockerProtection(target) {
    if (!target || target.isBlocker) return 1;
    let mult = 1;
    for (const e of this.enemies) {
      if (!e || e.dead || !e.isBlocker) continue;
      if (Math.hypot(e.x - target.x, e.y - target.y) <= (e.def.auraRange || 170)) {
        mult = Math.min(mult, 1 - (e.def.auraReduce || 0.3));
      }
    }
    return mult;
  }

  spawnProjectile(opts) {
    this.projectiles.push({
      x: opts.x, y: opts.y, vx: opts.vx, vy: opts.vy || 0,
      damage: opts.damage, size: opts.size || 6, color: opts.color || '#fff',
      pierce: opts.pierce || 0, explode: opts.explode || 0,
      life: opts.life || 2.2, hit: new Set(), dead: false
    });
  }

  spawnEnemyProjectile(opts) {
    this.enemyProjectiles.push({
      x: opts.x, y: opts.y, vx: opts.vx, vy: opts.vy || 0,
      damage: opts.damage, size: opts.size || 9, color: opts.color || '#ff8a80',
      life: opts.life || 3, homing: opts.homing || 0, poison: opts.poison || 0, dead: false
    });
  }

  clearEnemyProjectiles() {
    for (const p of this.enemyProjectiles) {
      this.spawnSmallHit(p.x, p.y, '#80cbc4');
    }
    this.enemyProjectiles.length = 0;
  }

  updateProjectiles(dt) {
    const out = [];
    for (const p of this.projectiles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0 || p.x < this.camera.x - 100 || p.x > this.camera.x + this.viewWidth + 300) continue;
      let done = false;
      for (const e of this.enemies) {
        if (e.dead || p.hit.has(e.id)) continue;
        const ey = e.y - 34 * e.scale;
        if (Math.hypot(e.x - p.x, ey - p.y) < 26 * e.scale + p.size) {
          p.hit.add(e.id);
          if (p.explode > 0) {
            this.explodeProjectile(p);
            done = true;
            break;
          }
          this.damageEnemy(e, p.damage, { knockback: 90 });
          if (p.pierce > 0) p.pierce -= 1;
          else { done = true; break; }
        }
      }
      if (!done && this.hazards.tryIntercept(p.x, p.y, p.size + 12)) {
        this.spawnSmallHit(p.x, p.y, '#80cbc4');
        done = true;
      }
      if (!done) out.push(p);
    }
    this.projectiles = out;
  }

  explodeProjectile(p) {
    this.spawnExplosion(p.x, p.y, p.size * 3, p.color);
    this.damageEnemiesInArea(p.x, p.y, 90, p.damage, { faceAll: true, knockback: 120 });
    this.audio.play('hit_heavy');
    this.shake(5, 0.18);
  }

  updateEnemyProjectiles(dt) {
    const p0 = this.player;
    const out = [];
    for (const p of this.enemyProjectiles) {
      if (p.homing > 0) {
        const dx = p0.x - p.x;
        const dy = (p0.y - 40) - p.y;
        const d = Math.hypot(dx, dy) || 1;
        const speed = Math.hypot(p.vx, p.vy) || 1;
        const steer = Math.min(1, p.homing * dt);
        p.vx = p.vx * (1 - steer) + (dx / d) * speed * steer;
        p.vy = p.vy * (1 - steer) + (dy / d) * speed * steer;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) continue;
      if (Math.hypot(p.x - p0.x, (p.y - (p0.y - 40)) ) < p.size + 24) {
        if (p0.takeDamage(p.damage)) {
          if (p.poison > 0) p0.applyPoison(p.damage * p.poison, 3);
          this.spawnSmallHit(p.x, p.y, p.color);
        }
        continue;
      }
      if (this.hazards.tryIntercept(p.x, p.y, p.size + 10)) continue;
      if (p.x < this.camera.x - 150) continue;
      out.push(p);
    }
    this.enemyProjectiles = out;
  }

  updateCoins(dt) {
    const pl = this.player;
    const out = [];
    for (const c of this.coins) {
      c.life -= dt;
      c.vy += 600 * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      if (c.y > c.baseY) { c.y = c.baseY; c.vy *= -0.45; c.vx *= 0.7; }
      const dx = pl.x - c.x;
      const dy = (pl.y - 30) - c.y;
      const dist = Math.hypot(dx, dy);
      if (dist < pl.magnetRadius + 30) {
        const pull = Math.min(1, (1 - dist / (pl.magnetRadius + 30)) * 6);
        c.x += dx * pull * dt * 3;
        c.y += dy * pull * dt * 3;
      }
      if (dist < 34) { this.collectCoin(c); continue; }
      if (c.life > 0) out.push(c);
    }
    this.coins = out;
  }

  spawnCoin(x, y, value) {
    this.coins.push({
      x, y, baseY: this.groundBottom - 10,
      vx: (Math.random() - 0.5) * 160,
      vy: -180 - Math.random() * 140,
      value, life: 9
    });
  }

  collectCoin(c) {
    this.addCoins(c.value, c.x, c.y);
    this.spawnSmallHit(c.x, c.y, '#ffd45e');
  }

  addCoins(amount, x, y) {
    const gained = Math.round(amount * (this.player ? this.player.coinMult : 1));
    this.sessionCoins += gained;
    this.save.coins += gained;
    this.save.saveDebounced();
    this.audio.play('coin');
    if (x !== undefined) this.spawnSmallHit(x, y, '#ffd45e');
    return gained;
  }

  vacuumCoins(x, y, radius) {
    if (!this.coins.length) return;
    const keep = [];
    for (const c of this.coins) {
      if (Math.hypot(c.x - x, c.y - y) < radius) this.collectCoin(c);
      else keep.push(c);
    }
    this.coins = keep;
  }

  taxCoins(rate) {
    if (this.debuffSuppressed > 0) return;
    const amount = Math.floor(this.sessionCoins * rate);
    if (amount <= 0) return;
    this.sessionCoins -= amount;
    const pl = this.player;
    for (let i = 0; i < 6; i++) {
      this.particles.push({
        x: pl.x + (Math.random() - 0.5) * 40, y: pl.y - 40,
        vx: (Math.random() - 0.5) * 200, vy: -120 - Math.random() * 100,
        life: 0.9, maxLife: 0.9, color: '#f2b8b5', size: 5, gravity: 420
      });
    }
    this.ui.toast('Козявка спёрла ' + amount + ' монет');
  }

  updateEffects(dt) {
    for (const t of this.damageTexts) { t.life -= dt; t.y += t.vy * dt; }
    this.damageTexts = this.damageTexts.filter((t) => t.life > 0);
    for (const p of this.particles) {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += (p.gravity || 0) * dt;
      p.vx *= 0.98;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
    for (const r of this.rings) { r.life -= dt; r.r += (r.maxR - r.r) * Math.min(1, dt * 8); }
    this.rings = this.rings.filter((r) => r.life > 0);
  }

  spawnDamageText(x, y, value) {
    if (this.settings && this.settings.damageNumbers === false) return;
    this.damageTexts.push({ x, y, value, life: 0.8, vy: -70 });
  }

  spawnSmallHit(x, y, color) {
    const n = Math.round(5 * (this.settings ? this.settings.particles : 1));
    for (let i = 0; i < n; i++) {
      this.particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 260,
        vy: (Math.random() - 0.7) * 240,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6, color, size: 2 + Math.random() * 3, gravity: 500
      });
    }
  }

  spawnExplosion(x, y, radius, color) {
    const n = Math.round(16 * (this.settings ? this.settings.particles : 1));
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 120 + Math.random() * 260;
      this.particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
        life: 0.5 + Math.random() * 0.35, maxLife: 0.85,
        color, size: 3 + Math.random() * 5, gravity: 380
      });
    }
    this.spawnRing(x, y, radius, color);
  }

  spawnRing(x, y, radius, color) {
    if (this.settings && this.settings.particles <= 0) return;
    this.rings.push({ x, y, r: 6, maxR: radius, color, life: 0.4 });
  }

  aliveEnemyCount() {
    let n = 0;
    for (const e of this.enemies) if (!e.dead) n++;
    return n;
  }

  nearestEnemy(x, y, maxDist = 99999) {
    let best = null;
    let bd = maxDist;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - x, e.y - y);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }

  damageEnemy(enemy, dmg, opts = {}) {
    if (!enemy || enemy.dead) return;
    enemy.takeDamage(dmg, opts);
  }

  damageEnemiesInArea(x, y, radius, dmg, opts = {}) {
    for (const e of this.enemies) {
      if (e.dead) continue;
      if (opts.facing && (e.x - x) * opts.facing < -radius * 0.6) continue;
      if (Math.hypot(e.x - x, e.y - y) < radius + 20 * e.scale) {
        e.takeDamage(dmg, opts);
      }
    }
  }

  stunEnemiesInArea(x, y, radius, duration) {
    for (const e of this.enemies) {
      if (e.dead) continue;
      if (Math.hypot(e.x - x, e.y - y) < radius) e.stunTimer = Math.max(e.stunTimer, duration);
    }
  }

  hazardFalling() { return this.hazards.anyFalling; }

  tryIntercept(x, y, radius) { return this.hazards.tryIntercept(x, y, radius); }

  onEnemyDeath(enemy) {
    this.kills += 1;
    if (enemy === this.activeBoss) {
      this.activeBoss = null;
      this.clearEnemyProjectiles();
      this.ui.toast('Босс повержен!');
    }
    this.audio.play(enemy.isBoss ? 'victory' : 'hit_heavy');
    const drops = enemy.isBoss ? 12 : 1 + (Math.random() < 0.25 ? 1 : 0);
    const each = Math.max(1, Math.round(enemy.coins / drops));
    for (let i = 0; i < drops; i++) this.spawnCoin(enemy.x, enemy.y - 20, each);
    this.player.gainXp(enemy.xp);
    this.spawnExplosion(enemy.x, enemy.y - 30 * enemy.scale, enemy.isBoss ? 140 : 50, enemy.color);
    this.shake(enemy.isBoss ? 12 : 3, enemy.isBoss ? 0.45 : 0.12);
  }

  onPlayerDeath() {
    if (this.finished) return;
    this.finished = true;
    this.state = 'defeat';
    this.audio.play('gameover');
    this.save.saveNow();
    this.ui.showDefeat({
      worldIndex: this.worldIndex,
      wave: this.currentWave,
      kills: this.kills,
      coins: this.sessionCoins
    });
  }

  onVictory() {
    if (this.finished) return;
    this.finished = true;
    this.state = 'victory';
    this.save.worldsUnlocked = Math.min(WORLDS.length, Math.max(this.save.worldsUnlocked, this.worldIndex + 2));
    this.save.saveNow();
    this.audio.play('victory');
    this.ui.showVictory({
      worldName: WORLDS[this.worldIndex].name,
      worldIndex: this.worldIndex,
      kills: this.kills,
      coins: this.sessionCoins,
      time: Math.round(this.elapsed)
    });
  }

  usePotion(index) {
    if (this.state !== 'playing' || !this.player) return;
    const potion = POTIONS[index];
    if (!potion) return;
    if ((this.save.potions[potion.id] || 0) <= 0) {
      this.ui.toast('Зелье закончилось: ' + potion.name);
      return;
    }
    this.save.potions[potion.id] -= 1;
    this.save.saveDebounced();
    this.audio.play('buy');
    const p = this.player;
    if (potion.id === 'heal') {
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.6);
      for (const c of this.companions) { c.koTimer = 0; c.hp = Math.max(c.hp, c.maxHp * 0.4); }
      this.spawnRing(p.x, p.y - 40, 90, potion.color);
    } else if (potion.id === 'rage') {
      p.rageTimer = potion.duration;
    } else if (potion.id === 'shield') {
      p.shieldTimer = potion.duration;
    } else if (potion.id === 'turbo') {
      p.turboTimer = potion.duration;
      this.debuffSuppressed = potion.duration;
    }
    this.ui.toast('Использовано: ' + potion.name);
    this.ui.updatePotionSlots();
  }

  buildCompanions() {
    this.companions = [];
    let index = 0;
    for (const def of COMPANIONS) {
      const st = this.save.companions[def.id];
      if (st && st.owned) {
        this.companions.push(new Companion(this, def, st.level, index));
        index += 1;
      }
    }
  }

  startWorld(index) {
    if (index < 0 || index >= WORLDS.length) return;
    if (index >= this.save.worldsUnlocked) { this.ui.toast('Этот мир ещё закрыт'); return; }
    this.worldIndex = index;
    const world = WORLDS[index];
    this.worldLength = world.worldLength;
    this.currentWave = 0;
    this.sessionCoins = 0;
    this.kills = 0;
    this.elapsed = 0;
    this.debuffSuppressed = 0;
    this.enemies = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.coins = [];
    this.particles = [];
    this.damageTexts = [];
    this.rings = [];
    this.activeBoss = null;
    this.currentBossName = '';
    this.camera.x = 0;
    this.shakeTime = 0;
    this.shakeMag = 0;
    this.finished = false;
    this.equippedWeapon = getWeapon(this.save.player.weaponId);
    this.player = new Player(this, this.save);
    this.buildCompanions();
    this.hazards.reset();
    this.applyAccent();
    this.state = 'playing';
    this.ui.show('game');
    this.ensureAudio();
    this.startWave(1);
  }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.audio.play('select');
    this.ui.show('pause');
  }

  resume() {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.audio.play('select');
    this.ui.show('game');
  }

  quitToMenu() {
    this.state = 'menu';
    this.activeBoss = null;
    this.waveActive = false;
    this.spawnQueue = [];
    this.save.saveNow();
    this.ui.refreshMenu();
    this.ui.show('menu');
  }

  backToMenu() { this.quitToMenu(); }

  openMap() { this.ui._mapPage = null; this.ui.renderMap(); this.ui.show('map'); }
  openShop() { this.ui.renderShop(); this.ui.show('shop'); }
  openWeapons() { this.ui.renderWeapons(); this.ui.show('weapons'); }
  openCustomize() { this.ui.renderCustomize(); this.ui.show('customize'); }

  nextWorld() {
    const next = this.worldIndex + 1;
    if (next < WORLDS.length && next < this.save.worldsUnlocked) this.startWorld(next);
    else this.quitToMenu();
  }

  retryWorld() { this.startWorld(this.worldIndex); }

  unlockWorld(index) {
    if (index !== this.save.worldsUnlocked) return;
    const cost = worldUnlockCost(index);
    if (this.save.coins < cost) return;
    this.save.coins -= cost;
    this.save.worldsUnlocked = index + 1;
    this.save.saveNow();
    this.audio.play('buy');
    this.ui.toast('Мир открыт: ' + WORLDS[index].name);
    this.ui.renderMap();
  }

  buyUpgrade(id) {
    const u = getUpgrade(id);
    if (!u) return;
    const lvl = this.save.upgrades[id] || 0;
    if (lvl >= u.maxLevel) return;
    const cost = u.cost(lvl);
    if (this.save.coins < cost) return;
    this.save.coins -= cost;
    this.save.upgrades[id] = lvl + 1;
    if (this.player) this.player.recomputeStats(this.save);
    this.save.saveNow();
    this.audio.play('buy');
    this.ui.toast(u.name + ' улучшен до ур. ' + (lvl + 1));
    this.ui.renderShop();
  }

  buyPotion(id) {
    const p = getPotion(id);
    if (!p) return;
    if (this.save.coins < p.price) return;
    this.save.coins -= p.price;
    this.save.potions[id] = (this.save.potions[id] || 0) + 1;
    this.save.saveNow();
    this.audio.play('buy');
    this.ui.toast('Куплено: ' + p.name);
    this.ui.renderShop();
    this.ui.updatePotionSlots();
  }

  buyCompanion(id) {
    const def = getCompanion(id);
    if (!def) return;
    const st = this.save.companions[id];
    if (!st || st.owned) return;
    if (this.save.coins < def.cost) return;
    this.save.coins -= def.cost;
    st.owned = true;
    st.level = 1;
    this.save.saveNow();
    this.audio.play('buy');
    this.ui.toast(def.name + ' присоединился к отряду!');
    this.ui.renderShop();
  }

  levelCompanion(id) {
    const st = this.save.companions[id];
    if (!st || !st.owned || st.level >= 25) return;
    const cost = companionLevelCost(st.level);
    if (this.save.coins < cost) return;
    this.save.coins -= cost;
    st.level += 1;
    this.save.saveNow();
    this.audio.play('levelup');
    this.ui.toast((getCompanion(id).name) + ' повысил уровень: ' + st.level);
    this.ui.renderShop();
  }

  buyWeapon(id) {
    const w = getWeapon(id);
    if (!w) return;
    if (this.save.player.ownedWeapons.includes(id)) return;
    if (this.save.coins < w.price) return;
    this.save.coins -= w.price;
    this.save.player.ownedWeapons.push(id);
    this.save.player.weaponId = id;
    this.equippedWeapon = w;
    this.save.saveNow();
    this.audio.play('buy');
    this.ui.toast('Получено оружие: ' + w.name);
    this.ui.renderWeapons();
  }

  equipWeapon(id) {
    const w = getWeapon(id);
    if (!w) return;
    if (!this.save.player.ownedWeapons.includes(id)) return;
    this.save.player.weaponId = id;
    this.equippedWeapon = w;
    this.save.saveNow();
    this.audio.play('select');
    this.ui.renderWeapons();
  }

  draw() {
    const ctx = this.ctx;
    const t = performance.now() / 1000;
    ctx.save();
    if (this.shakeMag > 0) {
      const m = this.shakeMag;
      ctx.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m);
    }
    const inWorld = (this.state === 'playing' || this.state === 'paused' || this.state === 'victory' || this.state === 'defeat') && this.player;
    if (inWorld) {
      drawWorldBg(ctx, this, t);
      const list = [];
      for (const e of this.enemies) list.push(e);
      for (const c of this.companions) list.push(c);
      list.push(this.player);
      list.sort((a, b) => a.y - b.y);
      for (const d of list) d.draw(ctx, this.camera);
      for (const c of this.coins) drawCoin(ctx, c, this.camera, t, this);
      for (const p of this.projectiles) drawProjectile(ctx, p, this.camera, p.color, this);
      for (const p of this.enemyProjectiles) drawProjectile(ctx, p, this.camera, p.color, this);
      this.hazards.draw(ctx, this.camera);
      drawEffects(ctx, this);
      drawVignette(ctx, this);
    } else {
      drawMenuBg(ctx, this, t);
      drawVignette(ctx, this);
    }
    ctx.restore();
  }
}

const game = new Game();

export { Game, game };
