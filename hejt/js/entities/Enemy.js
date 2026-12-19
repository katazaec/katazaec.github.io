import { ENEMY_BASE } from '../config/enemies.js?v=20261218n';

export class Enemy {
  constructor(game, type, x, y, opts = {}) {
    this.game = game;
    this.type = type;
    const base = ENEMY_BASE[type] || ENEMY_BASE.normal;
    this.def = base;
    this.isBoss = !!opts.boss;
    this.isTank = type === 'tank' || (this.isBoss && opts.boss && opts.boss.shield);
    this.isRanged = base.ranged || (this.isBoss && opts.boss && opts.boss.ranged);
    this.shield = base.shield || (this.isBoss && opts.boss && opts.boss.shield) || false;
    this.color = this.isBoss && opts.boss ? opts.boss.color : base.color;
    this.evade = base.evade || 0;
    this.armor = base.armor || 0;
    this.isBlocker = !!base.blocker;
    this.isElite = !!base.elite;
    this.knockbackResist = base.knockbackResist || 0;

    const hpMult = opts.hpMult || 1;
    const dmgMult = opts.dmgMult || 1;
    const worldIndex = opts.worldIndex || 0;

    if (this.isBoss && opts.boss) {
      if (opts.boss.generated) {
        this.maxHp = Math.round(opts.boss.hp);
        this.damage = Math.round(opts.boss.damage);
      } else {
        this.maxHp = Math.round(opts.boss.hp * (1 + worldIndex * 0.1));
        this.damage = Math.round(opts.boss.damage * (1 + worldIndex * 0.15));
      }
      this.speed = opts.boss.speed;
      this.scale = 1.75;
      this.xp = Math.round(200 + worldIndex * 120 + worldIndex * worldIndex * 8);
      this.coins = Math.round(150 + worldIndex * 90 + worldIndex * worldIndex * 14);
      this.summon = !!opts.boss.summon;
      this.summonTimer = 5;
      this.attackRange = opts.boss.ranged ? 340 : 90;
    } else {
      this.maxHp = Math.round(base.hp * hpMult);
      this.damage = Math.round(base.dmg * dmgMult);
      this.speed = base.speed;
      this.scale = base.scale;
      this.xp = Math.round(base.xp * (1 + worldIndex * 0.5));
      this.coins = Math.round(base.coins * (1 + worldIndex * 0.4));
      this.attackRange = base.attackRange || 70;
    }

    this.hp = this.maxHp;
    this.x = x;
    this.y = y;
    this.facing = -1;
    this.attackCooldown = 0.5 + Math.random() * 0.8;
    this.stunTimer = 0;
    this.hitFlash = 0;
    this.kbX = 0;
    this.kbY = 0;
    this.bleedTimer = 0;
    this.bleedDps = 0;
    this.dead = false;
    this.animTime = Math.random() * 10;
    this.walkPhase = 0;
    this.regenTimer = base.regenShield || 0;
    this.healTimer = base.healAura ? base.healEvery * 0.5 : 0;
    this.summonTimer = base.summon ? base.summon.every * 0.7 : 0;
    this.minionCount = 0;
    this.dashState = 'idle';
    this.dashTimer = base.dash ? 0.8 + Math.random() * 1.5 : 0;
    this.dashX = 1;
    this.dashY = 0;
  }

  applyKnockback(power, dirX, dirY) {
    const len = Math.hypot(dirX, dirY) || 1;
    const eff = power * (1 - this.knockbackResist);
    this.kbX += (dirX / len) * eff;
    this.kbY += (dirY / len) * eff * 0.4;
  }

