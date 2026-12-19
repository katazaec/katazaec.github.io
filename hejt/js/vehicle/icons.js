/* Vehicle mode: vector graphics (parts drawn in code) + UI icons */

function clampByte(v) { return Math.max(0, Math.min(255, Math.round(v))); }

export function shade(hex, k) {
  let h = String(hex || '#888888').replace('#', '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const mix = (c) => (k >= 1 ? c + (255 - c) * Math.min(1, k - 1) : c * k);
  return '#' + [mix(r), mix(g), mix(b)].map((c) => clampByte(c).toString(16).padStart(2, '0')).join('');
}

const OL = 'rgba(0,0,0,0.5)';

function gearPts(cx, cy, rOut, rIn, teeth) {
  const pts = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? rOut : rIn;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

function starPts(cx, cy, r, n) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const rr2 = i % 2 === 0 ? r : r * 0.8;
    pts.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2]);
  }
  return pts;
}

const SHAPES = {
  wood(P, c, d, l) {
    P.rr(12, 26, 76, 48, 7, c, OL, 2.5);
    P.l(20, 40, 80, 40, d, 2.5);
    P.l(20, 53, 66, 53, d, 2);
    P.l(20, 64, 74, 64, d, 2);
    P.c(22, 34, 3, d);
    P.c(78, 66, 3, d);
    P.rr(12, 26, 76, 10, 5, 'rgba(255,255,255,0.18)');
  },
  metal(P, c, d, l) {
    P.rr(14, 18, 72, 64, 5, c, OL, 2.5);
    P.rr(14, 62, 72, 20, 5, d);
    P.l(20, 28, 80, 28, l, 2.5);
    P.l(24, 24, 74, 72, 'rgba(255,255,255,0.16)', 5);
    P.c(22, 24, 3.5, l, OL, 1.5); P.c(78, 24, 3.5, l, OL, 1.5);
    P.c(22, 74, 3.5, l, OL, 1.5); P.c(78, 74, 3.5, l, OL, 1.5);
  },
  reinforced(P, c, d, l) {
    P.p([[50, 8], [86, 20], [86, 54], [50, 92], [14, 54], [14, 20]], c, OL, 3);
    P.p([[50, 20], [74, 28], [74, 50], [50, 76], [26, 50], [26, 28]], 'rgba(255,255,255,0.14)', l, 2);
    P.l(50, 20, 50, 76, 'rgba(255,255,255,0.35)', 2);
    P.l(26, 44, 74, 44, 'rgba(255,255,255,0.35)', 2);
    P.c(22, 27, 3, l, OL, 1.5); P.c(78, 27, 3, l, OL, 1.5);
    P.c(50, 84, 3, l, OL, 1.5);
  },
  carbon(P, c, d, l) {
    P.rr(14, 20, 72, 60, 8, d, OL, 2.5);
    for (let i = 0; i < 4; i++) {
      P.l(22 + i * 16, 26, 22 + i * 16 + 22, 74, 'rgba(255,255,255,0.14)', 5);
      P.l(22 + i * 16 + 8, 26, 22 + i * 16 - 14, 74, c, 3);
    }
    P.rr(14, 20, 72, 60, 8, 'none', l, 3);
    P.c(20, 26, 2.5, l); P.c(80, 26, 2.5, l); P.c(20, 74, 2.5, l); P.c(80, 74, 2.5, l);
  },
  stone(P, c, d, l) {
    P.p([[18, 58], [24, 28], [46, 16], [72, 22], [86, 44], [80, 72], [52, 86], [26, 76]], c, OL, 2.5);
    P.p([[24, 28], [46, 16], [58, 34], [36, 44]], l, null);
    P.p([[58, 34], [72, 22], [86, 44], [70, 52]], 'rgba(255,255,255,0.14)', null);
    P.l(36, 44, 52, 62, OL, 2.5);
    P.l(52, 62, 70, 52, OL, 2.5);
    P.l(52, 62, 52, 86, OL, 2);
  },
  ice(P, c, d, l) {
    P.p([[50, 6], [78, 32], [68, 86], [32, 86], [22, 32]], 'rgba(190,240,255,0.85)', OL, 2.5);
    P.p([[50, 6], [58, 44], [42, 56], [22, 32]], 'rgba(255,255,255,0.55)', null);
    P.p([[78, 32], [58, 44], [68, 86], [64, 50]], 'rgba(120,200,255,0.45)', null);
    P.l(50, 6, 50, 86, 'rgba(255,255,255,0.6)', 2);
    P.l(22, 32, 78, 32, 'rgba(255,255,255,0.5)', 2);
    P.l(42, 56, 32, 86, 'rgba(255,255,255,0.45)', 2);
    P.l(58, 44, 68, 86, 'rgba(30,120,200,0.4)', 2);
  },
  wheels(P, c, d, l) {
    P.c(50, 50, 40, '#18171e', OL, 2.5);
    P.c(50, 50, 34, 'none', c, 7);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      P.l(50 + Math.cos(a) * 34, 50 + Math.sin(a) * 34, 50 + Math.cos(a) * 40, 50 + Math.sin(a) * 40, d, 4);
    }
    P.c(50, 50, 16, c, OL, 2.5);
    P.c(50, 50, 7, '#d8d8de', OL, 2);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      P.l(50, 50, 50 + Math.cos(a) * 15, 50 + Math.sin(a) * 15, OL, 3);
    }
  },
  tracks(P, c, d, l) {
    P.rr(8, 26, 84, 52, 24, '#18171e', OL, 2.5);
    P.rr(8, 26, 84, 52, 24, 'none', c, 5);
    P.c(26, 56, 8, c, OL, 2); P.c(42, 58, 7, c, OL, 2); P.c(58, 58, 7, c, OL, 2); P.c(74, 56, 8, c, OL, 2);
    P.rr(30, 24, 40, 12, 5, d, OL, 2);
    for (let i = 0; i < 6; i++) P.l(16 + i * 13, 24, 16 + i * 13, 30, 'rgba(255,255,255,0.25)', 3);
  },
  engine(P, c, d, l) {
    P.rr(14, 30, 56, 44, 7, c, OL, 2.5);
    P.rr(22, 14, 28, 20, 4, l, OL, 2.5);
    P.rr(62, 22, 12, 18, 3, d, OL, 2);
    for (let i = 0; i < 3; i++) P.l(18, 42 + i * 9, 62, 42 + i * 9, d, 3);
    P.c(76, 62, 16, d, OL, 2.5);
    P.p(gearPts(76, 62, 17, 12, 7), d, OL, 2);
    P.c(76, 62, 6, '#e8e8f0', OL, 2);
    P.c(20, 36, 2.5, l);
  },
  motor(P, c, d, l) {
    P.rr(8, 40, 20, 20, 4, d, OL, 2.5);
    P.rr(22, 24, 48, 52, 12, c, OL, 2.5);
    for (let i = 0; i < 3; i++) P.rr(30, 31 + i * 13, 30, 6, 3, d);
    P.c(72, 50, 19, l, OL, 2.5);
    P.c(72, 50, 13, 'none', d, 3);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      P.l(72 + Math.cos(a) * 4, 50 + Math.sin(a) * 4, 72 + Math.cos(a) * 12, 50 + Math.sin(a) * 12, d, 3.5);
    }
    P.c(72, 50, 3.5, '#fff6c9');
  },
  piston(P, c, d, l) {
    P.rr(22, 10, 44, 12, 4, d, OL, 2.5);
    P.rr(26, 14, 36, 34, 5, c, OL, 2.5);
    P.rr(30, 19, 28, 11, 3, l, OL, 2);
    P.rr(26, 40, 36, 8, 3, d, OL, 2);
    P.l(44, 48, 52, 82, '#c9c9d2', OL, 7);
    P.l(44, 48, 52, 82, l, 3);
    P.c(56, 82, 11, d, OL, 2.5);
    P.c(56, 82, 4, l);
  },
  gear(P, c, d, l) {
    P.p(gearPts(50, 50, 40, 31, 9), c, OL, 2.5);
    P.c(50, 50, 21, 'none', d, 4);
    P.c(50, 50, 13, '#18171e', OL, 2.5);
    P.c(50, 50, 13, 'none', l, 2);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      P.c(50 + Math.cos(a) * 35.5, 50 + Math.sin(a) * 35.5, 2.2, d);
    }
  },
  rocket(P, c, d, l) {
    P.p([[50, 4], [68, 32], [32, 32]], l, OL, 2.5);
    P.rr(32, 30, 36, 42, 8, c, OL, 2.5);
    P.p([[32, 58], [14, 86], [32, 78]], d, OL, 2.5);
    P.p([[68, 58], [86, 86], [68, 78]], d, OL, 2.5);
    P.c(50, 46, 10, '#bfe9ff', OL, 2.5);
    P.c(50, 46, 5, '#4fc3f7');
    P.p([[40, 72], [50, 96], [60, 72]], '#ffb74d', OL, 2);
    P.p([[45, 72], [50, 86], [55, 72]], '#fff176', null);
  },
  propeller(P, c, d, l) {
    P.e(50, 22, 12, 22, 0, l, OL, 2.5);
    P.e(50, 78, 12, 22, 0, l, OL, 2.5);
    P.e(24, 50, 17, 9, 0, d, OL, 2.5);
    P.e(76, 50, 17, 9, 0, d, OL, 2.5);
    P.c(50, 50, 11, c, OL, 2.5);
    P.c(50, 50, 4, l, OL, 1.5);
  },
  wings(P, c, d, l) {
    P.p([[6, 50], [30, 30], [58, 34], [88, 20], [94, 46], [66, 62], [36, 66], [16, 62]], c, OL, 2.5);
    P.p([[30, 30], [58, 34], [88, 20], [80, 36], [52, 44], [30, 42]], 'rgba(255,255,255,0.25)', null);
    P.l(24, 46, 60, 50, d, 2.5);
    P.l(34, 56, 66, 56, d, 2.5);
    P.l(46, 38, 78, 40, d, 2);
  },
  balloon(P, c, d, l) {
    P.l(50, 60, 50, 86, d, 2.5);
    P.e(50, 36, 27, 31, 0, c, OL, 2.5);
    P.e(41, 26, 8, 13, -0.3, 'rgba(255,255,255,0.45)', null);
    P.p([[46, 66], [54, 66], [50, 73]], d, OL, 2);
    P.c(86, 46, 4, 'rgba(255,255,255,0.4)');
  },
  rotator(P, c, d, l) {
    P.c(50, 50, 30, 'none', c, 8);
    P.p([[62, 10], [76, 24], [58, 26]], c, OL, 2);
    P.p([[38, 90], [24, 76], [42, 74]], c, OL, 2);
    P.p(starPts(50, 50, 20, 4), d, OL, 2);
    P.c(50, 50, 6, l, OL, 2);
  },
  spring(P, c, d, l) {
    P.rr(24, 8, 52, 9, 4, d, OL, 2);
    P.rr(24, 83, 52, 9, 4, d, OL, 2);
    const zz = [[30, 20], [70, 31], [30, 42], [70, 53], [30, 64], [70, 75]];
    for (let i = 0; i < zz.length - 1; i++) P.l(zz[i][0], zz[i][1], zz[i + 1][0], zz[i + 1][1], d, 10);
    for (let i = 0; i < zz.length - 1; i++) P.l(zz[i][0], zz[i][1], zz[i + 1][0], zz[i + 1][1], c, 5);
  },
  suspension(P, c, d, l) {
    P.l(50, 14, 50, 88, '#c9c9d2', OL, 8);
    P.l(50, 14, 50, 88, l, 3);
    const zz = [[34, 26], [66, 34], [34, 42], [66, 50], [34, 58]];
    for (let i = 0; i < zz.length - 1; i++) P.l(zz[i][0], zz[i][1], zz[i + 1][0], zz[i + 1][1], d, 9);
    for (let i = 0; i < zz.length - 1; i++) P.l(zz[i][0], zz[i][1], zz[i + 1][0], zz[i + 1][1], c, 4.5);
    P.rr(44, 66, 44, 11, 5, d, OL, 2);
    P.c(50, 90, 8, c, OL, 2.5);
    P.c(50, 90, 3, '#d8d8de');
    P.c(50, 12, 8, c, OL, 2.5);
    P.c(50, 12, 3, '#d8d8de');
  },
  fuel(P, c, d, l) {
    P.rr(36, 10, 24, 14, 4, d, OL, 2.5);
    P.rr(66, 16, 12, 10, 2, d, OL, 2);
    P.rr(20, 24, 58, 62, 7, c, OL, 2.5);
    P.l(28, 36, 70, 36, d, 2.5);
    P.p([[49, 42], [36, 62], [36, 70], [40, 76], [49, 78], [58, 76], [62, 70], [62, 62]], '#ffd54f', OL, 2);
    P.p([[45, 56], [42, 66], [44, 72], [49, 74]], 'rgba(255,255,255,0.6)', null);
    P.rr(20, 24, 58, 12, 6, 'rgba(255,255,255,0.18)');
  },
  battery(P, c, d, l) {
    P.rr(26, 24, 14, 9, 2, d, OL, 2);
    P.rr(78, 42, 10, 17, 3, d, OL, 2);
    P.rr(14, 30, 68, 44, 9, c, OL, 2.5);
    for (let i = 0; i < 3; i++) P.rr(24 + i * 15, 40, 10, 24, 3, i === 2 ? 'rgba(255,255,255,0.25)' : l);
    P.l(70, 40, 70, 64, 'rgba(0,0,0,0.25)', 2);
  },
  control(P, c, d, l) {
    P.rr(14, 18, 72, 50, 9, c, OL, 2.5);
    P.rr(22, 26, 32, 24, 5, '#9fe0ff', OL, 2);
    P.l(28, 30, 42, 44, 'rgba(255,255,255,0.65)', 3);
    P.l(38, 26, 38, 50, d, 2);
    P.c(68, 58, 12, d, OL, 2.5);
    P.c(68, 58, 12, 'none', l, 3);
    P.c(68, 58, 3.5, l);
    P.l(68, 58, 76, 52, l, 3);
    P.l(68, 58, 60, 62, l, 3);
    P.rr(24, 70, 12, 12, 3, '#18171e', OL, 2);
    P.rr(64, 70, 12, 12, 3, '#18171e', OL, 2);
    P.c(30, 76, 3, l); P.c(70, 76, 3, l);
    P.c(76, 28, 3, l);
  },
  experimental(P, c, d, l) {
    P.rr(40, 10, 20, 8, 3, d, OL, 2);
    P.rr(42, 16, 16, 18, 3, l, OL, 2.5);
    P.p([[42, 34], [28, 74], [33, 88], [67, 88], [72, 74], [58, 34]], 'rgba(220,235,255,0.35)', OL, 2.5);
    P.p([[36, 62], [64, 62], [72, 74], [67, 86], [33, 86], [28, 74]], c, OL, 2);
    P.c(42, 74, 4, l); P.c(55, 79, 3, l); P.c(59, 68, 3, 'rgba(255,255,255,0.8)');
    P.l(46, 38, 38, 58, 'rgba(255,255,255,0.6)', 2.5);
  },
  catparts(P, c, d, l) {
    P.p([[20, 40], [26, 8], [46, 26]], c, OL, 2.5);
    P.p([[80, 40], [74, 8], [54, 26]], c, OL, 2.5);
    P.p([[24, 34], [28, 16], [40, 27]], '#ff8a9a', null);
    P.p([[76, 34], [72, 16], [60, 27]], '#ff8a9a', null);
    P.c(50, 56, 32, c, OL, 2.5);
    P.e(37, 52, 9, 11, 0, '#fffbe7', OL, 2);
    P.e(63, 52, 9, 11, 0, '#fffbe7', OL, 2);
    P.c(37, 54, 4.5, '#20301f'); P.c(63, 54, 4.5, '#20301f');
    P.c(38.5, 52, 1.8, '#fff'); P.c(64.5, 52, 1.8, '#fff');
    P.p([[50, 62], [45, 68], [55, 68]], '#ff8a9a', OL, 1.5);
    P.l(50, 68, 50, 72, OL, 2);
    P.l(50, 72, 43, 76, OL, 2); P.l(50, 72, 57, 76, OL, 2);
    P.l(26, 64, 8, 60, OL, 2.2); P.l(26, 70, 8, 74, OL, 2.2);
    P.l(74, 64, 92, 60, OL, 2.2); P.l(74, 70, 92, 74, OL, 2.2);
    P.p(gearPts(78, 78, 12, 9, 6), d, OL, 2);
    P.c(78, 78, 4, '#e8e8f0', OL, 1.5);
  }
};

