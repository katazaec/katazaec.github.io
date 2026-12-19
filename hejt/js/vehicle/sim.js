/* Vehicle mode: launch simulation (physics + haters + canvas) */
import { PartsDB, mulberry32, hashStr } from './data.js?v=20261218h';
import { partOps, drawOps, uiIcon } from './icons.js?v=20261218h';

export const CELL = 44;

export function haterCount(world, level) {
  return Math.min(14, 4 + level * 2 + Math.floor((world.difficulty || 1) / 2));
}

export function analyzeVehicle(vehicle) {
  const parts = [];
  let totalW = 0, sx = 0, sy = 0;
  for (const it of (vehicle && vehicle.parts) || []) {
    const def = PartsDB.get(it.id);
    if (!def) continue;
    parts.push({ it, def });
    const w = Math.max(1, def.weight);
    totalW += w;
    sx += w * (it.x + 0.5);
    sy += w * (it.y + 0.5);
  }
  if (!parts.length) return null;
  const comCX = sx / totalW, comCY = sy / totalW;
  let hpMax = 0, power = 0, propT = 0, rocketT = 0, lift = 0, wingLift = 0, grip = 0, bounce = 0;
  let eCap = 90, eUse = 0, wheels = 0, engines = 0, maxY = 0, minX = 1e9, maxX = -1e9;
  for (const q of parts) {
    const d = q.def;
    hpMax += d.hp;
    power += d.power;
    if (d.kind === 'engine') engines++;
    if (d.kind === 'wheel') wheels++;
    grip += d.grip;
    bounce += d.bounce;
    eCap += d.energyStore * 120;
    if (d.cat === 'rocket') { rocketT += d.thrust; eUse += d.energyUse; }
    else if (d.kind === 'thruster') { propT += d.thrust; eUse += d.energyUse * 0.45; }
    if (d.cat === 'wings') wingLift += d.lift;
    else if (d.kind === 'aero') lift += d.lift;
    q.dx = (q.it.x + 0.5 - comCX) * CELL;
    q.dy = (q.it.y + 0.5 - comCY) * CELL;
    maxY = Math.max(maxY, q.dy + CELL * 0.4);
    minX = Math.min(minX, q.dx - CELL * 0.45);
    maxX = Math.max(maxX, q.dx + CELL * 0.45);
  }
  return {
    parts, comCX, comCY,
    mass: Math.round(totalW + 10),
    hpMax: Math.round(hpMax + 40),
    power, propT, rocketT, lift, wingLift, grip, bounce,
    energyCap: Math.round(eCap), eUse,
    wheels, engines,
    bottomOff: maxY, halfW: Math.max(-minX, maxX),
    hasDrive: wheels > 0 && power > 0,
    canMove: (wheels > 0 && power > 0) || propT > 0 || rocketT > 0 || lift > 0.2
  };
}

