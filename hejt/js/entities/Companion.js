import { companionStats } from '../config/companions.js?v=20261218n';

export class Companion {
  constructor(game, def, level, index) {
    this.game = game;
    this.def = def;
    this.index = index;
    this.level = level;
    this.stats = companionStats(def, level);
    this.x = game.player.x - 60 - index * 50;
    this.y = game.player.y;
    this.hp = this.stats.maxHp;
    this.maxHp = this.stats.maxHp;
    this.facing = 1;
    this.attackCooldown = 0;
    this.state = 'normal';
    this.debuffTimer = 0;
    this.rollTimer = 0;
    this.koTimer = 0;
    this.kiwiActive = true;
    this.kiwiTimer = this.stats.debuff.activeTime || 12;
    this.animTime = 0;
    this.walkPhase = 0;
    this.swing = 0;
  }

  get reduction() {
    const mot = (this.game.save.upgrades.motivation || 0) * 0.03;
    return Math.min(0.75, mot);
  }

  get isDown() {
    return this.koTimer > 0;
  }

  update(dt) {
    this.animTime += dt;
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.swing = Math.max(0, this.swing - dt);
    if (this.koTimer > 0) { this.koTimer -= dt; return; }

    const player = this.game.player;
    const d = this.def.debuff || {};

    this.updateKiwi(dt, d);
    this.updateSpecialDebuff(dt, d, player);

    if (this.state === 'debuff') {
      this.debuffTimer -= dt;
      if (this.debuffTimer <= 0) this.state = 'normal';
    }

    if (this.state === 'debuff' && (this.def.id === 'cool_cat' || this.def.id === 'kozyavka')) {
      return;
    }
    if (this.def.id === 'kiwi' && !this.kiwiActive) {
      this.chill(dt);
      return;
    }

    let targetX = player.x - player.facing * (70 + this.index * 45);
    let targetY = player.y + (this.index % 2 === 0 ? -18 : 18);

    if ((this.def.id === 'yosul' || this.def.id === 'neversin') && this.state === 'normal') {
      const enemy = this.game.nearestEnemy(player.x + player.facing * 120, player.y, 400);
      if (enemy) { targetX = enemy.x; targetY = enemy.y; }
    }

    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.hypot(dx, dy);
    const spd = this.stats.speed;
    if (dist > 6) {
      this.x += (dx / dist) * Math.min(spd * dt, dist);
      this.y += (dy / dist) * Math.min(spd * 0.7 * dt, Math.abs(dy));
      if (Math.abs(dx) > 2) this.facing = dx > 0 ? 1 : -1;
      this.walkPhase += dt * 9;
    }
    this.x = Math.max(20, Math.min(this.game.worldLength - 20, this.x));
    this.y = Math.max(this.game.groundTop, Math.min(this.game.groundBottom, this.y));

    if (this.def.id === 'kozyavka') {
      this.game.vacuumCoins(this.x, this.y, this.stats.vacuumRadius || 60);
    }

    if (this.attackCooldown <= 0) this.tryAttack();
  }

  updateKiwi(dt, d) {
    if (this.def.id !== 'kiwi') return;
    this.kiwiTimer -= dt;
    if (this.kiwiActive) {
      if (this.kiwiTimer <= 0) {
        this.kiwiActive = false;
        this.kiwiTimer = d.chillTime;
        this.state = 'debuff';
        this.debuffTimer = 999;
      }
    } else {
      if (this.kiwiTimer <= 0) {
        this.kiwiActive = true;
        this.kiwiTimer = d.activeTime;
        this.state = 'normal';
      }
    }
  }

