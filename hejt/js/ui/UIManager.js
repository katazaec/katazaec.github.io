import { UPGRADES, POTIONS } from '../config/shop.js?v=20261218m';
import { COMPANIONS, companionLevelCost, companionStats } from '../config/companions.js?v=20261218m';
import { WEAPONS } from '../config/weapons.js?v=20261218m';
import { WORLDS, worldUnlockCost } from '../config/worlds.js?v=20261218m';
import { SPRITE_KEYS, SPRITE_DEFS } from '../core/assets.js?v=20261218m';

const $ = (id) => document.getElementById(id);

export class UIManager {
  constructor(game) {
    this.game = game;
    this.screens = {
      loading: $('scr-loading'),
      menu: $('scr-menu'),
      shop: $('scr-shop'),
      map: $('scr-map'),
      weapons: $('scr-weapons'),
      customize: $('scr-customize'),
      pause: $('scr-pause'),
      victory: $('scr-victory'),
      defeat: $('scr-defeat')
    };
    this.hud = $('hud');
    this.toastBox = $('toast-container');
    this._bind();
  }

  _bind() {
    const g = this.game;
    $('menu-play').addEventListener('click', () => g.openMap());
    $('menu-shop').addEventListener('click', () => g.openShop());
    $('menu-weapons').addEventListener('click', () => g.openWeapons());
    $('menu-customize').addEventListener('click', () => g.openCustomize());
    $('menu-map').addEventListener('click', () => g.openMap());

    $('shop-back').addEventListener('click', () => g.backToMenu());
    $('map-back').addEventListener('click', () => g.backToMenu());
    $('weapons-back').addEventListener('click', () => g.backToMenu());
    $('customize-back').addEventListener('click', () => g.backToMenu());

    $('music-toggle').addEventListener('click', () => { g.audio.toggleMusic(); this.syncMusic(); });
    $('pause-music').addEventListener('click', () => { g.audio.toggleMusic(); this.syncMusic(); });
    this.syncMusic();

    $('btn-pause').addEventListener('click', () => g.pause());
    $('pause-resume').addEventListener('click', () => g.resume());
    $('pause-menu').addEventListener('click', () => g.quitToMenu());

    $('victory-next').addEventListener('click', () => g.nextWorld());
    $('victory-menu').addEventListener('click', () => g.quitToMenu());
    $('defeat-retry').addEventListener('click', () => g.retryWorld());
    $('defeat-menu').addEventListener('click', () => g.quitToMenu());

    $('shop-body').addEventListener('click', (e) => this._shopClick(e));
    $('map-body').addEventListener('click', (e) => this._mapClick(e));
    $('weapons-body').addEventListener('click', (e) => this._weaponClick(e));
    $('customize-body').addEventListener('click', (e) => this._customizeClick(e));
    $('customize-body').addEventListener('change', (e) => this._customizeChange(e));

    $('hud-coins').addEventListener('click', () => {});
  }

  group(action) {
    try { this.game.audio.play('select'); } catch (e) {}
    return action;
  }

  syncMusic() {
    const on = !!this.game.audio.musicOn;
    const st = $('music-toggle-state');
    if (st) st.textContent = on ? 'Вкл' : 'Выкл';
    const mt = $('music-toggle');
    if (mt) mt.classList.toggle('off', !on);
    const pm = $('pause-music');
    if (pm) pm.textContent = 'Музыка: ' + (on ? 'вкл' : 'выкл');
  }

  show(name) {
    if (name === 'menu' || name === 'pause') this.syncMusic();
    for (const key in this.screens) {
      const el = this.screens[key];
      if (!el) continue;
      el.classList.toggle('active', key === name || (name === 'map' && key === 'menu'));
    }
    const inGame = name === 'game';
    this.hud.classList.toggle('visible', inGame);
  }

  hideAll() {
    for (const key in this.screens) {
      if (this.screens[key]) this.screens[key].classList.remove('active');
    }
    this.hud.classList.remove('visible');
  }