export function startLaunch(opts) {
  const { vehicle, world, level } = opts;
  const vs = analyzeVehicle(vehicle);
  if (!vs) { if (opts.onClose) opts.onClose('garage', null); return null; }

  const theme = world.theme;
  const mods = world.mods || theme.mods;
  const STEP = 8;
  const L = world.length;
  const rng = mulberry32((world.seed + level * 131) >>> 0);
  const sampleCount = Math.ceil((L + 900) / STEP);
  const heights = new Float32Array(sampleCount);
  const gaps = new Uint8Array(sampleCount);

  const baseH = 470;
  const amp1 = 26 + mods.rough * 34;
  const amp2 = 10 + mods.rough * 18;
  const f1 = 0.0042 + rng() * 0.0022;
  const f2 = 0.011 + rng() * 0.007;
  const p1 = rng() * 6.283;
  const p2 = rng() * 6.283;
  const flat = 640;

  for (let i = 0; i < sampleCount; i++) {
    const x = i * STEP;
    let h = baseH;
    if (x > flat) {
      const t = Math.min(1, (x - flat) / 420);
      h = baseH + (-Math.sin(x * f1 + p1) - 0.6) * amp1 * t
        + (-Math.sin(x * f2 + p2) - 0.5) * amp2 * t
        - (rng() - 0.5) * 6 * t;
    }
    heights[i] = Math.max(180, h);
  }
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 2; i < sampleCount - 2; i++) {
      heights[i] = (heights[i - 2] + heights[i - 1] * 2 + heights[i] * 3 + heights[i + 1] * 2 + heights[i + 2]) / 9;
    }
  }

  // gaps (pits)
  const gapP = Math.min(0.85, mods.gaps);
  for (let x = 1100; x < L - 420;) {
    if (rng() < gapP) {
      const w = 100 + rng() * 80 + mods.gaps * 70;
      const a = Math.min(sampleCount - 1, Math.floor(x / STEP));
      const b = Math.min(sampleCount - 1, Math.ceil((x + w) / STEP));
      for (let i = a; i <= b; i++) gaps[i] = 1;
      x += w + 300 + rng() * 420;
    } else {
      x += 90;
    }
  }

  function groundAt(x) {
    if (x < 0) return heights[0];
    const i = Math.round(x / STEP);
    if (i >= sampleCount) return heights[sampleCount - 1];
    if (gaps[i]) return null;
    return heights[i];
  }
  function rawHeight(x) {
    const i = Math.max(0, Math.min(sampleCount - 1, Math.round(x / STEP)));
    return heights[i];
  }
  function safeSpot(x, margin) {
    return x >= margin && x <= L - margin && groundAt(x) != null && groundAt(x - margin * 0.5) != null && groundAt(x + margin * 0.5) != null && groundAt(x - margin) != null && groundAt(x + margin) != null;
  }

  // spikes
  const spikes = [];
  const spikeCount = 2 + level * 2 + Math.floor(world.difficulty * 0.6);
  for (let k = 0; k < spikeCount; k++) {
    const sx0 = 1000 + (k + 0.5) * ((L - 1300) / (spikeCount + 0.5)) + (rng() - 0.5) * 160;
    let placed = false;
    for (const off of [0, -130, 130, -260, 260, -390, 390]) {
      const sx = sx0 + off;
      if (safeSpot(sx, 150)) { spikes.push(sx); placed = true; break; }
    }
  }

  // haters ("хейтеры") on the track
  const hTotal = haterCount(world, level);
  const hHp = 46 + level * 18 + world.difficulty * 6;
  const hSeeds = [];
  {
    const from = 700, to = L - 340;
    const span = Math.max(400, to - from);
    for (let k = 0; k < hTotal; k++) {
      let hx = from + span * ((k + 0.5) / hTotal) + (rng() - 0.5) * span / (hTotal * 2.2);
      hx = Math.max(from, Math.min(to, hx));
      let tries = 0;
      while (!safeSpot(hx, 140) && tries < 80) { hx += 40; tries++; }
      if (!safeSpot(hx, 140)) { hx = from + span * (k + 0.5) / hTotal; }
      for (const sp of spikes) {
        if (Math.abs(hx - sp) < 90) {
          const cand = sp + (hx >= sp ? 110 : -110);
          if (safeSpot(cand, 140)) hx = cand;
        }
      }
      if (hSeeds.length) {
        const minX = hSeeds[hSeeds.length - 1].baseX + 150;
        if (hx < minX) hx = minX;
        let sep = 0;
        while (!safeSpot(hx, 140) && hx < to && sep < 80) { hx += 40; sep++; }
      }
      hx = Math.max(from, Math.min(to, hx));
      hSeeds.push({ baseX: hx, phase: rng() * 6.28 });
    }
  }
  function makeHaters() {
    return hSeeds.map((s) => ({
      baseX: s.baseX, x: s.baseX, y: rawHeight(s.baseX), hp: hHp, maxHp: hHp,
      alive: true, t: 0, phase: s.phase, hurt: 0, ramCd: 0, attackCd: 0, facing: -1
    }));
  }

  // DOM
  const root = document.createElement('div');
  root.id = 'vm-launch';
  root.innerHTML =
    '<canvas></canvas>' +
    '<div class="lhud">' +
      '<div class="lrow">' +
        '<button class="lexit" aria-label="Выход">' + uiIcon('close', 16) + '</button>' +
        '<div class="lchip"><span class="lic">' + uiIcon('heart', 13) + '</span><span data-hp></span></div>' +
        '<div class="lchip"><span class="lic">' + uiIcon('fuel', 13) + '</span><span data-en></span></div>' +
        '<div class="lchip"><span class="lic">' + uiIcon('hater', 13) + '</span><span data-ht></span></div>' +
        '<div class="lchip"><span class="lic">' + uiIcon('clock', 13) + '</span><span data-tm></span></div>' +
        '<div class="lbar"><i></i></div>' +
        '<div class="lchip" data-pct>0%</div>' +
      '</div>' +
    '</div>' +
    '<div class="lctrl">' +
      '<button class="lbtn" data-k="left" aria-label="Тормоз / назад">' + uiIcon('left', 30) + '</button>' +
      '<button class="lbtn boost" data-k="boost" aria-label="Ускорение">' + uiIcon('boost', 30) + '</button>' +
      '<button class="lbtn" data-k="right" aria-label="Газ">' + uiIcon('right', 30) + '</button>' +
    '</div>' +
    '<div class="lres" hidden></div>';
  document.body.appendChild(root);

  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const elHp = root.querySelector('[data-hp]');
  const elEn = root.querySelector('[data-en]');
  const elHt = root.querySelector('[data-ht]');
  const elTm = root.querySelector('[data-tm]');
  const elPct = root.querySelector('[data-pct]');
  const elBar = root.querySelector('.lbar i');
  const elHtChip = elHt ? elHt.parentNode : null;
  const resBox = root.querySelector('.lres');

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let cssW = 0, cssH = 0;
  function resize() {
    cssW = root.clientWidth || window.innerWidth;
    cssH = root.clientHeight || window.innerHeight;
    canvas.width = Math.max(1, Math.floor(cssW * dpr));
    canvas.height = Math.max(1, Math.floor(cssH * dpr));
  }
  resize();
  window.addEventListener('resize', resize);

  // input
  const input = { gas: 0, brake: 0, boost: 0 };
  const keyState = {};
  let btnBoost = false;
  function syncKeys() {
    const gas = keyState.ArrowRight || keyState.KeyD || false;
    const brk = keyState.ArrowLeft || keyState.KeyA || false;
    const bst = keyState.Space || keyState.ArrowUp || keyState.KeyW || false;
    input.gas = gas ? 1 : 0;
    input.brake = brk ? 1 : 0;
    if (bst) input.boost = 1;
    else if (!btnBoost) input.boost = 0;
  }
  function onKeyDown(e) {
    if (e.repeat) return;
    if (['ArrowRight', 'ArrowLeft', 'Space', 'ArrowUp', 'KeyD', 'KeyA', 'KeyW'].indexOf(e.code) >= 0) {
      e.preventDefault();
      keyState[e.code] = 1;
      syncKeys();
    } else if (e.code === 'Escape') {
      onExit();
    }
  }
  function onKeyUp(e) {
    if (e.code in keyState) {
      keyState[e.code] = 0;
      syncKeys();
    }
  }
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  const btnFlags = { left: 0, right: 0, boost: 0 };
  root.querySelectorAll('.lctrl .lbtn').forEach((b) => {
    const k = b.getAttribute('data-k');
    const down = (e) => {
      e.preventDefault();
      btnFlags[k] = 1;
      if (k === 'boost') { btnBoost = true; input.boost = 1; }
      else input[k === 'left' ? 'brake' : 'gas'] = 1;
      try { if (b.setPointerCapture && e.pointerId != null) b.setPointerCapture(e.pointerId); } catch (err) {}
    };
    const up = (e) => {
      if (e) e.preventDefault();
      btnFlags[k] = 0;
      if (k === 'boost') { btnBoost = false; if (!keyState.Space && !keyState.ArrowUp && !keyState.KeyW) input.boost = 0; }
      else input[k === 'left' ? 'brake' : 'gas'] = 0;
    };
    b.addEventListener('pointerdown', down);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
    b.addEventListener('lostpointercapture', up);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
  const exitBtn = root.querySelector('.lexit');
  exitBtn.addEventListener('click', onExit);

  // state
  const finishX = L;
  const g0 = 1350 * (mods.gravity || 1);
  const maxHp = vs.hpMax;
  let hp = maxHp;
  let energy = vs.energyCap;
  let x = 140;
  let y = 0;
  let vx = 0, vy = 0;
  let angle = 0;
  let wheelAng = 0;
  let time = 0;
  let onGround = false;
  let ended = false;
  let finishing = false;
  let invuln = 0;
  let flash = 0;
  let shake = 0;
  let shakeX = 0, shakeY = 0;
  let camY = 0;
  let last = 0;
  let raf = 0;
  let finishTimer = 0;
  let particles = [];
  let popups = [];
  let haters = [];
  let kills = 0;
  let killCoins = 0;
  let warnCd = 0;

  function spawnParticles(px, py, color, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      const sp = 80 + Math.random() * 320;
      particles.push({ x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, life: 0.5 + Math.random() * 0.4, max: 0.9, color });
    }
  }
  function popup(px, py, text, color) {
    popups.push({ x: px, y: py, text, color: color || '#ffd54f', life: 1.1, max: 1.1 });
  }

  function respawn() {
    x = 140; vx = 0; vy = 0;
    hp = maxHp; energy = vs.energyCap;
    const gh = groundAt(x);
    y = (gh == null ? baseH : gh) - vs.bottomOff - 16;
    angle = 0; time = 0; onGround = false; ended = false; finishing = false;
    invuln = 0.6; flash = 0; shake = 0; particles = []; popups = [];
    haters = makeHaters(); kills = 0; killCoins = 0; warnCd = 0;
  }
  respawn();

  function haterCoinValue() { return 12 + level * 5 + world.difficulty * 2; }

  function endRun(win, reason) {
    if (ended) return;
    ended = true;
    const pct = Math.max(0, Math.min(100, Math.round((Math.min(x, finishX) / finishX) * 100)));
    let reward = killCoins;
    if (win) {
      const base = Math.round(world.reward * (0.85 + level * 0.35) * (1 + world.difficulty * 0.04));
      const timeBonus = Math.max(0, Math.round((75 - time) * 2));
      reward += base + timeBonus;
    }
    const result = {
      win, reason, time, distance: Math.round(Math.min(x, finishX)), pct, reward,
      kills, totalHaters: haters.length, killCoins,
      hp: Math.max(0, Math.round(hp)), hpMax: maxHp, level, worldIndex: world.i
    };
    if (opts.onFinish) opts.onFinish(result);
    showResult(result);
  }

  function showResult(res) {
    const titles = { finish: 'ПОБЕДА!', crash: 'РАЗБИЛСЯ', fall: 'УПАЛ В ЯМУ', timeout: 'ВРЕМЯ ВЫШЛО', exit: 'ВЫХОД' };
    const title = titles[res.reason] || 'ФИНИШ';
    resBox.innerHTML =
      '<div class="lcard">' +
        '<h2>' + title + '</h2>' +
        '<p>Хейтеры: <b>' + res.kills + ' / ' + res.totalHaters + '</b> · Пройдено: ' + res.pct + '% · Время: ' + res.time.toFixed(1) + 'с</p>' +
        (res.reward > 0 ? '<p style="color:#ffd54f;font-weight:800">Награда: +' + res.reward + ' монет' + (res.killCoins > 0 ? ' (хейтеры: ' + res.killCoins + ')' : '') + '</p>' : '') +
        (!res.win ? '<p>Попытка потрачена. Почини тачку в гараже!</p>' : '') +
        '<div class="btns">' +
          '<button class="gv-btn" data-act="garage">В гараж</button>' +
          '<button class="gv-btn primary" data-act="retry">Ещё раз</button>' +
        '</div>' +
      '</div>';
    resBox.hidden = false;
    resBox.querySelector('[data-act="garage"]').addEventListener('click', () => closeLaunch('garage', res));
    resBox.querySelector('[data-act="retry"]').addEventListener('click', () => closeLaunch('retry', res));
  }

  function cleanup() {
    cancelAnimationFrame(raf);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('resize', resize);
    root.remove();
  }

  function closeLaunch(action, res) {
    cleanup();
    if (opts.onClose) opts.onClose(action, res || null);
  }

  let exitArmed = false;
  function onExit() {
    if (finishing) return;
    if (ended) { closeLaunch('garage'); return; }
    if (time < 1.2) {
      cleanup();
      if (opts.onAbort) opts.onAbort();
      return;
    }
    if (!exitArmed) {
      exitArmed = true;
      exitBtn.innerHTML = 'Точно?';
      setTimeout(() => {
        exitArmed = false;
        exitBtn.innerHTML = uiIcon('close', 16);
      }, 2200);
      return;
    }
    endRun(false, 'exit');
  }

  function updateHaters(dt) {
    const ramRange = vs.halfW + 22;
    for (const h of haters) {
      if (!h.alive) continue;
      h.t += dt;
      h.hurt = Math.max(0, h.hurt - dt);
      h.ramCd = Math.max(0, h.ramCd - dt);
      h.attackCd = Math.max(0, h.attackCd - dt);
      const ghh = groundAt(h.x);
      if (ghh == null) { h.x = h.baseX; h.y = rawHeight(h.baseX); }
      else h.y = ghh;

      const dxv = x - h.x;
      h.facing = dxv >= 0 ? 1 : -1;
      const near = Math.abs(dxv) < 280;
      const dir = near ? Math.sign(dxv) : (Math.sign(h.baseX - h.x) || 1);
      const spd = near ? 40 : 18;
      if (!(h.ramCd > 0)) {
        const nx = h.x + dir * spd * dt;
        if (Math.abs(nx - h.baseX) < 90 && groundAt(nx) != null && groundAt(nx + dir * 8) != null) h.x = nx;
      }

      const bottom = y + vs.bottomOff;
      const vOverlap = bottom > h.y - 50 && (y - vs.bottomOff * 0.4) < h.y + 4;
      if (!vOverlap) continue;

      if (Math.abs(x - h.x) < ramRange && h.ramCd <= 0) {
        const sp = Math.abs(vx);
        const boosting = input.boost && vs.rocketT > 0 && energy > 0;
        if (sp >= 110 || boosting) {
          const dmg = 22 + sp * 0.16 + (boosting ? 35 : 0);
          h.hp -= dmg;
          h.hurt = 0.3;
          h.ramCd = 0.42;
          vx *= 0.8;
          spawnParticles(h.x, h.y - 28, '#c77dff', 8);
          if (h.hp <= 0) {
            h.alive = false;
            kills++;
            const val = haterCoinValue();
            killCoins += val;
            spawnParticles(h.x, h.y - 34, '#ffd54f', 16);
            popup(h.x, h.y - 62, '+' + val, '#ffd54f');
            shake = Math.max(shake, 0.35);
            try { if (opts.onKill) opts.onKill(kills); } catch (e) {}
          } else {
            hp -= 4;
            flash = Math.max(flash, 0.2);
            const back = Math.sign(h.x - x || 1) * 60;
            if (groundAt(h.x + back) != null && Math.abs(h.x + back - h.baseX) < 320) h.x += back;
            popup(h.x, h.y - 58, String(Math.round(dmg)), '#fff');
          }
        } else {
          hp -= 4 + level * 2;
          flash = Math.max(flash, 0.5);
          shake = Math.max(shake, 0.4);
          const side = Math.sign(dxv || -1);
          const stopX = h.x + side * (ramRange + 30);
          if (side < 0) x = Math.min(x, stopX); else x = Math.max(x, stopX);
          vx = 0;
          invuln = Math.max(invuln, 0.55);
          h.ramCd = 0.65;
          h.attackCd = Math.max(h.attackCd, 0.8);
          spawnParticles(x, bottom, '#ff5252', 6);
          popup(x, y - 20, 'Бей сильнее!', '#ff8a80');
        }
      } else if (Math.abs(x - h.x) < ramRange + 14 && h.attackCd <= 0 && Math.abs(vx) < 70) {
        hp -= 5 + level * 2;
        flash = Math.max(flash, 0.45);
        invuln = Math.max(invuln, 0.4);
        h.attackCd = 1.6;
        vx *= 0.92;
        spawnParticles(x, y + 6, '#ff5252', 4);
      }
    }
  }

  function drawHater(h, t) {
    if (!h.alive) return;
    ctx.save();
    ctx.translate(h.x, h.y);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 26, 7, 0, 0, 6.2832);
    ctx.fill();

    const bob = Math.sin(h.t * 7 + h.phase) * 3;
    const wob = Math.sin(h.t * 9 + h.phase) * 0.06;
    ctx.translate(0, bob);
    ctx.rotate(wob);
    ctx.scale(h.facing, 1);

    // legs
    ctx.strokeStyle = '#2b1638';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    const step = Math.sin(h.t * 9 + h.phase) * 6;
    ctx.beginPath(); ctx.moveTo(-9, -18); ctx.lineTo(-11 + step, -2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(9, -18); ctx.lineTo(11 - step, -2); ctx.stroke();

    // arms
    ctx.strokeStyle = '#6f3592';
    ctx.lineWidth = 5;
    const swing = Math.sin(h.t * 8 + h.phase + 1) * 7;
    ctx.beginPath(); ctx.moveTo(-20, -38); ctx.lineTo(-33, -28 + swing); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, -38); ctx.lineTo(33, -28 - swing); ctx.stroke();
    ctx.fillStyle = '#c77dff';
    ctx.beginPath(); ctx.arc(-34, -27 + swing, 5, 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.arc(34, -27 - swing, 5, 0, 6.2832); ctx.fill();

    // horns
    ctx.fillStyle = '#ff6b9d';
    ctx.beginPath(); ctx.moveTo(-15, -60); ctx.lineTo(-22, -80); ctx.lineTo(-6, -66); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(15, -60); ctx.lineTo(22, -80); ctx.lineTo(6, -66); ctx.closePath(); ctx.fill();

    // body blob
    const grad = ctx.createRadialGradient(-8, -50, 4, 0, -40, 34);
    grad.addColorStop(0, '#b06ad6');
    grad.addColorStop(0.55, '#8e44ad');
    grad.addColorStop(1, '#55257a');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, -40, 25, 24, 0, 0, 6.2832);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // angry eyes
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath(); ctx.ellipse(-9, -44, 7.5, 8.5, -0.1, 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.ellipse(9, -44, 7.5, 8.5, 0.1, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#1c1024';
    ctx.beginPath(); ctx.arc(-7, -42, 3.4, 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.arc(7, -42, 3.4, 0, 6.2832); ctx.fill();
    // brows
    ctx.strokeStyle = '#2b1638';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-17, -54); ctx.lineTo(-3, -48); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(17, -54); ctx.lineTo(3, -48); ctx.stroke();

    // jagged mouth
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-12, -31);
    ctx.lineTo(-7, -26); ctx.lineTo(-3, -31); ctx.lineTo(1, -26); ctx.lineTo(5, -31); ctx.lineTo(9, -26); ctx.lineTo(12, -31);
    ctx.lineTo(8, -34); ctx.lineTo(-8, -34);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (h.hurt > 0) {
      ctx.globalAlpha = Math.min(0.7, h.hurt * 2.4);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.ellipse(0, -40, 26, 25, 0, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();

    // hp bar
    if (h.hp < h.maxHp) {
      const bw = 44;
      const bx = h.x - bw / 2, by = h.y - 88 + bob;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(bx - 1, by - 1, bw + 2, 7);
      ctx.fillStyle = '#ef5350';
      ctx.fillRect(bx, by, bw * Math.max(0, h.hp / h.maxHp), 5);
    }
  }

  function step(dt) {
    time += dt;
    invuln = Math.max(0, invuln - dt);
    flash = Math.max(0, flash - dt * 3.5);
    shake = Math.max(0, shake - dt * 4);
    warnCd = Math.max(0, warnCd - dt);

    const throttle = input.gas - input.brake;
    const gh = groundAt(x);
    const goingDown = vy >= -5;
    onGround = false;
    if (gh != null && y + vs.bottomOff >= gh - 1 && goingDown) {
      const impact = vy;
      y = gh - vs.bottomOff;
      onGround = true;
      const slope = ((groundAt(x + 14) == null ? gh : groundAt(x + 14)) - (groundAt(x - 14) == null ? gh : groundAt(x - 14))) / 28;
      angle += (Math.atan(slope) - angle) * Math.min(1, dt * 14);
      const dmgFactor = 1 / (1 + vs.bounce * 0.55);
      if (impact > 470) {
        const dmg = (impact - 470) * 0.15 * dmgFactor;
        if (dmg > 1) {
          hp -= dmg;
          flash = Math.max(flash, 0.5);
          shake = Math.max(shake, Math.min(1, dmg / 60));
          spawnParticles(x, y + vs.bottomOff, theme.accent, 6);
        }
      }
      if (impact > 320 && vs.bounce > 0.15) {
        vy = -impact * Math.min(0.45, vs.bounce * 0.22);
        onGround = false;
      } else {
        vy = 0;
      }
      const grip = vs.grip * (vs.hasDrive ? 1 : 0.3);
      const traction = Math.min(1, 0.35 + grip * 0.25);
      if (vs.hasDrive) {
        vx += throttle * vs.power * 300 / vs.mass * 9 * dt * 10 * (onGround ? traction : 0.25);
      }
      vx += slope * g0 * 0.42 * dt * (onGround ? traction : 0);
      const resist = onGround ? (throttle === 0 ? 1.5 / (1 + grip * 0.35) : 0.25) : 0.12;
      vx *= Math.exp(-resist * dt);
    } else {
      angle += (Math.atan2(vy, Math.abs(vx) + 260) * 0.45 - angle) * Math.min(1, dt * 3.5);
      vx *= Math.exp(-0.22 * dt);
      vy *= Math.exp(-0.1 * dt);
    }

    if (vs.propT > 0 && throttle !== 0 && energy > 0) {
      const p = Math.min(vs.propT, 0.45 + vs.propT * 0.75);
      vx += throttle * p * 1900 / vs.mass * dt;
      energy = Math.max(0, energy - vs.eUse * 5 * dt);
    }
    if (input.boost && vs.rocketT > 0 && energy > 0 && throttle >= 0) {
      vx += vs.rocketT * 2600 / vs.mass * dt;
      vy -= vs.rocketT * 320 / vs.mass * dt * 0.35;
      energy = Math.max(0, energy - 30 * dt);
      spawnParticles(x - 30, y + 8, '#ff8a65', 1);
    } else if (input.boost && vs.rocketT > 0 && energy <= 0) {
      flash = Math.max(flash, 0.12);
    }

    const liftRatio = vs.lift / (vs.lift + vs.mass * 0.035 + 1e-6);
    const speedFactor = Math.min(1, Math.abs(vx) / 420);
    const wingRatio = vs.wingLift / (vs.wingLift + vs.mass * 0.02 + 1e-6);
    let gEff = g0 * (1 - 0.9 * liftRatio);
    gEff *= (1 - 0.72 * wingRatio * speedFactor);
    if (onGround) gEff = 0;
    vy += gEff * dt;
    if (!onGround && vs.wingLift > 0 && speedFactor > 0.1) {
      vx += Math.sign(vx) * vs.wingLift * 120 / vs.mass * dt;
    }
    if (mods.wind) vx += mods.wind * 42 * dt * (onGround ? 0.2 : 1);

    vx = Math.max(-850, Math.min(850, vx));
    vy = Math.max(-1100, Math.min(1300, vy));

    const prevX = x;
    x += vx * dt;
    y += vy * dt;
    wheelAng += vx * dt / (CELL * 0.42);

    if (x < 40) { x = 40; vx = Math.max(0, vx); }

    // spikes
    if (invuln <= 0) {
      for (const sxp of spikes) {
        if (Math.abs(x - sxp) < 30 && Math.abs(prevX - sxp) >= 4) {
          const sgh = rawHeight(sxp);
          if (y + vs.bottomOff > sgh - 34) {
            const dmg = 15 + level * 4;
            hp -= dmg;
            invuln = 0.9;
            flash = Math.max(flash, 0.7);
            shake = Math.max(shake, 0.7);
            vx = (vx >= 0 ? 1 : -1) * Math.max(Math.abs(vx) * 0.5, 150);
            vy = -300;
            onGround = false;
            spawnParticles(sxp, sgh - 12, '#ff5252', 10);
            break;
          }
        }
      }
    }

    updateHaters(dt);

    for (const p of particles) {
      p.life -= dt;
      p.vy += 500 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    particles = particles.filter((p) => p.life > 0);
    for (const p of popups) {
      p.life -= dt;
      p.y -= 34 * dt;
    }
    popups = popups.filter((p) => p.life > 0);

    // finish
    if (kills >= haters.length && x >= finishX && !finishing) {
      finishing = true;
      finishTimer = 0;
      spawnParticles(x, y, '#ffd54f', 18);
    }
    if (finishing) {
      finishTimer += dt;
      if (finishTimer > 0.55) endRun(true, 'finish');
      return;
    }
    if (x > finishX - 80 && kills < haters.length && warnCd <= 0) {
      warnCd = 2.2;
      popup(x, y - 30, 'Хейтеры живы: ' + (haters.length - kills) + '! Вернись!', '#ff8a80');
    }

    if (hp <= 0) { hp = 0; endRun(false, 'crash'); return; }
    if (y > 1300) { endRun(false, 'fall'); return; }
    if (time > 90) { endRun(false, 'timeout'); return; }
  }

  function drawVehicle() {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    for (const q of vs.parts) {
      const d = q.def;
      const rot = ((q.it.rot || 0) % 4) * Math.PI / 2 + (d.kind === 'wheel' ? wheelAng : 0);
      drawOps(ctx, partOps(d), q.dx, q.dy, CELL * 0.94, rot);
    }
    ctx.restore();
  }

  function draw(dt) {
    const scale = cssH / 720;
    const viewW = cssW / scale;
    const camX = x - viewW * 0.3;
    const targetCamY = Math.max(-260, Math.min(280, (y - 450) * 0.32));
    camY += (targetCamY - camY) * Math.min(1, dt * 3);
    if (shake > 0) {
      shakeX = (Math.random() - 0.5) * 16 * shake;
      shakeY = (Math.random() - 0.5) * 16 * shake;
    } else { shakeX = 0; shakeY = 0; }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, theme.sky[0]);
    sky.addColorStop(1, theme.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, (-camX + shakeX) * dpr * scale, (-camY + shakeY) * dpr * scale);

    if (theme.id === 'space' || theme.id === 'neon' || theme.id === 'storm' || theme.id === 'alien' || theme.id === 'underground') {
      const srng = mulberry32(hashStr(theme.id + world.seed));
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      for (let i = 0; i < 70; i++) {
        const px = camX + srng() * viewW * 1.2;
        const py = camY - 80 + srng() * 520;
        const r = srng() * 1.8 + 0.5;
        ctx.globalAlpha = 0.3 + srng() * 0.7;
        ctx.fillRect(px, py, r, r);
      }
      ctx.globalAlpha = 1;
    }
    for (let layer = 0; layer < 2; layer++) {
      const par = layer === 0 ? 0.25 : 0.5;
      const off = (camX * (1 - par));
      const baseY = 400 + layer * 70;
      ctx.fillStyle = layer === 0 ? 'rgba(0,0,0,0.22)' : 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.moveTo(camX - 60, camY + 900);
      for (let px = camX - 60; px <= camX + viewW + 60; px += 40) {
        const wx = px + off;
        const hy = baseY + Math.sin(wx * 0.0032 + layer * 2.1) * 48 + Math.sin(wx * 0.0071 + layer) * 20;
        ctx.lineTo(px, hy);
      }
      ctx.lineTo(camX + viewW + 60, camY + 900);
      ctx.closePath();
      ctx.fill();
    }

    const i0 = Math.max(0, Math.floor((camX - 24) / STEP));
    const i1 = Math.min(sampleCount - 1, Math.ceil((camX + viewW + 24) / STEP));
    const bottomY = camY + 760;
    let segStart = -1;
    const drawSeg = (a, b) => {
      if (b < a) return;
      ctx.beginPath();
      ctx.moveTo(a * STEP, bottomY);
      for (let i = a; i <= b; i++) ctx.lineTo(i * STEP, heights[i]);
      ctx.lineTo(b * STEP, bottomY);
      ctx.closePath();
      const grd = ctx.createLinearGradient(0, 300, 0, 760);
      grd.addColorStop(0, theme.groundTop);
      grd.addColorStop(0.18, theme.ground);
      grd.addColorStop(1, 'rgba(0,0,0,0.85)');
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let i = a; i <= b; i++) {
        if (i === a) ctx.moveTo(i * STEP, heights[i]);
        else ctx.lineTo(i * STEP, heights[i]);
      }
      ctx.stroke();
    };
    for (let i = i0; i <= i1; i++) {
      if (!gaps[i]) {
        if (segStart < 0) segStart = i;
      } else if (segStart >= 0) {
        drawSeg(segStart, i - 1);
        segStart = -1;
      }
    }
    if (segStart >= 0) drawSeg(segStart, i1);

    for (const sxp of spikes) {
      if (sxp < camX - 40 || sxp > camX + viewW + 40) continue;
      const sy0 = rawHeight(sxp);
      ctx.fillStyle = '#eceff1';
      ctx.strokeStyle = '#b0bec5';
      ctx.lineWidth = 1.5;
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath();
        ctx.moveTo(sxp + k * 16 - 8, sy0 + 2);
        ctx.lineTo(sxp + k * 16, sy0 - 28);
        ctx.lineTo(sxp + k * 16 + 8, sy0 + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // finish flag
    {
      const fx = finishX;
      const fh = rawHeight(fx);
      const cleared = kills >= haters.length;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(fx, fh + 4);
      ctx.lineTo(fx, fh - 124);
      ctx.stroke();
      ctx.fillStyle = cleared ? theme.accent : '#7a6f8f';
      ctx.beginPath();
      ctx.moveTo(fx, fh - 124);
      ctx.lineTo(fx + 64, fh - 106);
      ctx.lineTo(fx, fh - 88);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      for (let r = 0; r < 3; r++) ctx.fillRect(fx - 22, fh - 4 - r * 8, 22, 4);
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      for (let r = 0; r < 3; r++) ctx.fillRect(fx - 11, fh - 8 - r * 8, 11, 4);
    }

    for (const h of haters) {
      if (h.alive && h.x > camX - 80 && h.x < camX + viewW + 80) drawHater(h, time);
    }

    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
    }
    ctx.globalAlpha = 1;

    drawVehicle();

    for (const p of popups) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.font = '800 17px Roboto, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(0,0,0,0.7)';
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color || '#ffd54f';
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;

    if (flash > 0) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = 'rgba(255,60,60,' + Math.min(0.35, flash * 0.35) + ')';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }

  function frame(ts) {
    const dt = Math.min(0.033, last ? (ts - last) / 1000 : 0.016);
    last = ts;
    if (!ended) step(dt);
    else if (shake > 0) shake = Math.max(0, shake - dt * 4);
    draw(dt);
    if (elHp) elHp.textContent = Math.max(0, Math.round(hp)) + '/' + maxHp;
    if (elEn) elEn.textContent = Math.round(energy) + '/' + vs.energyCap;
    if (elHt) {
      elHt.textContent = kills + '/' + haters.length;
      if (elHtChip) elHtChip.style.color = (kills >= haters.length) ? '#a5d6a7' : (x > finishX - 120 ? '#ff8a80' : '');
    }
    if (elTm) {
      elTm.textContent = time.toFixed(1);
      elTm.style.color = time > 75 ? '#ff8a80' : '';
    }
    const pct = Math.max(0, Math.min(100, Math.round((Math.min(x, finishX) / finishX) * 100)));
    if (elPct) elPct.textContent = pct + '%';
    if (elBar) elBar.style.width = pct + '%';
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    destroy() {
      cleanup();
    }
  };
}