const opsCache = new Map();
export function partOps(def) {
  const key = def.cat + '|' + def.color;
  let ops = opsCache.get(key);
  if (!ops) {
    ops = [];
    const c = def.color || '#9aa0a6';
    const P = {
      rr: (x, y, w, h, r, fill, stroke, sw) => ops.push(['rr', x, y, w, h, r, fill, stroke, sw]),
      c: (cx, cy, r, fill, stroke, sw) => ops.push(['c', cx, cy, r, fill, stroke, sw]),
      e: (cx, cy, rx, ry, rot, fill, stroke, sw) => ops.push(['e', cx, cy, rx, ry, rot, fill, stroke, sw]),
      p: (pts, fill, stroke, sw) => ops.push(['p', pts, fill, stroke, sw]),
      l: (x1, y1, x2, y2, stroke, sw) => ops.push(['l', x1, y1, x2, y2, stroke, sw])
    };
    (SHAPES[def.cat] || SHAPES.metal)(P, c, shade(c, 0.62), shade(c, 1.35), OL);
    opsCache.set(key, ops);
  }
  return ops;
}

const svgCache = new Map();
export function partSVG(def, size) {
  const key = def.cat + '|' + def.color + '|' + size;
  let s = svgCache.get(key);
  if (s) return s;
  const ops = partOps(def);
  const body = ops.map((o) => {
    const t = o[0];
    let attr = '';
    if (t === 'rr') {
      attr = 'x="' + o[1] + '" y="' + o[2] + '" width="' + o[3] + '" height="' + o[4] + '" rx="' + o[5] + '" fill="' + (o[6] || 'none') + '"';
      if (o[7]) attr += ' stroke="' + o[7] + '" stroke-width="' + o[8] + '"';
      return '<rect ' + attr + '/>';
    }
    if (t === 'c') {
      attr = 'cx="' + o[1] + '" cy="' + o[2] + '" r="' + o[3] + '" fill="' + (o[4] || 'none') + '"';
      if (o[5]) attr += ' stroke="' + o[5] + '" stroke-width="' + o[6] + '"';
      return '<circle ' + attr + '/>';
    }
    if (t === 'e') {
      attr = 'cx="' + o[1] + '" cy="' + o[2] + '" rx="' + o[3] + '" ry="' + o[4] + '" fill="' + (o[6] || 'none') + '"';
      if (o[5]) attr += ' transform="rotate(' + (o[5] * 180 / Math.PI).toFixed(1) + ' ' + o[1] + ' ' + o[2] + ')"';
      if (o[7]) attr += ' stroke="' + o[7] + '" stroke-width="' + o[8] + '"';
      return '<ellipse ' + attr + '/>';
    }
    if (t === 'p') {
      attr = 'points="' + o[1].map((q) => q[0] + ',' + q[1]).join(' ') + '" fill="' + (o[2] || 'none') + '"';
      if (o[3]) attr += ' stroke="' + o[3] + '" stroke-width="' + (o[4] || 2) + '" stroke-linejoin="round"';
      return '<polygon ' + attr + '/>';
    }
    if (t === 'l') {
      return '<line x1="' + o[1] + '" y1="' + o[2] + '" x2="' + o[3] + '" y2="' + o[4] + '" stroke="' + (o[5] || '#000') + '" stroke-width="' + (o[6] || 2) + '" stroke-linecap="round"/>';
    }
    return '';
  }).join('');
  s = '<svg class="pico" viewBox="0 0 100 100" width="' + size + '" height="' + size + '" aria-hidden="true">' + body + '</svg>';
  svgCache.set(key, s);
  return s;
}