  refreshMenu() {
    $('menu-coins').textContent = this.game.save.coins;
    $('menu-level').textContent = this.game.save.player.level;
  }

  updateHUD() {
    const p = this.game.player;
    if (!p) return;
    const hpRatio = Math.max(0, p.hp / p.maxHp);
    $('hud-hp-fill').style.width = (hpRatio * 100).toFixed(1) + '%';
    $('hud-hp-text').textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
    $('hud-level').textContent = `Ур. ${p.level}`;
    const xpRatio = Math.max(0, Math.min(1, p.xp / p.xpToNext));
    $('hud-xp-fill').style.width = (xpRatio * 100).toFixed(1) + '%';
    $('hud-coins').textContent = this.game.sessionCoins + ' монет';
    $('hud-wave').textContent = `Мир ${this.game.worldIndex + 1} · Волна ${this.game.currentWave} / 5`;
    this.updatePotionSlots();
    this.updateBossBar();
  }

  updatePotionSlots() {
    const counts = this.game.save.potions;
    document.querySelectorAll('.potion-slot').forEach((slot) => {
      const id = slot.getAttribute('data-potion-id');
      const idx = parseInt(slot.getAttribute('data-potion'), 10);
      const n = counts[id] || 0;
      const badge = slot.querySelector('.potion-count');
      if (badge) badge.textContent = n;
      slot.classList.toggle('empty', n <= 0);
      slot.setAttribute('title', `${slot.getAttribute('data-name')} · ${n}`);
    });
  }

  updateBossBar() {
    const bar = $('boss-bar');
    const boss = this.game.activeBoss;
    if (!boss || boss.dead) {
      bar.classList.remove('visible');
      return;
    }
    bar.classList.add('visible');
    this.game.activeBoss = boss;
    const ratio = Math.max(0, boss.hp / boss.maxHp);
    $('boss-fill').style.width = (ratio * 100).toFixed(1) + '%';
    $('boss-name').textContent = this.game.currentBossName || 'БОСС';
  }