  updateSpecialDebuff(dt, d, player) {
    if (this.def.id === 'kozyavka') {
      if (this.state === 'normal') {
        this.rollTimer += dt;
        if (this.rollTimer >= d.interval) {
          this.rollTimer = 0;
          if (Math.random() < d.chance * (1 - this.reduction)) {
            this.state = 'debuff';
            this.debuffTimer = d.duration * (1 - this.reduction);
          }
        }
      } else {
        this.rollTimer = 0;
      }
    } else if (this.def.id === 'yosul') {
      if (this.state === 'normal') {
        const enemies = this.game.aliveEnemyCount();
        if (enemies >= 2) {
          this.hp -= dt * (6 + enemies * 2) * (1 - (this.stats.debuff.lifesteal || 0));
        }
        if (this.hp <= 0) {
          this.hp = 0;
          this.koTimer = d.knockoutTime * (1 - this.reduction);
          this.game.ui.toast('Йосул в нокауте!');
        }
      }
    }
  }

  chill(dt) {
    const targetX = this.game.player.x + this.game.player.facing * 80;
    const targetY = this.game.groundBottom - 10;
    this.x += (targetX - this.x) * Math.min(1, dt * 3);
    this.y += (targetY - this.y) * Math.min(1, dt * 3);
  }

  tryAttack() {
    const player = this.game.player;
    const range = this.stats.attackRange;
    const enemy = this.game.nearestEnemy(this.x, this.y, range + 30);
    const dark = this.game.hazardFalling();
    if (!enemy) return;

    this.facing = enemy.x > this.x ? 1 : -1;
    this.attackCooldown = this.stats.attackCooldown;
    this.walkPhase += 1.5;

    if (this.def.id === 'kozyavka') {
      this.game.damageEnemy(enemy, this.stats.damage, { knockback: 60 });
      this.game.audio.play('hit');
      this.game.spawnSmallHit(enemy.x, enemy.y, this.def.color);
      this.hp = Math.min(this.stats.maxHp, this.hp + this.stats.damage * 0.05);
    } else if (this.def.id === 'red_cat') {
      this.game.audio.play('hit');
      this.game.damageEnemy(enemy, this.stats.damage, { stun: this.stats.meowStun, knockback: 90 });
      this.game.stunEnemiesInArea(this.x, this.y, 140, this.stats.meowStun);
      this.game.clearEnemyProjectiles(this.x, this.y, 180);
      this.game.spawnRing(this.x, this.y - 30, 140, this.def.color);
    } else if (this.def.id === 'cool_cat') {
      this.game.audio.play('hit_heavy');
      const r = this.stats.aoeRadius;
      const miss = Math.random() < this.stats.debuff.missChance;
      this.game.damageEnemiesInArea(this.x, this.y, r, this.stats.damage, {
        breakShield: true,
        knockback: 140,
        faceAll: true,
        missSmall: miss
      });
      this.game.spawnRing(this.x, this.y - 30, r, this.def.color);
      this.state = 'debuff';
      this.debuffTimer = this.stats.debuff.duration * (1 - this.reduction);
    } else if (this.def.id === 'yosul') {
      const crit = Math.random() < (this.stats.critChance || 0.35);
      const dmg = this.stats.damage * (crit ? (this.stats.critMult || 2) : 1);
      this.game.damageEnemy(enemy, dmg, { knockback: 50, bleed: this.stats.bleed || 0 });
      this.game.audio.play('hit');
      this.game.spawnSmallHit(enemy.x, enemy.y, crit ? '#ffe082' : this.def.color);
      this.hp = Math.min(this.stats.maxHp, this.hp + dmg * (this.stats.debuff.lifesteal || 0));
    } else if (this.def.id === 'neversin') {
      this.swing = 0.22;
      this.game.audio.play('hit_heavy');
      this.game.damageEnemy(enemy, this.stats.damage, { knockback: 180, stun: 0.3 });
      this.game.spawnSmallHit(enemy.x, enemy.y, this.def.color);
    } else if (this.def.id === 'kiwi') {
      const isBoss = enemy.isBoss;
      this.game.audio.play('hit_heavy');
      if (!isBoss && !enemy.isTank) {
        this.game.damageEnemy(enemy, enemy.hp + 999, { knockback: 160 });
      } else {
        this.game.damageEnemy(enemy, this.stats.damage, { knockback: 160, breakShield: true });
      }
      this.game.spawnSmallHit(enemy.x, enemy.y, this.def.color);
      this.game.taxCoins(this.stats.debuff.tax || 0.2);
    }
  }

