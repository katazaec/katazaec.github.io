/* Vehicle mode: Garage UI (build / shop / worlds / launch flow) */
import { PartsDB, WorldDB, THEMES } from './data.js?v=20261218h';
import { analyzeVehicle, startLaunch, CELL, haterCount } from './sim.js?v=20261218h';
import { partSVG, uiIcon, partOps, drawOps } from './icons.js?v=20261218h';

const COLS = 8;
const ROWS = 7;
const VEHICLE_KEY = 'kvasonya_garage_vehicles';

function uid() {
  return 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

const STARTER_OWNED = ['wood_0_2', 'wheels_0_2', 'engine_0_2', 'fuel_0_1', 'metal_1_2'];

export class GarageUI {
  constructor(game) {
    this.game = game;
    this.tab = 'build';
    this.tool = 'select';
    this.paletteId = null;
    this.sel = null;
    this.undoStack = [];
    this.redoStack = [];
    this.shop = { q: '', cat: '', sort: 'price', own: '', limit: 24 };
    this.worldPage = -1;
    this.launch = null;
    this.curWorld = 0;
    this.curLevel = 1;
    this._modal = null;
    this._bound = false;
  }

  /* ---------- save helpers ---------- */
  ensure() {
    const st = this.game.save.state;
    if (!st.garage || typeof st.garage !== 'object') {
      st.garage = { owned: [], vehicles: [], selected: '', completed: {}, currentWorld: 0, currentLevel: 1, stats: { launches: 0, wins: 0, crashes: 0 } };
    }
    const g = st.garage;
    if (!g.stats) g.stats = { launches: 0, wins: 0, crashes: 0 };
    if (!g.completed || typeof g.completed !== 'object') g.completed = {};
    if (!Array.isArray(g.owned)) g.owned = [];
    g.owned = g.owned.filter((id) => PartsDB.get(id));
    if (!g.owned.length) g.owned = STARTER_OWNED.slice();
    if (!Array.isArray(g.vehicles)) g.vehicles = [];
    g.vehicles = g.vehicles.filter((v) => v && typeof v === 'object');
    for (const v of g.vehicles) {
      if (!Array.isArray(v.parts)) v.parts = [];
      v.parts = v.parts.filter((p) => p && PartsDB.get(p.id));
      if (!v.name) v.name = 'Тачка';
      if (typeof v.launches !== 'number' || Number.isNaN(v.launches)) v.launches = 5;
      v.maxLaunches = 5;
      v.launches = Math.max(0, Math.min(5, Math.round(v.launches)));
    }
    if (!g.vehicles.length) g.vehicles.push(this.starterVehicle());
    if (!g.vehicles.some((v) => v.id === g.selected)) g.selected = g.vehicles[0].id;
    if (typeof g.currentWorld !== 'number' || !WorldDB.get(g.currentWorld)) g.currentWorld = 0;
    if (typeof g.currentLevel !== 'number' || g.currentLevel < 1 || g.currentLevel > 3) g.currentLevel = 1;
    return g;
  }

  starterVehicle() {
    return {
      id: 'vstarter',
      name: 'Квасомобиль',
      parts: [
        { id: 'wheels_0_2', x: 1, y: 4, rot: 0 },
        { id: 'wheels_0_2', x: 4, y: 4, rot: 0 },
        { id: 'wood_0_2', x: 1, y: 3, rot: 0 },
        { id: 'wood_0_2', x: 2, y: 3, rot: 0 },
        { id: 'wood_0_2', x: 3, y: 3, rot: 0 },
        { id: 'wood_0_2', x: 4, y: 3, rot: 0 },
        { id: 'engine_0_2', x: 2, y: 2, rot: 0 },
        { id: 'fuel_0_1', x: 3, y: 2, rot: 0 }
      ],
      launches: 5,
      maxLaunches: 5,
      created: Date.now()
    };
  }

  cur() {
    const g = this.ensure();
    return g.vehicles.find((v) => v.id === g.selected) || g.vehicles[0];
  }

  save() {
    this.game.save.saveDebounced();
  }

  /* ---------- lifecycle ---------- */
  open() {
    this.ensure();
    this.bindStatic();
    this.refreshCoins();
    this.render();
  }

  close() {
    this.closeModal();
    if (this.launch) {
      const l = this.launch;
      this.launch = null;
      try { l.destroy(); } catch (e) {}
    }
    this.game.save.saveNow();
    if (this._ro) { try { this._ro.disconnect(); } catch (e) {} this._ro = null; }
  }

  sfx(name) {
    try { this.game.audio.play(name); } catch (e) {}
  }

  toast(text) {
    try { this.game.ui.toast(text); } catch (e) { console.log('[garage]', text); }
  }

  refreshCoins() {
    const el = document.getElementById('garage-coins');
    if (el) el.textContent = this.game.save.coins + ' монет';
    try { this.game.ui.refreshMenu(); } catch (e) {}
  }

  bindStatic() {
    if (this._bound) return;
    this._bound = true;
    const tabs = document.querySelector('.garage-tabs');
    if (tabs) {
      tabs.addEventListener('click', (e) => {
        const b = e.target.closest('.gtab');
        if (!b) return;
        this.sfx('select');
        this.switchTab(b.getAttribute('data-gtab'));
      });
    }
    const body = document.getElementById('garage-body');
    if (body) {
      body.addEventListener('click', (e) => this.onBodyClick(e));
      body.addEventListener('change', (e) => this.onBodyChange(e));
      body.addEventListener('input', (e) => this.onBodyInput(e));
    }
  }

  switchTab(tab) {
    if (tab === this.tab && document.querySelector('.gtab.active')) return;
    this.tab = tab;
    if (tab === 'worlds' && this.worldPage < 0) this.worldPage = Math.floor(this.ensure().currentWorld / 12);
    this.render();
  }

  render() {
    this.closeModal();
    document.querySelectorAll('.garage-tabs .gtab').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-gtab') === this.tab);
    });
    this.refreshCoins();
    if (this.tab === 'shop') this.renderShop();
    else if (this.tab === 'worlds') this.renderWorlds();
    else this.renderBuild();
  }

  /* ---------- BUILD TAB ---------- */
  renderBuild() {
    const g = this.ensure();
    const body = document.getElementById('garage-body');
    if (!body) return;
    const scrollEl = body;
    const scrollTop = scrollEl.scrollTop;
    const v = this.cur();
    const own = g.owned.map((id) => PartsDB.get(id)).filter(Boolean);
    const opts = g.vehicles.map((x) => '<option value="' + esc(x.id) + '"' + (x.id === v.id ? ' selected' : '') + '>' + esc(x.name) + ' · ' + x.launches + '/5</option>').join('');
    let pal = '<button class="gv-part' + (this.tool === 'select' ? ' sel' : '') + '" data-act="palette-select"><span class="pi">' + uiIcon('cursor', 22) + '</span><span class="pn">Курсор</span><span class="ps">выбор / перенос</span></button>';
    for (const d of own) {
      pal += '<button class="gv-part' + (this.tool === 'place' && this.paletteId === d.id ? ' sel' : '') + '" data-act="palette-part" data-id="' + d.id + '"><span class="pi">' + partSVG(d, 32) + '</span><span class="pn">' + esc(d.shortName) + '</span><span class="ps">' + esc(d.material) + ' · ' + esc(d.size) + '</span></button>';
    }
    body.innerHTML =
      '<div class="gv-veh-row">' +
        '<select id="gv-vehicle" class="gv-sel">' + opts + '</select>' +
        '<button class="gv-icon-btn" data-act="veh-rename" title="Переименовать">' + uiIcon('edit', 16) + '</button>' +
        '<button class="gv-icon-btn" data-act="veh-dup" title="Дублировать">' + uiIcon('copy', 16) + '</button>' +
        '<button class="gv-icon-btn danger" data-act="veh-del" title="Удалить"' + (g.vehicles.length <= 1 ? ' disabled' : '') + '>' + uiIcon('trash', 16) + '</button>' +
        '<button class="gv-icon-btn" data-act="veh-new" title="Новая машина">' + uiIcon('plus', 16) + '</button>' +
      '</div>' +
      '<div class="gv-build-main">' +
        '<div class="gv-canvas-wrap"><canvas id="gv-grid"></canvas></div>' +
        '<div class="gv-side">' +
          '<div class="gv-label">Детали (куплено: ' + own.length + ')</div>' +
          '<div class="gv-palette" id="gv-palette">' + pal + '</div>' +
          '<div class="gv-tools">' +
            '<button class="gv-btn" data-act="tool-rotate">' + uiIcon('rotate', 14) + ' Повернуть</button>' +
            '<button class="gv-btn" data-act="tool-dup">' + uiIcon('copy', 14) + ' Копия</button>' +
            '<button class="gv-btn" data-act="tool-del">' + uiIcon('trash', 14) + ' Удалить</button>' +
            '<button class="gv-btn" data-act="undo">' + uiIcon('undo', 14) + ' Отменить</button>' +
            '<button class="gv-btn" data-act="redo">' + uiIcon('redo', 14) + ' Вернуть</button>' +
          '</div>' +
          '<div class="gv-stats" id="gv-stats"></div>' +
          '<div class="gv-actions">' +
            '<button class="gv-btn ok" id="gv-launch-btn" data-act="launch">' + uiIcon('rocket', 14) + ' Запуск</button>' +
            '<button class="gv-btn" id="gv-repair-btn" data-act="repair">' + uiIcon('wrench', 14) + ' Починить</button>' +
          '</div>' +
          '<div class="gv-hint">Цель: разбей всех хейтеров на трассе и доедь до финиша. Курсор — выбор и перенос детали, режим детали — установка по клеткам. Колёса + двигатель = едет; ракеты и пропеллеры = тяга; шары и крылья = полёт. Чем выше скорость при ударе, тем сильнее урон хейтеру.</div>' +
        '</div>' +
      '</div>';
    scrollEl.scrollTop = scrollTop;
    this.setupCanvas();
    this.updateBuildUI();
  }

  setupCanvas() {
    const cv = document.getElementById('gv-grid');
    if (!cv) { this.cv = null; return; }
    this.cv = cv;
    this.cctx = cv.getContext('2d');
    const fit = () => {
      if (!this.cv) return;
      const r = this.cv.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (this.cv.width !== w || this.cv.height !== h) {
        this.cv.width = w;
        this.cv.height = h;
      }
      this.drawGrid();
    };
    if (this._ro) { try { this._ro.disconnect(); } catch (e) {} }
    if (window.ResizeObserver) {
      this._ro = new ResizeObserver(fit);
      this._ro.observe(cv);
    }
    fit();

    cv.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const cell = this.cellFromEvent(e);
      if (!cell) return;
      if (this.tool === 'place' && this.paletteId) {
        this.placePart(cell, this.paletteId);
        return;
      }
      const v = this.cur();
      const idx = v.parts.findIndex((p) => p.x === cell.x && p.y === cell.y);
      if (idx < 0) { this.sel = null; this.drawGrid(); return; }
      this.sel = { x: cell.x, y: cell.y };
      this.drag = { idx, from: cell, snap: JSON.stringify(v.parts), started: false };
      this.drawGrid();
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    });
    cv.addEventListener('pointermove', (e) => {
      if (!this.drag) return;
      const cell = this.cellFromEvent(e);
      if (!cell) return;
      const v = this.cur();
      const p = v.parts[this.drag.idx];
      if (!p) return;
      if (p.x === cell.x && p.y === cell.y) return;
      if (!this.drag.started) {
        this.drag.started = true;
        this.undoStack.push(this.drag.snap);
        if (this.undoStack.length > 50) this.undoStack.shift();
        this.redoStack = [];
      }
      p.x = cell.x;
      p.y = cell.y;
      this.sel = { x: cell.x, y: cell.y };
      this.drawGrid();
      this.updateBuildUI();
    });
    const endDrag = () => {
      if (!this.drag) return;
      const moved = this.drag.started;
      this.drag = null;
      if (moved) {
        this.save();
        this.updateStatsOnly();
      }
      this.drawGrid();
    };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  cellFromEvent(e) {
    if (!this.cv) return null;
    const r = this.cv.getBoundingClientRect();
    const cx = Math.floor(((e.clientX - r.left) / r.width) * COLS);
    const cy = Math.floor(((e.clientY - r.top) / r.height) * ROWS);
    if (cx < 0 || cx >= COLS || cy < 0 || cy >= ROWS) return null;
    return { x: cx, y: cy };
  }

  drawGrid() {
    const cv = this.cv;
    if (!cv || !this.cctx) return;
    const ctx = this.cctx;
    const W = cv.width, H = cv.height;
    const cw = W / COLS;
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, 'rgba(255,255,255,0.045)');
    bg.addColorStop(1, 'rgba(0,0,0,0.2)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    // grid
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = Math.max(1, cw * 0.015);
    for (let i = 1; i < COLS; i++) {
      ctx.beginPath(); ctx.moveTo(i * cw, 0); ctx.lineTo(i * cw, H); ctx.stroke();
    }
    for (let j = 1; j < ROWS; j++) {
      ctx.beginPath(); ctx.moveTo(0, j * cw); ctx.lineTo(W, j * cw); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.strokeRect(1, 1, W - 2, H - 2);

    const v = this.cur();
    if (!v.parts.length) {
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.font = '700 ' + Math.round(cw * 0.3) + 'px Roboto, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Выбери деталь и тапни по сетке', W / 2, H / 2 - cw * 0.2);
      ctx.fillText('(колёса + двигатель = поедет)', W / 2, H / 2 + cw * 0.25);
      return;
    }
    for (const p of v.parts) {
      const d = PartsDB.get(p.id);
      if (!d) continue;
      const cx = p.x * cw + cw / 2;
      const cy = p.y * cw + cw / 2;
      const rot = ((p.rot || 0) % 4) * Math.PI / 2;
      const selected = this.sel && this.sel.x === p.x && this.sel.y === p.y;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = cw * 0.1;
      ctx.shadowOffsetY = cw * 0.04;
      drawOps(ctx, partOps(d), cx, cy, cw * 0.88, rot);
      ctx.restore();
      if (selected) {
        ctx.save();
        ctx.strokeStyle = '#b388ff';
        ctx.lineWidth = Math.max(2, cw * 0.05);
        rr(ctx, p.x * cw + cw * 0.04, p.y * cw + cw * 0.04, cw * 0.92, cw * 0.92, cw * 0.14);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  updateStatsOnly() {
    const v = this.cur();
    const vs = analyzeVehicle(v);
    const el = document.getElementById('gv-stats');
    if (el) {
      if (!vs) {
        el.innerHTML = '<span class="gv-stat">Пустая машина</span>';
      } else {
        const items = [
          ['Масса', vs.mass],
          ['Прочность', vs.hpMax],
          ['Мощность', vs.power.toFixed(1)],
          ['Тяга', (vs.propT + vs.rocketT).toFixed(2)],
          ['Подъём', (vs.lift + vs.wingLift).toFixed(2)],
          ['Сцепление', vs.grip.toFixed(1)],
          ['Бак', vs.energyCap],
          ['Колёса', vs.wheels]
        ];
        el.innerHTML = items.map((it) => '<span class="gv-stat">' + it[0] + ' <b>' + it[1] + '</b></span>').join('');
      }
    }
    this.updateBuildButtons();
  }

  updateBuildUI() {
    this.updateStatsOnly();
    this.drawGrid();
  }

  updateBuildButtons() {
    const v = this.cur();
    const g = this.ensure();
    const launch = document.getElementById('gv-launch-btn');
    if (launch) launch.innerHTML = uiIcon('rocket', 14) + ' Запуск · попыток ' + v.launches + '/' + v.maxLaunches;
    const rep = document.getElementById('gv-repair-btn');
    if (rep) {
      const cost = 150 + v.parts.length * 15;
      if (v.launches >= v.maxLaunches) {
        rep.innerHTML = uiIcon('wrench', 14) + ' Попыток: ' + v.launches + '/' + v.maxLaunches;
        rep.disabled = true;
      } else {
        rep.innerHTML = uiIcon('wrench', 14) + ' Починить · ' + cost + ' монет';
        rep.disabled = this.game.save.coins < cost;
      }
    }
    const hasSel = !!this.sel && v.parts.some((p) => p.x === this.sel.x && p.y === this.sel.y);
    const setDis = (act, dis) => {
      const b = document.querySelector('#garage-body [data-act="' + act + '"]');
      if (b) b.disabled = dis;
    };
    setDis('tool-rotate', !hasSel);
    setDis('tool-dup', !hasSel);
    setDis('tool-del', !hasSel);
    setDis('undo', this.undoStack.length === 0);
    setDis('redo', this.redoStack.length === 0);
  }

  pushUndo() {
    this.undoStack.push(JSON.stringify(this.cur().parts));
    if (this.undoStack.length > 50) this.undoStack.shift();
    this.redoStack = [];
    this.updateBuildButtons();
  }

  placePart(cell, id) {
    const d = PartsDB.get(id);
    if (!d) return;
    const v = this.cur();
    this.pushUndo();
    const idx = v.parts.findIndex((p) => p.x === cell.x && p.y === cell.y);
    if (idx >= 0) {
      v.parts[idx].id = id;
      v.parts[idx].rot = 0;
    } else {
      v.parts.push({ id, x: cell.x, y: cell.y, rot: 0 });
    }
    this.sel = { x: cell.x, y: cell.y };
    this.save();
    this.sfx('select');
    this.updateBuildUI();
  }

  selIndex() {
    if (!this.sel) return -1;
    return this.cur().parts.findIndex((p) => p.x === this.sel.x && p.y === this.sel.y);
  }

  rotateSelected() {
    const v = this.cur();
    const i = this.selIndex();
    if (i < 0) return;
    this.pushUndo();
    v.parts[i].rot = ((v.parts[i].rot || 0) + 1) % 4;
    this.save();
    this.updateBuildUI();
  }

  dupSelected() {
    const v = this.cur();
    const i = this.selIndex();
    if (i < 0) return;
    const src = v.parts[i];
    let target = null;
    for (let r = 0; r < ROWS && !target; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!v.parts.some((p) => p.x === c && p.y === r)) { target = { x: c, y: r }; break; }
      }
    }
    if (!target) { this.toast('Нет свободного места на сетке'); return; }
    this.pushUndo();
    v.parts.push({ id: src.id, x: target.x, y: target.y, rot: src.rot || 0 });
    this.sel = target;
    this.save();
    this.sfx('select');
    this.updateBuildUI();
  }

  delSelected() {
    const v = this.cur();
    const i = this.selIndex();
    if (i < 0) return;
    this.pushUndo();
    v.parts.splice(i, 1);
    this.sel = null;
    this.save();
    this.updateBuildUI();
  }

  doUndo() {
    if (!this.undoStack.length) return;
    const v = this.cur();
    this.redoStack.push(JSON.stringify(v.parts));
    v.parts = JSON.parse(this.undoStack.pop());
    this.sel = null;
    this.save();
    this.updateBuildUI();
  }

  doRedo() {
    if (!this.redoStack.length) return;
    const v = this.cur();
    this.undoStack.push(JSON.stringify(v.parts));
    v.parts = JSON.parse(this.redoStack.pop());
    this.sel = null;
    this.save();
    this.updateBuildUI();
  }

  /* ---------- SHOP TAB ---------- */
  catIcon(catId) {
    if (!this._catIcons) this._catIcons = {};
    if (!this._catIcons[catId]) {
      const d = PartsDB.get(catId + '_0_2') || PartsDB.get(catId + '_0_0');
      this._catIcons[catId] = d ? partSVG(d, 20) : '';
    }
    return this._catIcons[catId];
  }

  renderShop() {
    const body = document.getElementById('garage-body');
    if (!body) return;
    const s = this.shop;
    let cats = '<button class="gv-pill' + (!s.cat ? ' active' : '') + '" data-act="shop-cat" data-cat="">Все детали</button>';
    for (const c of PartsDB.categories) {
      cats += '<button class="gv-pill' + (s.cat === c.id ? ' active' : '') + '" data-act="shop-cat" data-cat="' + c.id + '">' + this.catIcon(c.id) + '<span>' + esc(c.name) + '</span></button>';
    }
    const sorts = [['price', 'Цена ↑'], ['priceDesc', 'Цена ↓'], ['rarity', 'Редкость'], ['power', 'Сила'], ['weight', 'Вес'], ['name', 'А-Я']];
    let sortHtml = '<span class="gv-row-label">Сортировка:</span>';
    for (const item of sorts) {
      sortHtml += '<button class="gv-pill small' + (s.sort === item[0] ? ' active' : '') + '" data-act="shop-sort" data-sort="' + item[0] + '">' + item[1] + '</button>';
    }
    const owns = [['', 'Все'], ['owned', 'Купленные'], ['missing', 'Не купленные']];
    let ownHtml = '<span class="gv-row-label">Показывать:</span>';
    for (const item of owns) {
      ownHtml += '<button class="gv-pill small' + (s.own === item[0] ? ' active' : '') + '" data-act="shop-own" data-own="' + item[0] + '">' + item[1] + '</button>';
    }
    body.innerHTML =
      '<div class="gv-shop-top">' +
        '<div class="gv-search-wrap">' + uiIcon('search', 16) + '<input id="gv-search" class="gv-input" type="search" placeholder="Поиск по названию или категории..." value="' + esc(s.q) + '" autocomplete="off"></div>' +
      '</div>' +
      '<div class="gv-label">Категории</div>' +
      '<div class="gv-scroll-row" id="gv-cats">' + cats + '</div>' +
      '<div class="gv-sort-row" id="gv-sorts">' + sortHtml + '</div>' +
      '<div class="gv-sort-row" id="gv-owns">' + ownHtml + '</div>' +
      '<div class="gv-countline">Найдено: <b id="gv-shop-count">0</b> · куплено деталей: ' + this.ensure().owned.length + ' из ' + PartsDB.parts.length + '</div>' +
      '<div class="gv-list" id="gv-shop-list"></div>';
    this.renderShopList();
  }

  renderShopList() {
    const list = document.getElementById('gv-shop-list');
    if (!list) return;
    const g = this.ensure();
    const s = this.shop;
    const ownedSet = new Set(g.owned);
    let all = PartsDB.filter({ q: s.q, cat: s.cat, sort: s.sort });
    if (s.own === 'owned') all = all.filter((p) => ownedSet.has(p.id));
    else if (s.own === 'missing') all = all.filter((p) => !ownedSet.has(p.id));
    const shown = all.slice(0, s.limit);
    const coin = uiIcon('coin', 13);
    let html = '';
    if (!shown.length) html = '<div class="gv-empty">Ничего не найдено. Попробуй другой запрос, категорию или фильтр.</div>';
    for (const p of shown) {
      const owned = ownedSet.has(p.id);
      const rar = PartsDB.rarities[p.rarity];
      const stats = ['масса ' + p.weight, 'прочность ' + p.hp];
      if (p.power) stats.push('мощность ' + p.power.toFixed(2));
      if (p.thrust) stats.push('тяга ' + p.thrust.toFixed(2));
      if (p.lift) stats.push('подъём ' + p.lift.toFixed(2));
      if (p.grip) stats.push('сцепление ' + p.grip.toFixed(2));
      if (p.energyStore) stats.push('бак +' + Math.round(p.energyStore * 120));
      if (p.bounce) stats.push('амортизация ' + p.bounce.toFixed(2));
      const btn = owned
        ? '<button class="gv-buy owned" disabled>' + uiIcon('check', 13) + ' Куплено</button>'
        : '<button class="gv-buy" data-act="buy" data-id="' + p.id + '"' + (this.game.save.coins < p.price ? ' disabled' : '') + '>' + coin + ' ' + p.price + '</button>';
      html += '<div class="gv-item">' +
        '<div class="ico">' + partSVG(p, 46) + '</div>' +
        '<div class="info">' +
          '<div class="nm">' + esc(p.name) + '<span class="gv-rar" style="color:' + rar.color + ';border:1px solid ' + rar.color + '">' + rar.name + '</span></div>' +
          '<div class="sub">' + esc(p.catName) + ' · ' + stats.join(' · ') + '</div>' +
        '</div>' + btn + '</div>';
    }
    list.innerHTML = html;
    const more = document.getElementById('gv-shop-more');
    if (more) more.remove();
    if (all.length > s.limit) {
      const b = document.createElement('button');
      b.id = 'gv-shop-more';
      b.className = 'gv-btn gv-more';
      b.setAttribute('data-act', 'more');
      b.textContent = 'Показать ещё (' + (all.length - s.limit) + ' из ' + all.length + ')';
      list.parentNode.appendChild(b);
    }
    const cnt = document.getElementById('gv-shop-count');
    if (cnt) cnt.textContent = all.length;
    this.renderShopChips();
  }

  renderShopChips() {
    const s = this.shop;
    document.querySelectorAll('#gv-cats [data-act="shop-cat"]').forEach((b) => b.classList.toggle('active', (b.getAttribute('data-cat') || '') === s.cat));
    document.querySelectorAll('#gv-sorts [data-act="shop-sort"]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-sort') === s.sort));
    document.querySelectorAll('#gv-owns [data-act="shop-own"]').forEach((b) => b.classList.toggle('active', (b.getAttribute('data-own') || '') === s.own));
  }

  buyPart(id) {
    const p = PartsDB.get(id);
    if (!p) return;
    const g = this.ensure();
    if (g.owned.includes(id)) return;
    if (this.game.save.coins < p.price) { this.toast('Не хватает монет'); return; }
    this.confirmModal('Купить деталь?',
      '<div class="gv-buycard"><div class="gv-buycard-ico">' + partSVG(p, 56) + '</div><div><b>' + esc(p.name) + '</b><br>' + esc(p.catName) + ' · ' + p.rarityName + '<br><br>Цена: <b>' + p.price + '</b> монет.<br><span class="gv-dim">Деталь появится в гараже, ставить можно без ограничений.</span></div></div>',
      [
        { label: 'Отмена' },
        {
          label: 'Купить за ' + p.price, primary: true, onClick: () => {
            const gg = this.ensure();
            if (gg.owned.includes(id)) return;
            if (this.game.save.coins < p.price) { this.toast('Не хватает монет'); return; }
            this.game.save.coins -= p.price;
            gg.owned.push(id);
            this.game.save.saveNow();
            this.sfx('toast');
            this.refreshCoins();
            this.toast(p.name + ' куплена!');
            this.renderShopList();
          }
        }
      ]);
  }

  /* ---------- WORLDS TAB ---------- */
  renderWorlds() {
    const body = document.getElementById('garage-body');
    if (!body) return;
    const g = this.ensure();
    const PER = 12;
    const pages = Math.ceil(WorldDB.total / PER);
    if (this.worldPage < 0 || this.worldPage >= pages) this.worldPage = Math.max(0, Math.min(pages - 1, Math.floor(g.currentWorld / PER)));
    const start = this.worldPage * PER;
    let rows = '';
    for (let i = start; i < Math.min(WorldDB.total, start + PER); i++) {
      const w = WorldDB.worlds[i];
      const unlocked = WorldDB.isUnlocked(g, i);
      const done1 = WorldDB.levelDone(g, i, 1);
      const done2 = WorldDB.levelDone(g, i, 2);
      const done3 = WorldDB.levelDone(g, i, 3);
      const cur = g.currentWorld === i;
      let lvls = '';
      for (let l = 1; l <= 3; l++) {
        const done = WorldDB.levelDone(g, i, l);
        const dis = !unlocked || (l > 1 && !WorldDB.levelDone(g, i, l - 1));
        lvls += '<button class="gv-lvl' + (done ? ' done' : '') + '" data-act="wlevel" data-w="' + i + '" data-l="' + l + '"' + (dis ? ' disabled' : '') + '>' + (done ? uiIcon('check', 12) + ' ' : '') + 'Ур. ' + l + '</button>';
      }
      const curTag = cur ? ' <span class="gv-cur-tag">' + uiIcon('star', 11) + ' выбран</span>' : '';
      rows += '<div class="gv-world' + (unlocked ? '' : ' locked') + '">' +
        '<div class="top">' +
          '<div class="wn"><span class="gv-theme-dot" style="background:' + w.theme.accent + '"></span>' + esc(w.name) + '<small>' + esc(w.theme.name) + ' · сложность ' + w.difficulty + ' · награда ' + w.reward + ' · хейтеров: ' + haterCount(w, 1) + '+</small>' + curTag + '</div>' +
          '<div class="wd">' + (unlocked ? '' : '<span class="gv-lock">' + uiIcon('lock', 13) + ' Пройди предыдущий мир (ур. 1)</span>') + '</div>' +
        '</div>' +
        '<div class="gv-levels">' + lvls + '</div>' +
      '</div>';
    }
    body.innerHTML =
      '<div class="gv-label">Миры (' + WorldDB.total + ') · открыто: ' + WorldDB.worlds.filter((w, i) => WorldDB.isUnlocked(g, i)).length + ' · цель: разбей всех хейтеров и доедь до финиша</div>' +
      '<div class="gv-worlds">' + rows + '</div>' +
      '<div class="gv-pager">' +
        '<button class="gv-btn" data-act="wpage" data-dir="-1"' + (this.worldPage <= 0 ? ' disabled' : '') + '>‹ Назад</button>' +
        '<span>Стр. ' + (this.worldPage + 1) + ' / ' + pages + '</span>' +
        '<button class="gv-btn" data-act="wpage" data-dir="1"' + (this.worldPage >= pages - 1 ? ' disabled' : '') + '>Вперёд ›</button>' +
      '</div>';
  }

  /* ---------- EVENTS ---------- */
  onBodyClick(e) {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const act = b.getAttribute('data-act');
    const g = this.ensure();
    if (act === 'palette-select') {
      this.tool = 'select';
      this.paletteId = null;
      this.sfx('select');
      this.renderBuild();
    } else if (act === 'palette-part') {
      const id = b.getAttribute('data-id');
      this.tool = 'place';
      this.paletteId = id;
      this.sfx('select');
      this.renderBuild();
    } else if (act === 'tool-rotate') {
      this.rotateSelected();
    } else if (act === 'tool-dup') {
      this.dupSelected();
    } else if (act === 'tool-del') {
      this.delSelected();
    } else if (act === 'undo') {
      this.doUndo();
    } else if (act === 'redo') {
      this.doRedo();
    } else if (act === 'veh-new') {
      this.newVehicle();
    } else if (act === 'veh-rename') {
      const v = this.cur();
      this.promptModal('Название машины', v.name, (name) => {
        if (!name) return;
        v.name = name.slice(0, 28);
        this.save();
        this.game.save.saveNow();
        this.renderBuild();
      });
    } else if (act === 'veh-dup') {
      const g2 = this.ensure();
      const src = this.cur();
      const nv = { id: uid(), name: (src.name || 'Тачка').slice(0, 24) + ' (копия)', parts: JSON.parse(JSON.stringify(src.parts)), launches: src.launches, maxLaunches: 5, created: Date.now() };
      g2.vehicles.push(nv);
      g2.selected = nv.id;
      this.resetEditor();
      this.game.save.saveNow();
      this.toast('Машина скопирована');
      this.renderBuild();
    } else if (act === 'veh-del') {
      const g2 = this.ensure();
      if (g2.vehicles.length <= 1) { this.toast('Нельзя удалить последнюю машину'); return; }
      const v = this.cur();
      this.confirmModal('Удалить машину?', 'Машина «' + esc(v.name) + '» будет удалена вместе с деталями.', [
        { label: 'Отмена' },
        {
          label: 'Удалить', warn: true, onClick: () => {
            const gg = this.ensure();
            if (gg.vehicles.length <= 1) return;
            gg.vehicles = gg.vehicles.filter((x) => x.id !== v.id);
            gg.selected = gg.vehicles[0].id;
            this.resetEditor();
            this.game.save.saveNow();
            this.renderBuild();
          }
        }
      ]);
    } else if (act === 'launch') {
      this.launchFlow();
    } else if (act === 'repair') {
      const v = this.cur();
      const cost = 150 + v.parts.length * 15;
      if (v.launches >= v.maxLaunches) return;
      if (this.game.save.coins < cost) { this.toast('Не хватает монет на ремонт'); return; }
      this.confirmModal('Починить машину?', 'Полный ремонт: попытки ' + v.launches + ' → 5.<br>Стоимость: <b>' + cost + '</b> монет.', [
        { label: 'Отмена' },
        {
          label: 'Починить', primary: true, onClick: () => {
            const vv = this.cur();
            const c = 150 + vv.parts.length * 15;
            if (this.game.save.coins < c) { this.toast('Не хватает монет'); return; }
            this.game.save.coins -= c;
            vv.launches = vv.maxLaunches;
            this.game.save.saveNow();
            this.refreshCoins();
            this.toast('Машина починена: 5/5 попыток');
            this.renderBuild();
          }
        }
      ]);
    } else if (act === 'shop-cat') {
      this.shop.cat = b.getAttribute('data-cat') || '';
      this.shop.limit = 24;
      this.sfx('select');
      this.renderShopList();
    } else if (act === 'shop-sort') {
      this.shop.sort = b.getAttribute('data-sort') || 'price';
      this.shop.limit = 24;
      this.sfx('select');
      this.renderShopList();
    } else if (act === 'shop-own') {
      this.shop.own = b.getAttribute('data-own') || '';
      this.shop.limit = 24;
      this.sfx('select');
      this.renderShopList();
    } else if (act === 'buy') {
      this.buyPart(b.getAttribute('data-id'));
    } else if (act === 'more') {
      this.shop.limit += 24;
      this.renderShopList();
    } else if (act === 'wpage') {
      this.worldPage += parseInt(b.getAttribute('data-dir'), 10) || 0;
      this.renderWorlds();
    } else if (act === 'wlevel') {
      const wi = parseInt(b.getAttribute('data-w'), 10);
      const lv = parseInt(b.getAttribute('data-l'), 10);
      const w = WorldDB.get(wi);
      if (!w || !WorldDB.isUnlocked(g, wi)) { this.toast('Мир ещё закрыт'); return; }
      if (lv > 1 && !WorldDB.levelDone(g, wi, lv - 1)) { this.toast('Сначала пройди предыдущий уровень'); return; }
      g.currentWorld = wi;
      g.currentLevel = lv;
      this.game.save.saveNow();
      this.launchFlow(true);
    }
  }

  onBodyChange(e) {
    const t = e.target;
    if (t.id === 'gv-vehicle') {
      const g = this.ensure();
      g.selected = t.value;
      this.resetEditor();
      this.game.save.saveNow();
      this.renderBuild();
    }
  }

  onBodyInput(e) {
    const t = e.target;
    if (t.id === 'gv-search') {
      this.shop.q = t.value;
      this.shop.limit = 24;
      this.renderShopList();
    }
  }

  resetEditor() {
    this.sel = null;
    this.drag = null;
    this.undoStack = [];
    this.redoStack = [];
  }

  newVehicle() {
    const g = this.ensure();
    const v = { id: uid(), name: 'Тачка ' + (g.vehicles.length + 1), parts: [], launches: 5, maxLaunches: 5, created: Date.now() };
    g.vehicles.push(v);
    g.selected = v.id;
    this.resetEditor();
    this.game.save.saveNow();
    this.toast('Создана новая машина');
    this.renderBuild();
  }

  /* ---------- LAUNCH FLOW ---------- */
  launchFlow(skipConfirm) {
    const v = this.cur();
    const g = this.ensure();
    const vs = analyzeVehicle(v);
    if (!vs) { this.toast('Сначала поставь детали на машину'); return; }
    if (!skipConfirm && !vs.canMove) {
      this.confirmModal('Машина не поедет?', 'Нет колёс с двигателем, тяги или подъёмных деталей — машина останется на месте. Всё равно запустить?', [
        { label: 'Отмена' },
        { label: 'Запустить', primary: true, onClick: () => this.doLaunch() }
      ]);
      return;
    }
    this.doLaunch();
  }

  doLaunch() {
    const g = this.ensure();
    const save = this.game.save;
    const v = this.cur();
    if (!analyzeVehicle(v)) { this.toast('Машина пустая'); return; }
    if (!WorldDB.isUnlocked(g, g.currentWorld)) { g.currentWorld = 0; g.currentLevel = 1; }
    if (g.currentLevel > 1 && !WorldDB.levelDone(g, g.currentWorld, g.currentLevel - 1)) g.currentLevel = 1;
    if (g.currentLevel < 1 || g.currentLevel > 3) g.currentLevel = 1;
    if (v.launches <= 0) { this.askRepair(() => this.doLaunch()); return; }
    if (this.launch) return;
    v.launches -= 1;
    g.stats.launches = (g.stats.launches || 0) + 1;
    save.saveNow();
    this.refreshCoins();
    this.startSim();
  }

  startSim() {
    const g = this.ensure();
    const save = this.game.save;
    const v = this.cur();
    const world = WorldDB.get(g.currentWorld) || WorldDB.worlds[0];
    const lvl = g.currentLevel;
    let settled = false;
    this.launch = startLaunch({
      vehicle: v,
      world,
      level: lvl,
      onFinish: (res) => {
        if (settled) return;
        settled = true;
        const gg = this.ensure();
        if (res.win) {
          gg.stats.wins = (gg.stats.wins || 0) + 1;
          save.coins += res.reward;
          gg.completed[world.i] = (gg.completed[world.i] || 0) | (1 << (lvl - 1));
          if (lvl < world.levels) {
            gg.currentLevel = lvl + 1;
          } else {
            const next = world.i + 1;
            if (WorldDB.get(next) && WorldDB.isUnlocked(gg, next)) {
              gg.currentWorld = next;
              gg.currentLevel = 1;
            }
          }
        } else if (res.reason !== 'exit') {
          gg.stats.crashes = (gg.stats.crashes || 0) + 1;
        }
        save.saveNow();
        this.refreshCoins();
      },
      onAbort: () => {
        if (settled) return;
        settled = true;
        v.launches = Math.min(v.maxLaunches, v.launches + 1);
        const gg = this.ensure();
        gg.stats.launches = Math.max(0, (gg.stats.launches || 0) - 1);
        save.saveNow();
        this.launch = null;
        this.refreshCoins();
        this.render();
      },
      onClose: (action) => {
        this.launch = null;
        if (action === 'retry') {
          this.render();
          this.doLaunch();
        } else {
          this.worldPage = Math.floor(this.ensure().currentWorld / 12);
          this.render();
        }
      }
    });
    if (!this.launch) {
      v.launches = Math.min(v.maxLaunches, v.launches + 1);
      save.saveNow();
      this.toast('Не удалось запустить');
    }
  }

  askRepair(onOk) {
    const v = this.cur();
    const cost = 150 + v.parts.length * 15;
    const coins = this.game.save.coins;
    if (coins < cost) {
      this.confirmModal('Попытки кончились', 'Ремонт стоит <b>' + cost + '</b> монет, а у тебя только <b>' + coins + '</b>.<br>Купи детали или заработай монеты в бою.', [
        { label: 'В гараж' },
        { label: 'В магазин деталей', primary: true, onClick: () => this.switchTab('shop') }
      ]);
      return;
    }
    this.confirmModal('Попытки кончились', 'Попыток: 0/5. Починить машину за <b>' + cost + '</b> монет и получить 5 попыток?', [
      { label: 'Отмена' },
      {
        label: 'Починить и запустить', primary: true, onClick: () => {
          const vv = this.cur();
          const c = 150 + vv.parts.length * 15;
          if (this.game.save.coins < c) { this.toast('Не хватает монет'); return; }
          this.game.save.coins -= c;
          vv.launches = vv.maxLaunches;
          this.game.save.saveNow();
          this.refreshCoins();
          onOk();
        }
      }
    ]);
  }

  /* ---------- MODALS ---------- */
  confirmModal(title, bodyHtml, actions) {
    this.closeModal();
    const wrap = document.createElement('div');
    wrap.id = 'gv-modal';
    const box = document.createElement('div');
    box.className = 'box';
    const t = document.createElement('div');
    t.className = 'mt';
    t.textContent = title;
    const b = document.createElement('div');
    b.className = 'mb';
    b.innerHTML = bodyHtml;
    const a = document.createElement('div');
    a.className = 'ma';
    for (const act of actions || []) {
      const btn = document.createElement('button');
      btn.className = 'gv-btn' + (act.primary ? ' primary' : '') + (act.warn ? ' warn' : '');
      btn.textContent = act.label;
      btn.addEventListener('click', () => {
        this.closeModal();
        if (act.onClick) act.onClick();
      });
      a.appendChild(btn);
    }
    box.appendChild(t); box.appendChild(b); box.appendChild(a);
    wrap.appendChild(box);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) this.closeModal(); });
    document.body.appendChild(wrap);
    this._modal = wrap;
  }

  promptModal(title, value, onOk) {
    this.closeModal();
    const wrap = document.createElement('div');
    wrap.id = 'gv-modal';
    const box = document.createElement('div');
    box.className = 'box';
    box.innerHTML = '<div class="mt">' + esc(title) + '</div>' +
      '<div class="mb"><input id="gv-prompt-in" class="gv-input" style="width:100%;box-sizing:border-box" maxlength="28" value="' + esc(value || '') + '"></div>' +
      '<div class="ma"><button class="gv-btn" data-x="cancel">Отмена</button><button class="gv-btn primary" data-x="ok">OK</button></div>';
    wrap.appendChild(box);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) this.closeModal(); });
    document.body.appendChild(wrap);
    this._modal = wrap;
    const input = wrap.querySelector('#gv-prompt-in');
    wrap.querySelector('[data-x="cancel"]').addEventListener('click', () => this.closeModal());
    wrap.querySelector('[data-x="ok"]').addEventListener('click', () => {
      const val = input.value.trim();
      this.closeModal();
      onOk(val);
    });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); wrap.querySelector('[data-x="ok"]').click(); } });
    setTimeout(() => { try { input.focus(); input.select(); } catch (e) {} }, 30);
  }

  closeModal() {
    if (this._modal) {
      try { this._modal.remove(); } catch (e) {}
      this._modal = null;
    }
    const m = document.getElementById('gv-modal');
    if (m) m.remove();
  }
}
