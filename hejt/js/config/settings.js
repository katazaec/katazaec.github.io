export const COLOR_MODES = [
  { id: 'normal', name: 'Обычный', filter: '' },
  { id: 'vivid', name: 'Яркий', filter: 'saturate(1.45) contrast(1.08)' },
  { id: 'warm', name: 'Тёплый', filter: 'sepia(0.25) saturate(1.3) contrast(1.04)' },
  { id: 'cool', name: 'Холодный', filter: 'hue-rotate(18deg) saturate(1.15) brightness(1.03)' },
  { id: 'mono', name: 'Ч/Б', filter: 'grayscale(1) contrast(1.18) brightness(1.05)' },
  { id: 'retro', name: 'Ретро', filter: 'sepia(0.35) contrast(1.2) saturate(1.35) hue-rotate(-10deg)' }
];

export const ACCENTS = [
  { id: 'auto', name: 'Авто (по миру)', color: '' },
  { id: 'violet', name: 'Фиалка', color: '#d0bcff' },
  { id: 'mint', name: 'Мята', color: '#a6e3a1' },
  { id: 'sky', name: 'Небо', color: '#89b4fa' },
  { id: 'gold', name: 'Золото', color: '#f9a825' },
  { id: 'rose', name: 'Роза', color: '#f2b8b5' },
  { id: 'teal', name: 'Бирюза', color: '#80cbc4' },
  { id: 'purple', name: 'Слива', color: '#ce93d8' },
  { id: 'lime', name: 'Лайм', color: '#b0ff6b' },
  { id: 'orange', name: 'Апельсин', color: '#ff8a65' },
  { id: 'ice', name: 'Лёд', color: '#e0e0ff' },
  { id: 'red', name: 'Красный', color: '#ff6b6b' },
  { id: 'cyan', name: 'Циан', color: '#00e5ff' },
  { id: 'pink', name: 'Розовый', color: '#ff6b9d' }
];

export const GFX_FIELDS = ['renderScale', 'particles', 'shake', 'vignette', 'parallax', 'glow', 'animatedBg', 'damageNumbers', 'hitFlash', 'showEnemyHp', 'crt', 'colorMode', 'fpsCap'];

export const GFX_PRESETS = [
  {
    id: 'cinematic', name: 'Кинематограф', desc: 'Максимум эффектов, тёплые тона, виньетка',
    gfx: { renderScale: 1, particles: 1.4, shake: 1.2, vignette: 0.85, parallax: 2, glow: true, animatedBg: true, damageNumbers: true, hitFlash: true, showEnemyHp: true, crt: false, colorMode: 'warm', fpsCap: 60 }
  },
  {
    id: 'ultra', name: 'Ультра', desc: 'Всё на максимум, без ограничения FPS',
    gfx: { renderScale: 1, particles: 1.3, shake: 1.1, vignette: 0.6, parallax: 2, glow: true, animatedBg: true, damageNumbers: true, hitFlash: true, showEnemyHp: true, crt: false, colorMode: 'normal', fpsCap: 0 }
  },
  {
    id: 'high', name: 'Высокая', desc: 'Рекомендуемый баланс качества и скорости',
    gfx: { renderScale: 1, particles: 1, shake: 1, vignette: 0.5, parallax: 2, glow: true, animatedBg: true, damageNumbers: true, hitFlash: true, showEnemyHp: true, crt: false, colorMode: 'normal', fpsCap: 60 }
  },
  {
    id: 'medium', name: 'Средняя', desc: 'Чуть меньше частиц и разрешение 85%',
    gfx: { renderScale: 0.85, particles: 0.75, shake: 0.8, vignette: 0.4, parallax: 2, glow: true, animatedBg: true, damageNumbers: true, hitFlash: true, showEnemyHp: true, crt: false, colorMode: 'normal', fpsCap: 60 }
  },
  {
    id: 'balanced', name: 'Баланс', desc: 'Яркие цвета, средняя нагрузка',
    gfx: { renderScale: 0.8, particles: 0.6, shake: 0.7, vignette: 0.3, parallax: 2, glow: true, animatedBg: true, damageNumbers: true, hitFlash: true, showEnemyHp: true, crt: false, colorMode: 'vivid', fpsCap: 60 }
  },
  {
    id: 'performance', name: 'Производительность', desc: 'Меньше эффектов ради стабильных 60 FPS',
    gfx: { renderScale: 0.7, particles: 0.4, shake: 0.5, vignette: 0.2, parallax: 1, glow: false, animatedBg: true, damageNumbers: true, hitFlash: false, showEnemyHp: true, crt: false, colorMode: 'normal', fpsCap: 60 }
  },
  {
    id: 'potato', name: 'Картошка', desc: 'Минимум эффектов, 30 FPS, 50% разрешения',
    gfx: { renderScale: 0.5, particles: 0, shake: 0, vignette: 0, parallax: 0, glow: false, animatedBg: false, damageNumbers: false, hitFlash: false, showEnemyHp: false, crt: false, colorMode: 'normal', fpsCap: 30 }
  },
  {
    id: 'retro', name: 'Ретро 8-бит', desc: 'Пиксели, CRT-сканлайны и тёплая палитра',
    gfx: { renderScale: 0.5, particles: 0.6, shake: 0.8, vignette: 0.35, parallax: 1, glow: false, animatedBg: false, damageNumbers: true, hitFlash: true, showEnemyHp: true, crt: true, colorMode: 'retro', fpsCap: 60 }
  },
  {
    id: 'neon', name: 'Неон', desc: 'Холодные цвета, свечение и много частиц',
    gfx: { renderScale: 1, particles: 1.2, shake: 1.1, vignette: 0.6, parallax: 2, glow: true, animatedBg: true, damageNumbers: true, hitFlash: true, showEnemyHp: true, crt: false, colorMode: 'cool', fpsCap: 60 }
  },
  {
    id: 'noir', name: 'Нуар', desc: 'Чёрно-белая плёнка с тяжёлой виньеткой',
    gfx: { renderScale: 1, particles: 0.9, shake: 0.9, vignette: 0.9, parallax: 2, glow: false, animatedBg: true, damageNumbers: true, hitFlash: true, showEnemyHp: true, crt: false, colorMode: 'mono', fpsCap: 60 }
  }
];