  toast(text, ms = 2200) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    this.toastBox.appendChild(el);
    try { this.game.audio.play('toast'); } catch (e) {}
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 400);
    }, ms);
  }

  renderShop() {
    const save = this.game.save;
    const parts = [];
    parts.push('<h2 class="section-title">Улучшения</h2><div class="grid">');
    for (const u of UPGRADES) {
      const lvl = save.upgrades[u.id] || 0;
      const maxed = lvl >= u.maxLevel;
      const cost = maxed ? 0 : u.cost(lvl);
      const can = !maxed && save.coins >= cost;
      parts.push(`
        <div class="card">
          <div class="card-icon">${u.icon}</div>
          <div class="card-body">
            <div class="card-title">${u.name} <span class="lvl">Ур. ${lvl}/${u.maxLevel}</span></div>
            <div class="card-desc">${u.desc}</div>
            <div class="card-value">${u.valueLabel(lvl)}</div>
          </div>
          <button class="buy-btn" data-buy-upgrade="${u.id}" ${maxed || !can ? 'disabled' : ''}>
            ${maxed ? 'МАКС' : cost + ' монет'}
          </button>
        </div>`);
    }
    parts.push('</div>');

    parts.push('<h2 class="section-title">Зелья</h2><div class="grid">');
    for (const p of POTIONS) {
      const have = save.potions[p.id] || 0;
      const can = save.coins >= p.price;
      parts.push(`
        <div class="card">
          <div class="card-icon" style="color:${p.color}">◆</div>
          <div class="card-body">
            <div class="card-title">${p.name} <span class="lvl">x${have}</span></div>
            <div class="card-desc">${p.desc}</div>
          </div>
          <button class="buy-btn" data-buy-potion="${p.id}" ${!can ? 'disabled' : ''}>${p.price} монет</button>
        </div>`);
    }
    parts.push('</div>');

    parts.push('<h2 class="section-title">Помощники</h2><div class="grid">');
    for (const c of COMPANIONS) {
      const st = save.companions[c.id] || { owned: false, level: 1 };
      let btn;
      if (!st.owned) {
        btn = `<button class="buy-btn" data-buy-companion="${c.id}" ${save.coins < c.cost ? 'disabled' : ''}>${c.cost} монет</button>`;
      } else if (st.level >= 25) {
        btn = `<button class="buy-btn" disabled>МАКС</button>`;
      } else {
        const cost = companionLevelCost(st.level);
        btn = `<button class="buy-btn" data-level-companion="${c.id}" ${save.coins < cost ? 'disabled' : ''}>Ур. ${st.level + 1} · ${cost}</button>`;
      }
      parts.push(`
        <div class="card">
          <div class="card-portrait"><img src="${this.spriteSrc(c.sprite)}" alt=""></div>
          <div class="card-body">
            <div class="card-title">${c.name} ${st.owned ? `<span class="lvl">Ур. ${st.level}/25</span>` : '<span class="lvl">не куплен</span>'}</div>
            <div class="card-desc">${c.role}</div>
            <div class="card-value" style="color:${c.color}">${c.debuff && c.debuff.label ? 'Дебафф: ' + c.debuff.label : (companionStats(c, st.level).meowStun ? 'Мяв: оглушение ' + Math.round(companionStats(c, st.level).meowStun * 10) / 10 + 'с' : 'Урон: ' + companionStats(c, st.level).damage)}</div>
          </div>
          ${btn}
        </div>`);
    }
    parts.push('</div>');
    $('shop-body').innerHTML = parts.join('');
    $('shop-coins').textContent = save.coins + ' монет';
  }

  _shopClick(e) {
    const b = e.target.closest('button');
    if (!b) return;
    const g = this.game;
    if (b.dataset.buyUpgrade) g.buyUpgrade(b.dataset.buyUpgrade);
    else if (b.dataset.buyPotion) g.buyPotion(b.dataset.buyPotion);
    else if (b.dataset.buyCompanion) g.buyCompanion(b.dataset.buyCompanion);
    else if (b.dataset.levelCompanion) g.levelCompanion(b.dataset.levelCompanion);
  }

  renderMap() {
    const save = this.game.save;
    const parts = ['<div class="map-grid">'];
    WORLDS.forEach((w, i) => {
      const unlocked = i < save.worldsUnlocked;
      const cost = worldUnlockCost(i);
      parts.push(`
        <div class="world-card ${unlocked ? '' : 'locked'}" style="--accent:${w.accent}">
          <div class="world-num">${w.short}</div>
          <div class="world-name">${w.name}</div>
          <div class="world-boss">Босс: ${w.boss.name}</div>
          ${unlocked
            ? `<button class="play-btn" data-world="${i}">В БОЙ</button>`
            : `<button class="play-btn unlock" data-unlock-world="${i}" ${save.coins < cost ? 'disabled' : ''}>Открыть · ${cost}</button>`}
        </div>`);
    });
    parts.push('</div>');
    $('map-body').innerHTML = parts.join('');
    $('map-coins').textContent = save.coins + ' монет';
  }

  _mapClick(e) {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.world !== undefined) this.game.startWorld(parseInt(b.dataset.world, 10));
    else if (b.dataset.unlockWorld !== undefined) this.game.unlockWorld(parseInt(b.dataset.unlockWorld, 10));
  }

  renderWeapons() {
    const save = this.game.save;
    const parts = ['<div class="weapon-grid">'];
    const tiers = ['Мусор', 'Уличное', 'Огнестрельное', 'Божественное'];
    for (let tier = 0; tier < 4; tier++) {
      parts.push(`<h2 class="section-title">${tiers[tier]}</h2>`);
      for (const w of WEAPONS.filter((x) => x.tier === tier)) {
        const owned = save.player.ownedWeapons.includes(w.id);
        const equipped = save.player.weaponId === w.id;
        let action;
        if (equipped) action = `<button class="buy-btn" disabled>В РУКАХ</button>`;
        else if (owned) action = `<button class="buy-btn equip" data-equip-weapon="${w.id}">Взять</button>`;
        else action = `<button class="buy-btn" data-buy-weapon="${w.id}" ${save.coins < w.price ? 'disabled' : ''}>${w.price}</button>`;
        parts.push(`
          <div class="weapon-card ${equipped ? 'equipped' : ''}">
            <div class="weapon-dot" style="background:${w.color}"></div>
            <div class="weapon-name">${w.name}</div>
            <div class="weapon-stats">Урон ${w.damage} · Скор. ${w.attackSpeed.toFixed(1)}${w.type === 'ranged' ? ' · Дальн.' : ''}</div>
            ${action}
          </div>`);
      }
    }
    parts.push('</div>');
    $('weapons-body').innerHTML = parts.join('');
    $('weapons-coins').textContent = save.coins + ' монет';
  }

  _weaponClick(e) {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.equipWeapon) this.game.equipWeapon(b.dataset.equipWeapon);
    else if (b.dataset.buyWeapon) this.game.buyWeapon(b.dataset.buyWeapon);
  }

  spriteSrc(key) {
    const img = this.game.assets.images[key];
    if (!img) return '';
    if (typeof img.toDataURL === 'function') return img.toDataURL();
    return img.src || '';
  }

  renderCustomize() {
    const parts = ['<p class="hint">Загрузите свой спрайт для любого персонажа. Изображение сожмётся до 256×256.</p><div class="sprite-grid">'];
    for (const key of SPRITE_KEYS) {
      const def = SPRITE_DEFS[key];
      const custom = this.game.assets.hasCustom(key);
      parts.push(`
        <div class="sprite-card">
          <div class="sprite-preview"><img src="${this.spriteSrc(key)}" alt=""></div>
          <div class="sprite-name">${key}</div>
          <div class="sprite-actions">
            <label class="upload-btn">Загрузить<input type="file" accept="image/*" data-sprite="${key}" hidden></label>
            <button class="reset-btn" data-reset-sprite="${key}" ${custom ? '' : 'disabled'}>Сброс</button>
          </div>
        </div>`);
    }
    parts.push('</div>');
    $('customize-body').innerHTML = parts.join('');
  }

  async _customizeChange(e) {
    const input = e.target.closest('input[type="file"]');
    if (!input) return;
    const key = input.dataset.sprite;
    const file = input.files && input.files[0];
    if (!file) return;
    await this.game.assets.setCustom(key, file);
    this.game.ui.toast('Спрайт обновлён: ' + key);
    this.renderCustomize();
    this.game.save.saveDebounced();
  }

  _customizeClick(e) {
    const b = e.target.closest('button[data-reset-sprite]');
    if (!b) return;
    const key = b.dataset.resetSprite;
    this.game.assets.resetCustom(key);
    this.game.assets.loadOne(key).then((img) => {
      if (img) this.game.assets.images[key] = img;
      this.renderCustomize();
    });
  }

  showVictory(stats) {
    $('victory-title').textContent = stats.worldName;
    $('victory-stats').innerHTML = `
      <div>Убито хейтеров: <b>${stats.kills}</b></div>
      <div>Собрано монет: <b>${stats.coins}</b></div>
      <div>Время: <b>${stats.time}s</b></div>`;
    const nextExists = stats.worldIndex < WORLDS.length - 1;
    $('victory-next').style.display = nextExists ? '' : 'none';
    this.show('victory');
  }

  showDefeat(stats) {
    $('defeat-stats').innerHTML = `
      <div>Дошёл до: <b>Мир ${stats.worldIndex + 1}, волна ${stats.wave}</b></div>
      <div>Убито: <b>${stats.kills}</b></div>
      <div>Монет сохранено: <b>${stats.coins}</b></div>`;
    this.show('defeat');
  }
}