  draw(ctx, camera) {
    const sx = this.x - camera.x;
    const scale = this.game.scaleForY(this.y);
    const sprite = this.game.assets.get(this.def.sprite);
    const h = 64 * scale;
    const w = h * (sprite.width / sprite.height || 0.85);

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(sx, this.y + 3, w * 0.3, 6 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(sx, this.y);
    if (this.isDown) {
      ctx.globalAlpha = 0.4;
      ctx.rotate(-0.5);
    }
    ctx.scale(this.facing, 1);
    const bob = this.state === 'normal' ? Math.sin(this.walkPhase) * 2 * scale : 0;
    ctx.drawImage(sprite, -w / 2, -h + bob, w, h);
    ctx.restore();

    if (this.swing > 0 && this.def.id === 'neversin') {
      const prog = 1 - this.swing / 0.22;
      ctx.save();
      ctx.translate(sx + this.facing * 24 * scale, this.y - 38 * scale);
      ctx.rotate((-0.9 + prog * 1.8) * this.facing);
      ctx.globalAlpha = 0.95;
      ctx.strokeStyle = '#a1887f';
      ctx.lineWidth = 7 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(34 * scale, 0);
      ctx.stroke();
      ctx.fillStyle = '#8d6e63';
      ctx.beginPath();
      ctx.arc(34 * scale, 0, 9 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.45 * (this.swing / 0.22);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5 * scale;
      ctx.beginPath();
      if (this.facing > 0) ctx.arc(sx + 22 * scale, this.y - 38 * scale, 40 * scale, -0.6, 0.6);
      else ctx.arc(sx - 22 * scale, this.y - 38 * scale, 40 * scale, Math.PI - 0.6, Math.PI + 0.6);
      ctx.stroke();
      ctx.restore();
    }

    this.drawStatus(ctx, sx, this.y - h - 6 * scale, scale);
    this.drawHp(ctx, sx, this.y - h - 30 * scale, w);
  }

  drawHp(ctx, sx, y, w) {
    if (this.def.id === 'kiwi' && this.kiwiActive) return;
    const ratio = this.koTimer > 0 ? 0 : Math.max(0, this.hp / this.maxHp);
    if (ratio >= 1 && this.state === 'normal') return;
    const bw = Math.max(28, w * 0.7);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(sx - bw / 2, y, bw, 4);
    ctx.fillStyle = this.koTimer > 0 ? '#938f99' : '#7ddc9c';
    ctx.fillRect(sx - bw / 2, y, bw * ratio, 4);
  }

  drawStatus(ctx, sx, y, scale) {
    let label = null;
    let color = this.def.color;
    if (this.koTimer > 0) { label = 'KO'; color = '#f2b8b5'; }
    else if (this.def.id === 'kiwi' && !this.kiwiActive) { label = '😎'; color = '#b0ff6b'; }
    else if (this.state === 'debuff') {
      if (this.def.id === 'kozyavka') label = 'Zzz';
      else if (this.def.id === 'red_cat') label = '!';
      else if (this.def.id === 'cool_cat') label = '?';
      else if (this.def.id === 'yosul') label = '!!';
      else label = '…';
    }
    if (!label) return;
    ctx.save();
    ctx.font = `700 ${Math.round(12 * scale)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    const w = ctx.measureText(label).width + 12;
    ctx.beginPath();
    ctx.roundRect(sx - w / 2, y - 16 * scale, w, 16 * scale, 8 * scale);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.fillText(label, sx, y - 4 * scale);
    ctx.restore();
  }
}
