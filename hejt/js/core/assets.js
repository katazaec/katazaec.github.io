const ADMIN = typeof window !== 'undefined' && !!window.__HEJT_ADMIN__;
const LS_PREFIX = ADMIN ? 'kvasonya_admin_sprite_' : 'kvasonya_sprite_';
const SIZE = 256;

export const SPRITE_DEFS = {
  'квасоля': { file: 'assets/квасоля.png', fallback: ['assets/квасоля.png'], color: '#ffcc80', kind: 'bean' },
  'тупой хейтар': { file: 'assets/тупой хейтар.png', fallback: ['assets/тупой хейтар.png'], color: '#b0bec5', kind: 'hater' },
  'козявка': { file: 'assets/козявка.png', fallback: ['assets/козявка.png'], color: '#a6e3a1', kind: 'bug' },
  'рыжий кот': { file: 'assets/рыжий кот который напуган.png', fallback: ['assets/рыжий кот.png', 'assets/рыжий кот который напуган.png'], color: '#ff8a65', kind: 'cat' },
  'крутой удивленный кот': { file: 'assets/крутой удивленный кот.png', fallback: ['assets/крутой удивленный кот.png'], color: '#89b4fa', kind: 'cat' },
  'йосул': { file: 'assets/йосул.png', fallback: ['assets/йосул.png'], color: '#f38ba8', kind: 'knife' },
  'киви катазаец': { file: 'assets/киви катазаец.png', fallback: ['assets/киви катазаец.png'], color: '#b0ff6b', kind: 'kiwi' },
  'неверсин': { file: 'assets/неверсин.png', fallback: ['assets/неверсин.png'], color: '#9e9e9e', kind: 'cat' }
};

export const SPRITE_KEYS = Object.keys(SPRITE_DEFS);

export class AssetLoader {
  constructor() {
    this.images = {};
    this.loaded = 0;
    this.total = SPRITE_KEYS.length;
  }

  async loadAll(onProgress) {
    let done = 0;
    const tasks = SPRITE_KEYS.map(async (key) => {
      const img = await this.loadOne(key);
      done += 1;
      if (onProgress) onProgress(done / this.total);
      return img;
    });
    const results = await Promise.all(tasks);
    results.forEach((r, i) => { this.images[SPRITE_KEYS[i]] = r; });
    if (onProgress) onProgress(1);
    return this.images;
  }

  async loadOne(key) {
    const def = SPRITE_DEFS[key];
    const custom = this.getCustom(key);
    if (custom) {
      const img = await this.loadImage(custom);
      if (img) return img;
    }
    for (const path of def.fallback) {
      const img = await this.loadImage(path);
      if (img) return img;
    }
    return this.makeFallback(key, def);
  }

  loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  get(key) {
    return this.images[key] || this.makeFallback(key, SPRITE_DEFS[key] || SPRITE_DEFS['квасоля']);
  }

  getCustom(key) {
    try {
      return localStorage.getItem(LS_PREFIX + key) || null;
    } catch (e) {
      return null;
    }
  }

  hasCustom(key) {
    return !!this.getCustom(key);
  }

  async setCustom(key, file) {
    const dataURL = await this.compress(file);
    try {
      localStorage.setItem(LS_PREFIX + key, dataURL);
    } catch (e) {
      console.warn('[assets] storage full', e);
    }
    const img = await this.loadImage(dataURL);
    if (img) this.images[key] = img;
    return img;
  }

  resetCustom(key) {
    try { localStorage.removeItem(LS_PREFIX + key); } catch (e) {}
  }

  async resetAllCustom() {
    for (const key of SPRITE_KEYS) this.resetCustom(key);
    await this.loadAll();
  }

