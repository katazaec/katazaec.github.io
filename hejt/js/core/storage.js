const SAVE_KEY = 'kvasonya_save_v1';

export function defaultState() {
  return {
    version: 1,
    coins: 0,
    player: {
      level: 1,
      xp: 0,
      weaponId: 'carrot',
      ownedWeapons: ['carrot']
    },
    upgrades: {
      armor: 0,
      sneakers: 0,
      magnet: 0,
      charisma: 0,
      motivation: 0
    },
    potions: {
      heal: 1,
      rage: 0,
      shield: 0,
      turbo: 0
    },
    companions: {
      kozyavka: { owned: false, level: 1 },
      red_cat: { owned: false, level: 1 },
      cool_cat: { owned: false, level: 1 },
      yosul: { owned: false, level: 1 },
      kiwi: { owned: false, level: 1 }
    },
    worldsUnlocked: 1,
    garage: {
      owned: [],
      vehicles: [],
      selected: '',
      completed: {},
      currentWorld: 0,
      currentLevel: 1,
      stats: { launches: 0, wins: 0, crashes: 0 }
    }
  };
}

export class SaveManager {
  constructor() {
    this._timer = null;
    this._pending = null;
    this.state = this.load();
  }

  get coins() { return this.state.coins; }
  set coins(v) { this.state.coins = v; }
  get player() { return this.state.player; }
  get upgrades() { return this.state.upgrades; }
  get potions() { return this.state.potions; }
  get companions() { return this.state.companions; }
  get worldsUnlocked() { return this.state.worldsUnlocked; }
  set worldsUnlocked(v) { this.state.worldsUnlocked = v; }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return this.merge(defaultState(), parsed);
    } catch (e) {
      console.warn('[save] load failed', e);
      return defaultState();
    }
  }

  merge(base, data) {
    if (!data || typeof data !== 'object') return base;
    const out = { ...base };
    for (const key in base) {
      const bv = base[key];
      const dv = data[key];
      if (Array.isArray(bv)) {
        out[key] = Array.isArray(dv) ? dv : bv;
      } else if (bv && typeof bv === 'object') {
        if (Object.keys(bv).length === 0) {
          out[key] = (dv && typeof dv === 'object' && !Array.isArray(dv)) ? dv : bv;
        } else {
          out[key] = this.merge(bv, dv);
        }
      } else if (dv !== undefined) {
        out[key] = dv;
      }
    }
    return out;
  }

  saveNow() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('[save] write failed', e);
    }
  }

  saveDebounced() {
    if (this._timer) clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this._timer = null;
      this.saveNow();
    }, 400);
  }

  reset() {
    this.state = defaultState();
    this.saveNow();
  }

  export() {
    return btoa(unescape(encodeURIComponent(JSON.stringify(this.state))));
  }

  import(code) {
    try {
      const json = decodeURIComponent(escape(atob(code.trim())));
      const data = JSON.parse(json);
      this.state = this.merge(defaultState(), data);
      this.saveNow();
      return true;
    } catch (e) {
      console.warn('[save] import failed', e);
      return false;
    }
  }
}
