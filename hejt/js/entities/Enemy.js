const ENEMY_BASE = {
  normal: { hp: 40, dmg: 8, speed: 72, scale: 1.0, color: '#b0bec5', xp: 12, coins: 8 },
  fast: { hp: 26, dmg: 6, speed: 132, scale: 0.85, color: '#80cbc4', xp: 10, coins: 7 },
  tank: { hp: 130, dmg: 14, speed: 54, scale: 1.3, color: '#f9a825', xp: 26, coins: 20, shield: true },
  thrower: { hp: 48, dmg: 9, speed: 58, scale: 1.0, color: '#ce93d8', xp: 16, coins: 12, ranged: true, attackRange: 280 }
};

export class Enemy {
  constructor(game, type, x, y, opts = {}) {
    this.game = game;
    this.type = type;
    const base = ENEMY_BASE[type] || ENEMY_BASE.normal;
    this.isBoss = !!opts.boss;
    this.isTank = type === 'tank' || (this.isBoss && opts.boss && opts.boss.shield);
    this.isRanged = base.ranged || (this.isBoss && opts.boss && opts.boss.ranged);
    this.shield = base.shield || (this.isBoss && opts.boss && opts.boss.shield) || false;
    this.color = this.isBoss && opts.boss ? opts.boss.color : base.color;

    const hpMult = opts.hpMult || 1;
    const dmgMult = opts.dmgMult || 1;

    if (this.isBoss && opts.boss) {
      this.maxHp = Math.round(opts.boss.hp * (1 + (opts.worldIndex || 0) * 0.1));
      this.damage = Math.round(opts.boss.damage * (1 + (opts.worldIndex || 0) * 0.15));
      this.speed = opts.boss.speed;
      this.scale = 1.75;
      this.xp = 200 + (opts.worldIndex || 0) * 120;
      this.coins = 150 + (opts.worldIndex || 0) * 90;
      this.summon = !!opts.boss.summon;
      this.summonTimer = 5;
      this.attackRange = opts.boss.ranged ? 340 : 90;
    } else {
      this.maxHp = Math.round(base.hp * hpMult);
      this.damage = Math.round(base.dmg * dmgMult);
      this.speed = base.speed;
      this.scale = base.scale;
      this.xp = base.xp;
      this.coins = base.coins;
      this.attackRange = base.attackRange || 70;
    }

    this.hp = this.maxHp;
    this.x = x;
    this.y = y;
    this.facing = -1;
    this.attackCooldown = 0.6 + Math.random() * 0.8;
    this.stunTimer = 0;
    this.hitFlash = 0;
    this.kbX = 0;
    this.kbY = 0;
    this.bleedTimer = 0;
    this.bleedDps = 0;
    this.dead = false;
    this.animTime = Math.random() * 10;
    this.walkPhase = 0;
    this.throwWindup = 0;
  }

  applyKnockback(power, dirX, dirY) {
    const len = Math.hypot(dirX, dirY) || 1;
    this.kbX += (dirX / len) * power;
    this.kbY += (dirY / len) * power * 0.4;
  }

  takeDamage(dmg, opts = {}) {
    if (this.dead) return;
    let real = dmg;
    if (this.shield && !opts.breakShield) real *= 0.45;
    if (opts.breakShield) this.shield = false;
    this.hp -= real;
    this.hitFlash = 0.2;
    if (opts.stun) this.stunTimer = Math.max(this.stunTimer, opts.stun);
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
    const dist = Math.hypot(dx, dy);
    this.facing = dx > 0 ? 1 : -1;

    if (this.isRanged) {
      const desired = this.attackRange * 0.7;
      if (dist > desired) {
        const spd = this.speed;
        this.x += (dx / dist) * spd * dt;
        this.y += (dy / dist) * spd * 0.6 * dt;
        this.walkPhase += dt * 6;
      } else if (dist < desired * 0.5) {
        this.x -= (dx / dist) * this.speed * 0.6 * dt;
        this.y -= (dy / dist) * this.speed * 0.4 * dt;
      }
      if (this.attackCooldown <= 0 && dist < this.attackRange) {
        this.attackCooldown = this.isBoss ? 1.4 : 2.4;
        this.throwProjectile();
      }
    } else {
      if (dist > this.attackRange * 0.7) {
        this.x += (dx / dist) * this.speed * dt;
        this.y += (dy / dist) * this.speed * 0.6 * dt;
        this.walkPhase += dt * 8;
      } else if (this.attackCooldown <= 0) {
        this.attackCooldown = this.isBoss ? 1.0 : 1.3;
        this.meleeAttack();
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
    if (dist < this.attackRange + 24) {
      player.takeDamage(this.damage);
    }
  }

  throwProjectile() {
    const player = this.game.player;
    const ang = Math.atan2(player.y - this.y, player.x - this.x);
    this.game.spawnEnemyProjectile({
      x: this.x + this.facing * 30,
      y: this.y - 40 * this.scale,
      vx: Math.cos(ang) * 300,
      vy: Math.sin(ang) * 220,
      damage: this.damage,
      size: this.isBoss ? 14 : 9,
      color: this.isBoss ? this.color : '#ff8a80'
    });
  }

  draw(ctx, camera) {
    if (this.dead) return;
    const sx = this.x - camera.x;
    const scale = this.game.scaleForY(this.y) * this.scale;
    const sprite = this.game.assets.get('тупой хейтар');
    const h = 82 * scale;
    const w = h * (sprite.width / sprite.height || 0.8);

    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(sx, this.y + 4, w * 0.32, 9 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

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
    if (this.hitFlash > 0) ctx.filter = 'brightness(2) saturate(0.2)';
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
      ctx.strokeStyle = '#f9a825';
      ctx.lineWidth = 3 * scale;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(sx, this.y - h * 0.45, h * 0.55, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (!this.isBoss) this.drawHp(ctx, sx, this.y - h - 8, Math.max(30, w * 0.7));
  }

  drawHp(ctx, sx, y, bw) {
    const ratio = Math.max(0, this.hp / this.maxHp);
    if (ratio >= 1) return;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(sx - bw / 2, y, bw, 4);
    ctx.fillStyle = ratio > 0.5 ? '#f2b8b5' : '#d1453f';
    ctx.fillRect(sx - bw / 2, y, bw * ratio, 4);
  }
}