  compress(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = SIZE;
          canvas.height = SIZE;
          const ctx = canvas.getContext('2d');
          const scale = Math.max(SIZE / img.width, SIZE / img.height);
          const w = img.width * scale;
          const h = img.height * scale;
          ctx.drawImage(img, (SIZE - w) / 2, (SIZE - h) / 2, w, h);
          let out;
          try {
            out = canvas.toDataURL('image/webp', 0.85);
            if (!out || out.indexOf('data:image/webp') !== 0) throw new Error('no webp');
          } catch (e) {
            out = canvas.toDataURL('image/png');
          }
          resolve(out);
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  makeFallback(key, def) {
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    const color = def.color || '#d0bcff';
    this.drawFallbackShape(ctx, def.kind, color);
    return canvas;
  }

  drawFallbackShape(ctx, kind, color) {
    const w = SIZE;
    const h = SIZE;
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 10, w * 0.5, h * 0.5, w * 0.6);
    bg.addColorStop(0, color);
    bg.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w * 0.44, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1c1b1f';
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 4;

    if (kind === 'bean') {
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, w * 0.2, w * 0.34, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(w * 0.44, h * 0.4, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.58, h * 0.4, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1c1b1f';
      ctx.beginPath(); ctx.arc(w * 0.45, h * 0.4, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.59, h * 0.4, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1c1b1f';
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.52, 10, 0.2, Math.PI - 0.2); ctx.stroke();
    } else if (kind === 'hater') {
      ctx.fillStyle = '#455a64';
      ctx.beginPath();
      ctx.roundRect(w * 0.28, h * 0.32, w * 0.44, h * 0.44, 26);
      ctx.fill();
      ctx.fillStyle = '#ff5252';
      ctx.beginPath(); ctx.arc(w * 0.42, h * 0.48, 10, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.6, h * 0.48, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ff5252';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(w * 0.34, h * 0.66); ctx.lineTo(w * 0.66, h * 0.66); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w * 0.3, h * 0.28); ctx.lineTo(w * 0.44, h * 0.36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w * 0.7, h * 0.28); ctx.lineTo(w * 0.56, h * 0.36); ctx.stroke();
    } else if (kind === 'bug') {
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, w * 0.22, w * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(w * 0.43, h * 0.44, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.57, h * 0.44, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1c1b1f';
      ctx.beginPath(); ctx.arc(w * 0.44, h * 0.44, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.58, h * 0.44, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.62, 4, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'cat') {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(w * 0.3, h * 0.42);
      ctx.lineTo(w * 0.36, h * 0.26);
      ctx.lineTo(w * 0.46, h * 0.4);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w * 0.7, h * 0.42);
      ctx.lineTo(w * 0.64, h * 0.26);
      ctx.lineTo(w * 0.54, h * 0.4);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1c1b1f';
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, w * 0.24, w * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(w * 0.43, h * 0.48, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.58, h * 0.48, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1c1b1f';
      ctx.beginPath(); ctx.arc(w * 0.44, h * 0.48, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.59, h * 0.48, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff8fab';
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.56, 5, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'knife') {
      ctx.fillStyle = '#e0e0e0';
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.24);
      ctx.lineTo(w * 0.56, h * 0.58);
      ctx.lineTo(w * 0.5, h * 0.66);
      ctx.lineTo(w * 0.44, h * 0.58);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f38ba8';
      ctx.fillRect(w * 0.46, h * 0.64, w * 0.08, h * 0.14);
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.4, 6, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'kiwi') {
      ctx.fillStyle = '#8bc34a';
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, w * 0.28, w * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1c1b1f';
      ctx.beginPath();
      ctx.ellipse(w / 2, h * 0.58, w * 0.16, w * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#212121';
      ctx.beginPath();
      ctx.moveTo(w * 0.34, h * 0.42);
      ctx.ellipse(w * 0.36, h * 0.44, w * 0.08, w * 0.03, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w * 0.64, h * 0.44, w * 0.08, w * 0.03, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(w * 0.42, h * 0.5, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.58, h * 0.5, 5, 0, Math.PI * 2); ctx.fill();
    }
  }
}
