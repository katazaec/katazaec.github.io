export class Player {
  constructor(game, save) {
    this.game = game;
    this.save = save;
    this.x = 300;
    this.y = game.groundBottom - 40;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.level = save.player.level || 1;
    this.xp = save.player.xp || 0;
    this.xpToNext = this.xpForLevel(this.level);
    this.attackTimer = 0;
    this.dodgeTimer = 0;
    this.dodgeCooldown = 0;
    this.invulnTimer = 0;
    this.rageTimer = 0;
    this.shieldTimer = 0;
    this.turboTimer = 0;
    this.poisonTimer = 0;
    this.poisonDps = 0;
    this.poisonTick = 0;
    this.swing = null;
    this.hitFlash = 0;
    this.animTime = 0;
    this.walkPhase = 0;
    this.recomputeStats(save);
    this.hp = this.maxHp;
  }

  xpForLevel(level) {
    return Math.round(80 * Math.pow(1.32, level - 1));
  }

  recomputeStats(save) {
    const up = save.upgrades || {};
    this.maxHp = 100 + this.level * 15 + (up.armor || 0) * 20;
    this.baseSpeed = 235 * (1 + (up.sneakers || 0) * 0.08);
    this.magnetRadius = 70 + (up.magnet || 0) * 22;
    this.coinMult = 1 + (up.charisma || 0) * 0.06;
    this.dmgMultUpgrade = 1;
    if (this.hp > this.maxHp) this.hp = this.maxHp;
  }

  get damageMult() {
    let m = 1;
    if (this.rageTimer > 0) m *= 2;
    return m;
  }

  isInvulnerable() {
    return this.invulnTimer > 0 || this.shieldTimer > 0 || this.dodgeInvuln;
  }

  gainXp(amount) {
    this.xp += amount;
    let leveled = false;
    while (this.xp >= this.xpToNext) {
      this.xp -= this.xpToNext;
      this.level += 1;
      this.xpToNext = this.xpForLevel(this.level);
      this.maxHp += 15;
      this.hp = Math.min(this.maxHp, this.hp + 40);
      leveled = true;
    }
    if (leveled) {
      this.game.audio.play('levelup');
      this.game.ui.toast(`Квасоля достиг ${this.level} уровня!`);
    }
    this.save.player.level = this.level;
    this.save.player.xp = this.xp;
    this.game.save.saveDebounced();
    return leveled;
  }

  applyPoison(dps, duration) {
    if (dps <= 0 || duration <= 0) return;
    this.poisonDps = Math.max(this.poisonDps, dps);
    this.poisonTimer = Math.max(this.poisonTimer, duration);
    if (this.poisonTick <= 0) this.poisonTick = 0.5;
  }

  takeDamage(dmg) {
    if (this.isInvulnerable()) return false;
    this.hp -= dmg;
    this.invulnTimer = 0.6;
    this.hitFlash = 0.3;
    this.game.audio.play('hurt');
    this.game.shake(6, 0.2);
    if (this.game.settings && this.game.settings.vibrate) {
      try { if (navigator.vibrate) navigator.vibrate(25); } catch (e) {}
    }
    if (this.hp <= 0) {
      this.hp = 0;
      this.game.onPlayerDeath();
    }
    return true;
  }

  update(dt, input) {
    this.animTime += dt;
    this.attackTimer = Math.max(0, this.attackTimer - dt);
    this.dodgeCooldown = Math.max(0, this.dodgeCooldown - dt);
    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    this.rageTimer = Math.max(0, this.rageTimer - dt);
    this.shieldTimer = Math.max(0, this.shieldTimer - dt);
    this.turboTimer = Math.max(0, this.turboTimer - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    if (this.poisonTimer > 0) {
      this.poisonTimer -= dt;
      this.poisonTick -= dt;
      if (this.poisonTick <= 0) {
        this.poisonTick = 0.5;
        const tick = Math.max(1, Math.round(this.poisonDps * 0.5));
        this.hp -= tick;
        this.hitFlash = Math.max(this.hitFlash, 0.12);
        this.game.spawnDamageText(this.x, this.y - 72, tick);
        if (this.hp <= 0 && !this.game.finished) { this.hp = 0; this.game.onPlayerDeath(); }
      }
    } else {
      this.poisonDps = 0;
    }
    if (this.swing) {
      this.swing.t += dt;
      if (this.swing.t >= this.swing.dur) this.swing = null;
    }

    const move = input.getMove();
    const speed = this.baseSpeed * (this.turboTimer > 0 ? 2 : 1);

    this.dodgeInvuln = false;
    if (this.dodgeTimer > 0) {
      this.dodgeTimer -= dt;
      this.x += this.facing * 720 * dt;
      this.dodgeInvuln = true;
    } else {
      this.vx = move.x * speed;
      this.vy = move.y * speed * 0.7;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      if (Math.abs(move.x) > 0.1) this.facing = move.x > 0 ? 1 : -1;
      if (Math.hypot(move.x, move.y) > 0.1) this.walkPhase += dt * 10;
    }

    this.x = Math.max(20, Math.min(this.game.worldLength - 20, this.x));
    this.y = Math.max(this.game.groundTop, Math.min(this.game.groundBottom, this.y));

    if (input.consumeDodge() && this.dodgeCooldown <= 0) {
      this.dodgeTimer = 0.18;
      this.dodgeCooldown = 0.9;
      this.game.audio.play('dash');
      this.game.tryIntercept(this.x, this.y, 120);
    }

    if (input.consumeAttack() && this.attackTimer <= 0) {
      this.performAttack();
    }
  }

  performAttack() {
    const weapon = this.game.equippedWeapon;
    this.attackTimer = 1 / weapon.attackSpeed;
    const dmg = weapon.damage * this.damageMult;

    if (weapon.type === 'melee') {
      this.swing = {
        t: 0,
        dur: Math.min(0.22, 1 / weapon.attackSpeed),
        dir: this.facing,
        width: weapon.swing ? weapon.swing.width : 40,
        color: weapon.color,
        arc: weapon.swing ? weapon.swing.arc : 1.1
      };
      this.game.audio.play('hit');
      const cx = this.x + this.facing * weapon.range * 0.55;
      this.game.damageEnemiesInArea(cx, this.y, weapon.range * 0.75 + 10, dmg, {
        facing: this.facing,
        knockback: 120,
        stun: weapon.stun || 0,
        bleed: weapon.bleed || 0
      });
    } else {
      this.game.audio.play('shoot');
      const p = weapon.projectile || { speed: 700, size: 6, color: '#fff' };
      const shots = p.spread || 1;
      const muzzleY = this.y - 30;
      let target = null;
      let bestD = 1e9;
      const autoAim = !this.game.settings || this.game.settings.autoAim !== false;
      if (autoAim) {
        for (const e of this.game.enemies) {
          if (!e || e.dead) continue;
          const ex = e.x;
          const ey = e.y - 34 * (e.scale || 1);
          const d = Math.hypot(ex - this.x, ey - muzzleY);
          if (d <= 1100 && d < bestD) { bestD = d; target = { x: ex, y: ey }; }
        }
        if (target) this.facing = target.x >= this.x ? 1 : -1;
      }
      const muzzle = this.x + this.facing * 22;
      const baseAng = target ? Math.atan2(target.y - muzzleY, target.x - muzzle) : (this.facing > 0 ? 0 : Math.PI);
      const fan = shots > 1 ? (target ? 0.11 : 0) : 0;
      for (let i = 0; i < shots; i++) {
        const off = i - (shots - 1) / 2;
        const ang = baseAng + off * fan;
        const fallbackVy = shots > 1 && !target ? off * 40 : 0;
        this.game.spawnProjectile({
          x: muzzle,
          y: muzzleY,
          vx: Math.cos(ang) * p.speed,
          damage: dmg,
          size: p.size,
          color: p.color,
          pierce: p.pierce || 0,
          explode: p.explode || 0,
          life: p.life || 2.2,
          vy: Math.sin(ang) * p.speed + fallbackVy
        });
      }
    }
  }

  draw(ctx, camera) {
    const sx = this.x - camera.x;
    const scale = this.game.scaleForY(this.y);
    const sprite = this.game.assets.get('квасоля');
    const h = 96 * scale;
    const w = h * (sprite.width / sprite.height || 0.8);

    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(sx, this.y + 4, w * 0.32, 10 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (this.swing) {
      const sw = this.swing;
      const prog = sw.t / sw.dur;
      const ang = (-0.9 + prog * 1.8) * sw.dir;
      ctx.save();
      ctx.translate(sx, this.y - 46 * scale);
      ctx.rotate(ang);
      ctx.globalAlpha = 0.85 * (1 - prog);
      const grad = ctx.createLinearGradient(0, 0, sw.width * scale * sw.dir, 0);
      grad.addColorStop(0, sw.color);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 10 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, sw.width * scale, -0.5, 0.5);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(sx, this.y);
    ctx.scale(this.facing, 1);
    const bob = Math.sin(this.walkPhase) * 3 * scale;
    const showFlash = !this.game.settings || this.game.settings.hitFlash !== false;
    if (showFlash && this.hitFlash > 0 && Math.floor(this.hitFlash * 20) % 2 === 0) {
      ctx.filter = 'brightness(2.2) saturate(0.3)';
    }
    if (this.shieldTimer > 0) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = '#89b4fa';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -h * 0.5, h * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.drawImage(sprite, -w / 2, -h + bob, w, h);
    ctx.restore();

    if (this.rageTimer > 0) {
      ctx.save();
      ctx.globalAlpha = 0.25 + Math.sin(this.animTime * 14) * 0.1;
      ctx.fillStyle = '#ff5252';
      ctx.beginPath();
      ctx.ellipse(sx, this.y - h * 0.45, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
