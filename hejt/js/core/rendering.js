import { WORLDS } from '../config/worlds.js?v=20261218n';

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function drawMenuBg(ctx, game, t) {
  const st = game.settings || {};
  if (st.animatedBg === false) t = 0;
  const w = game.viewWidth;
  const h = game.viewHeight;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#171122');
  g.addColorStop(1, '#0b0a10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const blob = (cx, cy, r, color, alpha) => {
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    rg.addColorStop(0, color);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = rg;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.globalAlpha = 1;
  };
  blob(w * 0.28 + Math.sin(t * 0.3) * 50, h * 0.34 + Math.cos(t * 0.4) * 34, Math.max(240, w * 0.42), '#d0bcff', 0.22);
  blob(w * 0.76 + Math.cos(t * 0.24) * 56, h * 0.62 + Math.sin(t * 0.31) * 34, Math.max(220, w * 0.36), '#89b4fa', 0.15);

  const moteCount = Math.round(18 * (st.particles !== undefined ? Math.min(1, st.particles + 0.35) : 1));
  for (let i = 0; i < moteCount; i++) {
    const drift = t * (14 + hash(i + 2) * 26);
    const px = ((hash(i) * (w + 120) + drift) % (w + 120)) - 60;
    const py = hash(i + 5) * h * 0.85 + Math.sin(t * 0.6 + i) * 22;
    ctx.globalAlpha = 0.08 + hash(i + 3) * 0.16;
    ctx.fillStyle = i % 3 === 0 ? '#f2b8b5' : (i % 3 === 1 ? '#d0bcff' : '#f9a825');
    ctx.beginPath();
    ctx.arc(px, py, 2 + hash(i + 7) * 5, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawWorldBg(ctx, game, t) {
  const st = game.settings || {};
  const parallax = st.parallax !== undefined ? st.parallax : 2;
  const useGlow = st.glow !== false;
  if (st.animatedBg === false) t = 0;
  const w = game.viewWidth;
  const h = game.viewHeight;
  const world = WORLDS[game.worldIndex] || WORLDS[0];
  const pal = world.palette;
  const gt = game.groundTop;
  const gb = game.groundBottom;
  const cam = game.camera.x;

  const sky = ctx.createLinearGradient(0, 0, 0, gt);
  sky.addColorStop(0, pal.sky1);
  sky.addColorStop(1, pal.sky2);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, gt);

  const glow = ctx.createRadialGradient(w * 0.5, gt * 0.4, 0, w * 0.5, gt * 0.4, w * 0.5);
  glow.addColorStop(0, world.accent);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = useGlow ? 0.10 : 0.05;
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, gt);
  ctx.globalAlpha = 1;

  const layer = (parallax, color, baseW, tall, seed) => {
    const shift = (cam * parallax) % baseW;
    ctx.fillStyle = color;
    for (let i = -1; i < Math.ceil(w / baseW) + 2; i++) {
      const bx = i * baseW - shift;
      const bh = 50 + hash(i + seed) * tall;
      ctx.fillRect(bx, gt - bh, baseW - 6, bh);
    }
  };
  if (parallax >= 1) layer(0.12, pal.bgA, 150, 150, world.id * 11);
  if (parallax >= 2) layer(0.28, pal.bgB, 110, 100, world.id * 17 + 4);

  const ground = ctx.createLinearGradient(0, gt, 0, gb);
  ground.addColorStop(0, pal.bgB);
  ground.addColorStop(1, '#07070b');
  ctx.fillStyle = ground;
  ctx.fillRect(0, gt, w, gb - gt);

  ctx.fillStyle = world.accent;
  ctx.globalAlpha = 0.5;
  ctx.fillRect(0, gt, w, 2);
  ctx.globalAlpha = 1;

  const lineShift = cam % 120;
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let i = -1; i < Math.ceil(w / 120) + 2; i++) {
    const x = i * 120 - lineShift;
    ctx.beginPath();
    ctx.moveTo(x, gt);
    ctx.lineTo(x + (x - w / 2) * 0.35, gb);
    ctx.stroke();
  }

  if (st.animatedBg !== false) {
    for (let i = 0; i < 14; i++) {
      const px = ((hash(i + 21) * (w + 80) + t * (8 + hash(i + 31) * 16)) % (w + 80)) - 40;
      const py = gt * 0.2 + hash(i + 41) * gt * 0.7 + Math.sin(t * 0.8 + i) * 10;
      ctx.globalAlpha = useGlow ? 0.16 : 0.07;
      ctx.fillStyle = world.accent;
      ctx.beginPath();
      ctx.arc(px, py, 1.5 + hash(i + 51) * 2.5, 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, gb, w, h - gb);
}

export function drawCoin(ctx, c, camera, t, game) {
  const glow = !game || !game.settings || game.settings.glow !== false;
  const sx = c.x - camera.x;
  const y = c.y + Math.sin(t * 6 + c.x * 0.02) * 2;
  ctx.save();
  ctx.shadowBlur = glow ? 12 : 0;
  ctx.shadowColor = '#ffd45e';
  ctx.fillStyle = '#ffd45e';
  ctx.beginPath();
  ctx.arc(sx, y, 8, 0, 7);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#a9781a';
  ctx.beginPath();
  ctx.arc(sx, y, 5, 0, 7);
  ctx.fill();
  ctx.fillStyle = '#ffe9a1';
  ctx.beginPath();
  ctx.arc(sx - 2, y - 2, 2, 0, 7);
  ctx.fill();
  ctx.restore();
}

export function drawProjectile(ctx, p, camera, color, game) {
  const glow = !game || !game.settings || game.settings.glow !== false;
  const sx = p.x - camera.x;
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(sx - p.vx * 0.02, p.y - p.vy * 0.02, p.size * 0.8, 0, 7);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = glow ? 14 : 0;
  ctx.shadowColor = color;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(sx, p.y, p.size, 0, 7);
  ctx.fill();
  ctx.restore();
}

export function drawEffects(ctx, game) {
  const cam = game.camera.x;
  for (const r of game.rings) {
    const a = Math.max(0, r.life / 0.4);
    ctx.save();
    ctx.globalAlpha = a * 0.8;
    ctx.strokeStyle = r.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(r.x - cam, r.y - 30, r.r, 0, 7);
    ctx.stroke();
    ctx.restore();
  }
  for (const p of game.particles) {
    const a = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x - cam, p.y, p.size * (0.5 + a * 0.7), 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = 'center';
  const showText = !game.settings || game.settings.damageNumbers !== false;
  for (const d of showText ? game.damageTexts : []) {
    const a = Math.max(0, d.life / 0.8);
    ctx.globalAlpha = a;
    ctx.font = '700 ' + (d.value > 60 ? 24 : 18) + 'px system-ui, sans-serif';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    ctx.strokeText(d.value, d.x - cam, d.y);
    ctx.fillStyle = d.value > 60 ? '#ffe082' : '#ffffff';
    ctx.fillText(d.value, d.x - cam, d.y);
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';
}

export function drawVignette(ctx, game) {
  const strength = game.settings ? game.settings.vignette : 0.5;
  if (!(strength > 0)) return;
  const w = game.viewWidth;
  const h = game.viewHeight;
  const r = Math.max(w, h) * 0.75;
  const g = ctx.createRadialGradient(w / 2, h / 2, r * 0.45, w / 2, h / 2, r);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,' + (0.2 + strength * 0.7).toFixed(3) + ')');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
