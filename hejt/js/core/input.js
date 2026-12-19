export class InputManager {
  constructor() {
    this.move = { x: 0, y: 0 };
    this.keys = {};
    this.attackQueued = false;
    this.dodgeQueued = false;
    this.potionQueued = -1;
    this._joy = { active: false, id: null, cx: 0, cy: 0, radius: 60, dx: 0, dy: 0 };

    this._bindKeyboard();
    this._bindJoystick();
    this._bindButtons();
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      const tg = e.target && e.target.tagName;
      if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
      this.keys[e.key.toLowerCase()] = true;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
      if (e.key === ' ' || e.key.toLowerCase() === 'j') this.attackQueued = true;
      if (e.key.toLowerCase() === 'k' || e.key === 'Shift') this.dodgeQueued = true;
      if (['1', '2', '3', '4'].includes(e.key)) this.potionQueued = parseInt(e.key, 10) - 1;
    });
    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });
  }

  _bindJoystick() {
    const zone = document.getElementById('joystick-zone');
    const base = document.getElementById('joystick-base');
    const knob = document.getElementById('joystick-knob');
    if (!zone) return;
    const rect = () => base.getBoundingClientRect();

    const update = (clientX, clientY) => {
      const r = rect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const radius = r.width * 0.42;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) {
        dx = (dx / dist) * radius;
        dy = (dy / dist) * radius;
      }
      this._joy.dx = dx / radius;
      this._joy.dy = dy / radius;
      const clampDist = Math.min(dist, radius);
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.move.x = this._joy.dx;
      this.move.y = this._joy.dy;
    };

    zone.addEventListener('pointerdown', (e) => {
      if (this._joy.active) return;
      this._joy.active = true;
      this._joy.id = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      update(e.clientX, e.clientY);
      e.preventDefault();
    });
    zone.addEventListener('pointermove', (e) => {
      if (!this._joy.active || e.pointerId !== this._joy.id) return;
      update(e.clientX, e.clientY);
      e.preventDefault();
    });
    const end = (e) => {
      if (!this._joy.active || (e && e.pointerId !== this._joy.id)) return;
      this._joy.active = false;
      this._joy.id = null;
      this.move.x = 0;
      this.move.y = 0;
      this._joy.dx = 0;
      this._joy.dy = 0;
      knob.style.transform = 'translate(0px, 0px)';
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    zone.addEventListener('pointerleave', (e) => { if (this._joy.active) end(e); });
  }

  _bindButtons() {
    const attack = document.getElementById('btn-attack');
    const dodge = document.getElementById('btn-dodge');
    if (attack) {
      attack.addEventListener('pointerdown', (e) => { this.attackQueued = true; e.preventDefault(); });
    }
    if (dodge) {
      dodge.addEventListener('pointerdown', (e) => { this.dodgeQueued = true; e.preventDefault(); });
    }
    document.querySelectorAll('.potion-slot').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        const idx = parseInt(btn.getAttribute('data-potion'), 10);
        if (!Number.isNaN(idx)) this.potionQueued = idx;
        e.preventDefault();
      });
    });
  }

  getMove() {
    let x = this.move.x;
    let y = this.move.y;
    if (this.keys['a'] || this.keys['arrowleft']) x = -1;
    if (this.keys['d'] || this.keys['arrowright']) x = 1;
    if (this.keys['w'] || this.keys['arrowup']) y = -1;
    if (this.keys['s'] || this.keys['arrowdown']) y = 1;
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    return { x, y };
  }

  consumeAttack() {
    const v = this.attackQueued;
    this.attackQueued = false;
    return v;
  }

  consumeDodge() {
    const v = this.dodgeQueued;
    this.dodgeQueued = false;
    return v;
  }

  consumePotion() {
    const v = this.potionQueued;
    this.potionQueued = -1;
    return v;
  }
}