export function defaultSettings() {
  return {
    graphicsPreset: 'high',
    renderScale: 1,
    particles: 1,
    shake: 1,
    vignette: 0.5,
    parallax: 2,
    glow: true,
    animatedBg: true,
    damageNumbers: true,
    hitFlash: true,
    showEnemyHp: true,
    crt: false,
    colorMode: 'normal',
    fpsCap: 60,
    showFps: false,
    musicVolume: 0.35,
    sfxVolume: 0.8,
    autoAim: true,
    joystick: 'left',
    vibrate: false,
    uiScale: 1,
    hudOpacity: 1,
    accent: 'auto'
  };
}

export function getPreset(id) {
  return GFX_PRESETS.find((p) => p.id === id) || null;
}

export function clampNumber(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function normalizeSettings(raw) {
  const s = { ...defaultSettings(), ...(raw || {}) };
  s.renderScale = clampNumber(s.renderScale, 0.4, 1, 1);
  s.particles = clampNumber(s.particles, 0, 1.5, 1);
  s.shake = clampNumber(s.shake, 0, 1.5, 1);
  s.vignette = clampNumber(s.vignette, 0, 1, 0.5);
  s.parallax = Math.round(clampNumber(s.parallax, 0, 2, 2));
  s.fpsCap = Math.round(clampNumber(s.fpsCap, 0, 240, 60));
  if (s.fpsCap > 0 && s.fpsCap < 24) s.fpsCap = 24;
  s.musicVolume = clampNumber(s.musicVolume, 0, 1, 0.35);
  s.sfxVolume = clampNumber(s.sfxVolume, 0, 1, 0.8);
  s.uiScale = clampNumber(s.uiScale, 0.8, 1.3, 1);
  s.hudOpacity = clampNumber(s.hudOpacity, 0.3, 1, 1);
  s.joystick = s.joystick === 'right' ? 'right' : 'left';
  if (!COLOR_MODES.some((m) => m.id === s.colorMode)) s.colorMode = 'normal';
  if (!ACCENTS.some((a) => a.id === s.accent)) s.accent = 'auto';
  if (s.graphicsPreset !== 'custom' && !getPreset(s.graphicsPreset)) s.graphicsPreset = 'high';
  s.glow = !!s.glow;
  s.animatedBg = !!s.animatedBg;
  s.damageNumbers = !!s.damageNumbers;
  s.hitFlash = !!s.hitFlash;
  s.showEnemyHp = !!s.showEnemyHp;
  s.crt = !!s.crt;
  s.showFps = !!s.showFps;
  s.autoAim = !!s.autoAim;
  s.vibrate = !!s.vibrate;
  return s;
}

export function presetMatches(settings, preset) {
  for (const field of GFX_FIELDS) {
    if (settings[field] !== preset.gfx[field]) return false;
  }
  return true;
}

export function applyPreset(settings, id) {
  const preset = getPreset(id);
  if (!preset) return;
  for (const field of GFX_FIELDS) settings[field] = preset.gfx[field];
  settings.graphicsPreset = id;
}

export function detectPreset(settings) {
  for (const preset of GFX_PRESETS) {
    if (presetMatches(settings, preset)) return preset.id;
  }
  return 'custom';
}