  takeDamage(dmg, opts = {}) {
    if (this.dead) return;
    if (this.evade > 0 && !opts.unavoidable && Math.random() < this.evade) {
      this.hitFlash = Math.max(this.hitFlash, 0.08);
      this.game.spawnSmallHit(this.x, this.y - 40 * this.scale, '#e0f7fa');
      this.game.spawnDamageText(this.x, this.y - 50 * this.scale, 'мимо');
      return;
    }
    let real = Number(dmg) || 0;
    if (this.armor > 0) real *= (1 - this.armor);
    if (!opts.environmental && this.game.blockerProtection) real *= this.game.blockerProtection(this);
    if (this.shield && !opts.breakShield) real *= 0.45;
    if (opts.breakShield && this.shield) {
      this.shield = false;
      if (this.def.regenShield) this.regenTimer = this.def.regenShield;
    }
    this.hp -= real;
    this.hitFlash = 0.2;
    if (opts.stun) {
      const stunMult = this.isBoss ? 0.35 : (this.isElite ? 0.5 : 1);
      this.stunTimer = Math.max(this.stunTimer, opts.stun * stunMult);
    }
    if (opts.bleed) { this.bleedDps = Math.max(this.bleedDps, opts.bleed / 3); this.bleedTimer = 3; }
    if (opts.knockback) {
      const ang = opts.faceAll ? Math.random() * Math.PI * 2 : (this.x > this.game.player.x ? 1 : -1);
      this.applyKnockback(opts.knockback, opts.faceAll ? Math.cos(ang) : ang, opts.faceAll ? Math.sin(ang) : 0);
    }
    this.game.spawnDamageText(this.x, this.y - 50 * this.scale, Math.round(real));
    if (this.hp <= 0) this.die();
  }

  die() {
    if (this.dead) return;
    this.dead = true;
    const base = this.def;
    if (!this.isBoss) {
      if (base.split) this.game.spawnSplit(this.x, this.y, base.split);
      if (base.explode) {
        this.game.spawnExplosion(this.x, this.y - 30 * this.scale, base.explode, this.color);
        this.game.spawnRing(this.x, this.y - 30, base.explode, this.color);
        this.game.audio.play('hit_heavy');
        this.game.shake(6, 0.2);
        const pl = this.game.player;
        if (pl && Math.hypot(pl.x - this.x, pl.y - this.y) < base.explode + 20) {
          pl.takeDamage(Math.round(this.damage * 1.1));
        }
      }
    }
    this.game.onEnemyDeath(this);
  }

  update(dt) {
    if (this.dead) return;
    this.animTime += dt;
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);

    if (this.bleedTimer > 0) {
      this.bleedTimer -= dt;
      this.hp -= this.bleedDps * dt;
      if (this.hp <= 0) { this.die(); return; }
    }

    if (this.stunTimer > 0) {
      this.stunTimer -= dt;
      this.applyMove(dt);
      return;
    }

    const player = this.game.player;
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const dist = Math.hypot(dx, dy) || 1;
    this.facing = dx > 0 ? 1 : -1;

    if (this.def.regenShield && !this.shield) {
      this.regenTimer -= dt;
      if (this.regenTimer <= 0) {
        this.shield = true;
        this.regenTimer = this.def.regenShield;
        this.game.spawnRing(this.x, this.y - 30 * this.scale, 44, this.color);
      }
    }

    if (this.def.healAura) this.updateHealer(dt);
    if (this.def.summon && !this.isBoss) this.updateSummoner(dt);

    let handled = false;
    if (this.def.dash) handled = this.updateDash(dt, dx, dy, dist);

    if (!handled) {
      if (this.isRanged) {
        const desired = this.attackRange * 0.7;
        if (dist > desired) {
          this.x += (dx / dist) * this.speed * dt;
          this.y += (dy / dist) * this.speed * 0.6 * dt;
          this.walkPhase += dt * 6;
        } else if (dist < desired * 0.5) {
          this.x -= (dx / dist) * this.speed * 0.6 * dt;
          this.y -= (dy / dist) * this.speed * 0.4 * dt;
        }
        if (this.attackCooldown <= 0 && dist < this.attackRange) {
          this.attackCooldown = this.isBoss ? 1.4 : (this.def.cooldown || 2.4);
          this.throwProjectile();
        }
      } else {
        if (dist > this.attackRange * 0.7) {
          this.x += (dx / dist) * this.speed * dt;
          this.y += (dy / dist) * this.speed * 0.6 * dt;
          this.walkPhase += dt * 8;
        } else if (this.attackCooldown <= 0) {
          this.attackCooldown = this.isBoss ? 1.0 : (this.def.cooldown || 1.3);
          if (this.def.spin) this.spinAttack();
          else this.meleeAttack();
        }
      }
    }