export function drawOps(ctx, ops, cx, cy, size, rot) {
  ctx.save();
  ctx.translate(cx, cy);
  if (rot) ctx.rotate(rot);
  const s = size / 100;
  ctx.scale(s, s);
  ctx.translate(-50, -50);
  for (const o of ops) {
    const t = o[0];
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (t === 'rr') {
      const x = o[1], y = o[2], w = o[3], h = o[4], r = Math.min(o[5], w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      if (o[6] && o[6] !== 'none') { ctx.fillStyle = o[6]; ctx.fill(); }
      if (o[7]) { ctx.strokeStyle = o[7]; ctx.lineWidth = o[8] || 2; ctx.stroke(); }
    } else if (t === 'c') {
      ctx.beginPath();
      ctx.arc(o[1], o[2], o[3], 0, 6.2832);
      if (o[4] && o[4] !== 'none') { ctx.fillStyle = o[4]; ctx.fill(); }
      if (o[5]) { ctx.strokeStyle = o[5]; ctx.lineWidth = o[6] || 2; ctx.stroke(); }
    } else if (t === 'e') {
      ctx.beginPath();
      ctx.ellipse(o[1], o[2], o[3], o[4], o[5] || 0, 0, 6.2832);
      if (o[6] && o[6] !== 'none') { ctx.fillStyle = o[6]; ctx.fill(); }
      if (o[7]) { ctx.strokeStyle = o[7]; ctx.lineWidth = o[8] || 2; ctx.stroke(); }
    } else if (t === 'p') {
      ctx.beginPath();
      const pts = o[1];
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      if (o[2] && o[2] !== 'none') { ctx.fillStyle = o[2]; ctx.fill(); }
      if (o[3]) { ctx.strokeStyle = o[3]; ctx.lineWidth = o[4] || 2; ctx.stroke(); }
    } else if (t === 'l') {
      ctx.beginPath();
      ctx.moveTo(o[1], o[2]);
      ctx.lineTo(o[3], o[4]);
      ctx.strokeStyle = o[5] || '#000';
      ctx.lineWidth = o[6] || 2;
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------- UI icons (24x24 stroke icons) ---------- */
const UI = {
  cursor: '<path d="M5 3l14 8-6 2-2 6z"/>',
  rotate: '<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 5v6h-6"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',
  undo: '<path d="M8 5L3 10l5 5"/><path d="M3 10h11a6 6 0 0 1 0 12h-3"/>',
  redo: '<path d="M16 5l5 5-5 5"/><path d="M21 10H10a6 6 0 0 0 0 12h3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  rocket: '<path d="M14 4c3 1 5 4 5 8l-3 3-5-5 3-6z"/><path d="M11 10L5 12l3 3 2-2"/><path d="M14 13l-2 2 3 3 2-6"/><circle cx="14.5" cy="9.5" r="1.3"/><path d="M6 16c-1 1-2 3-2 4 1 0 3-1 4-2"/>',
  wrench: '<path d="M14 6a4 4 0 0 0-5 5L4 16a2 2 0 0 0 2 2l1 1a2 2 0 0 0 2-2l5-5a4 4 0 0 0 5-5l-2.5 2.5-2-2z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  fuel: '<path d="M5 21V8l7-4 7 4v13z"/><path d="M9 21v-6h6v6"/><path d="M9 11h6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 10c0-1 1.1-1.8 2.5-1.8s2.5.8 2.5 1.8-1.1 1.6-2.5 2-2.5 1-2.5 2 1.1 1.8 2.5 1.8 2.5-.8 2.5-1.8"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  boost: '<path d="M12 3c3 4 5 6.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-5 .5 1.5 1.5 2 2 2 0-3 1-5 1-7z"/><path d="M12 20a2.5 2.5 0 0 1-2.5-2.5c0-1.2.8-2 2.5-3.5 1.7 1.5 2.5 2.3 2.5 3.5A2.5 2.5 0 0 1 12 20z"/>',
  hater: '<circle cx="12" cy="12" r="8.5"/><path d="M7.5 9.5l3 1.5M16.5 9.5l-3 1.5"/><path d="M8 15.5c1.2 1.2 2.5 1.5 4 1.5s2.8-.3 4-1.5"/><path d="M12 3.5V2M5 5l-1-1M19 5l1-1"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  shop: '<path d="M4 9l2-5h12l2 5"/><path d="M4 9h16v11H4z"/><path d="M9 20v-6h6v6"/>',
  world: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
  star: '<path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.8l6-.8z"/>'
};

export function uiIcon(name, size, cls) {
  const body = UI[name] || '';
  return '<svg class="uico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" width="' + (size || 16) + '" height="' + (size || 16) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
}
