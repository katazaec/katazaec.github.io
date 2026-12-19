const ADMIN = typeof window !== 'undefined' && !!window.__HEJT_ADMIN__;
const MUSIC_KEY = ADMIN ? 'hejt_admin_music_off' : 'hejt_music_off';

export class AudioSynth {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.bgm = null;
    this.bgmStarted = false;
    this.musicOn = true;
    this.musicVolume = 0.35;
    this.sfxVolume = 0.8;
    try { this.musicOn = localStorage.getItem(MUSIC_KEY) !== '1'; } catch (e) {}
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.startBgm();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { this.enabled = false; this.startBgm(); return; }
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.35 * this.sfxVolume;
    this.master.connect(this.ctx.destination);
    this.startBgm();
  }

  startBgm() {
    if (!this.musicOn) return;
    if (this.bgm) {
      if (!this.bgm.paused) return;
      this.bgmStarted = true;
      try {
        const p = this.bgm.play();
        if (p && p.catch) p.catch(() => { this.bgmStarted = false; });
      } catch (e) { this.bgmStarted = false; }
      return;
    }
    if (this.bgmStarted) return;
    this.bgmStarted = true;
    try {
      this.bgm = new Audio('assets/cake-race.mp3');
      this.bgm.loop = true;
      this.bgm.volume = this.musicVolume;
      this.bgm.preload = 'auto';
      const p = this.bgm.play();
      if (p && p.catch) p.catch(() => { this.bgmStarted = false; });
    } catch (e) {
      this.bgmStarted = false;
      this.bgm = null;
    }
  }

  setVolumes(music, sfx) {
    if (Number.isFinite(music)) this.musicVolume = Math.max(0, Math.min(1, music));
    if (Number.isFinite(sfx)) this.sfxVolume = Math.max(0, Math.min(1, sfx));
    if (this.master) this.master.gain.value = 0.35 * this.sfxVolume;
    if (this.bgm) this.bgm.volume = this.musicVolume;
  }

  setMusic(on) {
    this.musicOn = !!on;
    try { localStorage.setItem(MUSIC_KEY, this.musicOn ? '0' : '1'); } catch (e) {}
    if (this.musicOn) {
      this.startBgm();
    } else {
      if (this.bgm) { try { this.bgm.pause(); } catch (e) {} }
      this.bgmStarted = false;
    }
  }

  toggleMusic() {
    this.setMusic(!this.musicOn);
    return this.musicOn;
  }

  now() {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  tone({ freq = 440, endFreq = null, dur = 0.12, type = 'sine', gain = 0.5, delay = 0, attack = 0.005 }) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const t0 = this.now() + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  noise({ dur = 0.15, gain = 0.4, delay = 0, filter = 1200, type = 'lowpass' }) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const t0 = this.now() + delay;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const bq = this.ctx.createBiquadFilter();
    bq.type = type;
    bq.frequency.value = filter;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(bq);
    bq.connect(g);
    g.connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  play(name) {
    if (!this.enabled) return;
    this.init();
    switch (name) {
      case 'hit':
        this.noise({ dur: 0.08, gain: 0.35, filter: 900 });
        this.tone({ freq: 180, endFreq: 90, dur: 0.1, type: 'square', gain: 0.25 });
        break;
      case 'hit_heavy':
        this.noise({ dur: 0.18, gain: 0.5, filter: 500 });
        this.tone({ freq: 120, endFreq: 50, dur: 0.22, type: 'sawtooth', gain: 0.4 });
        break;
      case 'shoot':
        this.tone({ freq: 900, endFreq: 400, dur: 0.07, type: 'square', gain: 0.18 });
        this.noise({ dur: 0.05, gain: 0.15, filter: 3000 });
        break;
      case 'coin':
        this.tone({ freq: 880, dur: 0.06, type: 'sine', gain: 0.28 });
        this.tone({ freq: 1320, dur: 0.1, type: 'sine', gain: 0.24, delay: 0.05 });
        break;
      case 'buy':
        this.tone({ freq: 523, dur: 0.08, type: 'triangle', gain: 0.3 });
        this.tone({ freq: 784, dur: 0.1, type: 'triangle', gain: 0.3, delay: 0.08 });
        this.tone({ freq: 1046, dur: 0.14, type: 'triangle', gain: 0.3, delay: 0.16 });
        break;
      case 'hurt':
        this.tone({ freq: 300, endFreq: 120, dur: 0.22, type: 'sawtooth', gain: 0.3 });
        break;
      case 'levelup':
        this.tone({ freq: 523, dur: 0.1, gain: 0.3 });
        this.tone({ freq: 659, dur: 0.1, gain: 0.3, delay: 0.1 });
        this.tone({ freq: 784, dur: 0.1, gain: 0.3, delay: 0.2 });
        this.tone({ freq: 1046, dur: 0.24, gain: 0.32, delay: 0.3 });
        break;
      case 'boss':
        this.tone({ freq: 110, endFreq: 55, dur: 0.9, type: 'sawtooth', gain: 0.4 });
        this.noise({ dur: 0.8, gain: 0.18, filter: 300 });
        break;
      case 'gameover':
        this.tone({ freq: 392, endFreq: 261, dur: 0.5, type: 'triangle', gain: 0.35 });
        this.tone({ freq: 261, endFreq: 130, dur: 0.8, type: 'triangle', gain: 0.35, delay: 0.4 });
        break;
      case 'victory':
        this.tone({ freq: 523, dur: 0.12, gain: 0.3 });
        this.tone({ freq: 659, dur: 0.12, gain: 0.3, delay: 0.12 });
        this.tone({ freq: 784, dur: 0.12, gain: 0.3, delay: 0.24 });
        this.tone({ freq: 1046, dur: 0.4, gain: 0.34, delay: 0.36 });
        break;
      case 'select':
        this.tone({ freq: 660, dur: 0.05, type: 'sine', gain: 0.2 });
        break;
      case 'intercept':
        this.tone({ freq: 400, endFreq: 900, dur: 0.12, type: 'square', gain: 0.22 });
        break;
      case 'dash':
        this.noise({ dur: 0.12, gain: 0.22, filter: 1800, type: 'bandpass' });
        break;
      case 'toast':
        this.tone({ freq: 740, dur: 0.08, gain: 0.22 });
        this.tone({ freq: 988, dur: 0.12, gain: 0.22, delay: 0.08 });
        break;
      default:
        this.tone({ freq: 440, dur: 0.08, gain: 0.2 });
    }
  }
}
