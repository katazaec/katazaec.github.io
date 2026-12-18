export class HazardManager {
  constructor(game) {
    this.game = game;
    this.items = [];
    this.spawnTimer = 4;
  }

  reset() {
    this.items.length = 0;
    this.spawnTimer = 4;
  }

  get anyFalling() {
    return this.items.some((h) => h.kind === 'shahid' && !h.impacted);
  }

  spawnShahid() {
    const g = this.game;
    const x = g.camera.x + 120 + Math.random() * (g.viewWidth - 240);
    const y = g.groundTop + Math.random() * (g.groundBottom - g.groundTop);
    this.items.push({
      kind: 'shahid',
      x: Math.max(60, Math.min(g.worldLength - 60, x)),
      y,
      z: 420,
      vy: 260,
      impacted: false,
      t: 0,
      radius: 90,
      damage: 24 + g.worldIndex * 4
    });
    g.audio.play('boss');
  }

  spawnDocs() {
    const g = this.game;
    const x = g.camera.x + 100 + Math.random() * (g.viewWidth - 200);
    this.items.push({
      kind: 'docs',
      x: Math.max(60, Math.min(g.worldLength - 60, x)),
      y: g.groundTop + Math.random() * (g.groundBottom - g.groundTop),
      z: 360,
      vy: 300,
      impacted: false,
      t: 0,
      radius: 26,
      sway: Math.random() * Math.PI * 2
    });
  }

  update(dt) {
    const g = this.game;
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = 6 + Math.random() * 5;
      if (Math.random() < 0.45) this.spawnShahid();
      else this.spawnDocs();
    }

    for (const h of this.items) {
      if (h.impacted) { h.t += dt; continue; }
      h.t += dt;
      h.z -= h.vy * dt;
      if (h.z <= 0) {
        h.z = 0;
        h.impacted = true;
        h.t = 0;
        this.onImpact(h);
      }
    }
    this.items = this.items.filter((h) => h.t < (h.impacted ? 0.6 : 999));
  }

  onImpact(h) {
    const g = this.game;
    if (h.kind === 'shahid') {
      g.audio.play('hit_heavy');
      g.shake(12, 0.35);
      g.damageEnemiesInArea(h.x, h.y, h.radius, h.damage * 2, { knockback: 200, breakShield: true, faceAll: true, environmental: true });
      const dist = Math.hypot(g.player.x - h.x, g.player.y - h.y);
      if (dist < h.radius) g.player.takeDamage(h.damage);
      g.spawnExplosion(h.x, h.y, h.radius);
    } else {
      const dist = Math.hypot(g.player.x - h.x, g.player.y - h.y);
      if (dist < h.radius + 20) {
        g.player.takeDamage(6);
      }
    }
  }

  tryIntercept(x, y, radius) {
    const g = this.game;
    let hit = false;
    for (const h of this.items) {
      if (h.impacted) continue;
      if (h.kind !== 'docs') continue;
      if (Math.hypot(h.x - x, h.y - y) < radius + h.radius) {
        h.impacted = true;
        h.t = 0;
        hit = true;
        g.audio.play('intercept');
        const reward = 15 + g.worldIndex * 5;
        g.addCoins(reward, h.x, h.y);
        g.player.gainXp(6);
        g.ui.toast('Докс перехвачен! +' + reward + ' монет');
        g.spawnRing(h.x, h.y, 50, '#80cbc4');
      }
    }
    if (hit) this.items = this.items.filter((h) => !(h.kind === 'docs' && h.t < 0.0001 && h.impacted));
    return hit;
  }

  draw(ctx, camera) {
    const g = this.game;
    for (const h of this.items) {
      const sx = h.x - camera.x;
      if (h.kind === 'shahid') {
        const scale = g.scaleForY(h.y);
        ctx.save();
        ctx.globalAlpha = h.impacted ? 0 : 0.35 + Math.sin(h.t * 8) * 0.15;
        ctx.strokeStyle = '#f2b8b5';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(sx, h.y, h.radius * 0.6 * scale, h.radius * 0.24 * scale, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(sx - 8, h.y);
        ctx.lineTo(sx, h.y - 8);
        ctx.lineTo(sx + 8, h.y);
        ctx.stroke();
        ctx.restore();

        if (!h.impacted) {
          const zy = h.y - h.z * 0.5;
          ctx.save();
          ctx.translate(sx, zy);
          ctx.rotate(h.t * 6);
          ctx.fillStyle = '#5d4037';
          ctx.beginPath();
          ctx.moveTo(0, -16);
          ctx.lineTo(9, 12);
          ctx.lineTo(-9, 12);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#ff7043';
          ctx.beginPath();
          ctx.arc(0, 14, 8, 0, Math.PI);
          ctx.fill();
          ctx.restore();
        }
      } else {
        if (h.impacted) continue;
        const zy = h.y - h.z * 0.5;
        ctx.save();
        ctx.translate(sx + Math.sin(h.t * 3 + h.sway) * 8, zy);
        ctx.rotate(Math.sin(h.t * 4) * 0.3);
        ctx.fillStyle = '#f5f5f5';
        ctx.fillRect(-10, -13, 20, 26);
        ctx.strokeStyle = '#607d8b';
        ctx.lineWidth = 1.5;
        for (let i = -6; i <= 6; i += 6) {
          ctx.beginPath();
          ctx.moveTo(-6, i);
          ctx.lineTo(7, i);
          ctx.stroke();
        }
        ctx.restore();
        const scale = g.scaleForY(h.y);
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.strokeStyle = '#80cbc4';
        ctx.beginPath();
        ctx.ellipse(sx, h.y, 26 * scale, 9 * scale, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  clear() {
    this.items.length = 0;
  }
}