    if (this.isBoss && this.summon) {
      this.summonTimer -= dt;
      if (this.summonTimer <= 0) {
        this.summonTimer = 6;
        this.game.summonMinions(this.x, this.y, 2 + (this.game.worldIndex % 3));
      }
    }

    this.x = Math.max(10, Math.min(this.game.worldLength - 10, this.x));
    this.y = Math.max(this.game.groundTop, Math.min(this.game.groundBottom, this.y));
    this.applyMove(dt);
  }

  updateDash(dt, dx, dy, dist) {
    const dash = this.def.dash;
    if (this.dashState === 'windup') {
      this.dashTimer -= dt;
      this.facing = dx > 0 ? 1 : -1;
      if (this.dashTimer <= 0) {
        this.dashState = 'dash';
        this.dashTimer = dash.dur;
        this.dashX = dx / dist;
        this.dashY = (dy / dist) * 0.6;
        this.game.audio.play('dash');
      }
      return true;
    }
    if (this.dashState === 'dash') {
      this.dashTimer -= dt;
      this.x += this.dashX * this.speed * dash.speed * dt;
      this.y += this.dashY * this.speed * dash.speed * dt;
      this.walkPhase += dt * 16;
      if (Math.random() < 0.4) this.game.spawnSmallHit(this.x, this.y - 24 * this.scale, this.color);
      if (this.dashTimer <= 0) {
        this.dashState = 'idle';
        this.dashTimer = dash.cooldown;
        this.attackCooldown = Math.min(this.attackCooldown, 0.3);
      }
      return true;
    }
    this.dashTimer -= dt;
    if (this.dashTimer <= 0 && dist < dash.range && dist > 50) {
      this.dashState = 'windup';
      this.dashTimer = dash.windup;
      this.game.spawnRing(this.x, this.y - 20 * this.scale, 30, this.color);
    }
    return false;
  }

  updateHealer(dt) {
    this.healTimer -= dt;
    if (this.healTimer > 0) return;
    this.healTimer = this.def.healEvery;
    let healed = 0;
    for (const e of this.game.enemies) {
      if (!e || e.dead || e === this) continue;
      if (e.hp >= e.maxHp) continue;
      if (Math.hypot(e.x - this.x, e.y - this.y) <= this.def.healAura) {
        e.hp = Math.min(e.maxHp, e.hp + e.maxHp * this.def.healAmount);
        healed++;
      }
    }
    if (healed > 0) {
      this.game.spawnRing(this.x, this.y - 30 * this.scale, this.def.healAura, '#7ddc9c');
      this.game.spawnDamageText(this.x, this.y - 72 * this.scale, '+');
    }
  }

  updateSummoner(dt) {
    this.summonTimer -= dt;
    if (this.summonTimer > 0) return;
    this.summonTimer = this.def.summon.every;
    if (this.minionCount >= this.def.summon.max) return;
    if (this.game.aliveEnemyCount() >= 60) return;
    const child = this.game.spawnMinion(this.x, this.y, this.def.summon.type, this);
    if (child) {
      this.minionCount += 1;
      this.game.spawnRing(this.x, this.y - 30 * this.scale, 50, this.color);
    }
  }

  applyMove(dt) {
    if (Math.abs(this.kbX) > 1) {
      this.x += this.kbX * dt;
      this.kbX *= 0.86;
    } else this.kbX = 0;
    if (Math.abs(this.kbY) > 1) {
      this.y += this.kbY * dt;
      this.kbY *= 0.86;
    } else this.kbY = 0;
  }

  meleeAttack() {
    const player = this.game.player;
    const dist = Math.hypot(player.x - this.x, player.y - this.y);
    if (dist < this.attackRange + 24) player.takeDamage(this.damage);
  }

  spinAttack() {
    const player = this.game.player;
    const dist = Math.hypot(player.x - this.x, player.y - this.y);
    this.game.spawnRing(this.x, this.y - 30 * this.scale, this.attackRange, this.color);
    if (dist < this.attackRange + 20) player.takeDamage(this.damage);
  }

  throwProjectile() {
    const player = this.game.player;
    const ang = Math.atan2(player.y - this.y, player.x - this.x);
    const bp = this.isBoss ? { speed: 300, vyRatio: 0.73, size: 14, color: this.color } : (this.def.projectile || {});
    const speed = bp.speed || 300;
    const vyRatio = bp.vyRatio !== undefined ? bp.vyRatio : 0.73;
    this.game.spawnEnemyProjectile({
      x: this.x + this.facing * 30,
      y: this.y - 40 * this.scale,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed * vyRatio,
      damage: this.damage,
      size: bp.size || (this.isBoss ? 14 : 9),
      color: bp.color || (this.isBoss ? this.color : '#ff8a80'),
      life: bp.life || 3,
      homing: bp.homing || 0,
      poison: bp.poison || 0
    });
  }

  draw(ctx, camera) {
    if (this.dead) return;
    const settings = this.game.settings || {};
    const sx = this.x - camera.x;
    const scale = this.game.scaleForY(this.y) * this.scale;
    const sprite = this.game.assets.get('тупой хейтар');
    const h = 82 * scale;
    const w = h * (sprite.width / sprite.height || 0.8);
    const def = this.def;

    if (this.isBlocker) {
      ctx.save();
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(sx, this.y - h * 0.4, def.auraRange * 0.62, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(sx, this.y + 4, w * 0.32, 9 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (this.dashState === 'windup') {
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(sx, this.y - h * 0.4);
      ctx.lineTo(sx + this.facing * 110 * scale, this.y - h * 0.4);
      ctx.stroke();
      ctx.restore();
    }

    if (this.stunTimer > 0) {
      ctx.save();
      ctx.font = `${18 * scale}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffe082';
      ctx.fillText('✶ ✶', sx, this.y - h - 16 * scale);
      ctx.restore();
    }

    ctx.save();
    ctx.translate(sx, this.y);
    ctx.scale(this.facing, 1);
    if (this.type === 'ghost') ctx.globalAlpha = 0.55 + Math.sin(this.animTime * 5) * 0.25;
    if (this.hitFlash > 0 && settings.hitFlash !== false) ctx.filter = 'brightness(2) saturate(0.2)';
    const bob = Math.sin(this.walkPhase) * 2 * scale;
    ctx.drawImage(sprite, -w / 2, -h + bob, w, h);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(sx, this.y - h * 0.45, w * 0.4, h * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (this.shield) {
      ctx.save();
      ctx.strokeStyle = this.armor > 0 ? '#b0bec5' : (this.isBlocker ? '#ef9a9a' : '#f9a825');
      ctx.lineWidth = (this.armor > 0 ? 4 : 3) * scale;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(sx, this.y - h * 0.45, h * 0.55, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (def.icon && !this.isBoss) {
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.font = `700 ${Math.round(15 * scale)}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillStyle = this.color;
      ctx.fillText(def.icon, sx, this.y - h - 4 * scale);
      ctx.restore();
    }

    if (this.isElite) {
      ctx.save();
      ctx.fillStyle = '#ffd740';
      const cy = this.y - h - 26 * scale;
      const cw = 9 * scale;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(sx + i * cw * 1.4 - cw * 0.5, cy);
        ctx.lineTo(sx + i * cw * 1.4, cy - 12 * scale);
        ctx.lineTo(sx + i * cw * 1.4 + cw * 0.5, cy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    if (!this.isBoss) this.drawHp(ctx, sx, this.y - h - 12 * scale, Math.max(30, w * 0.7));
  }

  drawHp(ctx, sx, y, bw) {
    const settings = this.game.settings || {};
    if (settings.showEnemyHp === false) return;
    const ratio = Math.max(0, this.hp / this.maxHp);
    if (ratio >= 1) return;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(sx - bw / 2, y, bw, 4);
    ctx.fillStyle = ratio > 0.5 ? '#f2b8b5' : '#d1453f';
    ctx.fillRect(sx - bw / 2, y, bw * ratio, 4);
  }
}
