// Kotoz Cloud (Supabase): регистрация по почте + облачный сейв + лидерборд + журнал входов.
// Грузит игру после того, как облачный сейв подтянут, чтобы прогресс не потерялся.
(function () {
  'use strict';

  var SAVE_KEY = 'catbunny_save_v1';
  var META_KEY = 'kotoz_cloud_meta_v1';
  var NICK_KEY = 'kotoz_nick_v1';
  var VISIT_TS_KEY = 'kotoz_visit_ts_v1';
  var VISIT_EVERY_MS = 30 * 60 * 1000;
  var SB_CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

  var ctx = null;            // { client, uid }
  var lastPushedJson = '';
  var syncTimer = null;
  var pollTimer = null;
  var booted = false;

  function containerKey() {
    return 'pillowfort:storage:v1:' + (window.location && window.location.pathname || 'default');
  }

  function readJson(key) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeJson(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function readContainer() {
    var c = readJson(containerKey());
    return c && typeof c === 'object' && !Array.isArray(c) ? c : {};
  }

  function getLocalSave() {
    var c = readContainer();
    if (c[SAVE_KEY] && typeof c[SAVE_KEY] === 'object') return c[SAVE_KEY];
    var direct = readJson(SAVE_KEY);
    return direct && typeof direct === 'object' ? direct : null;
  }

  function setLocalSave(save) {
    var c = readContainer();
    c[SAVE_KEY] = save;
    writeJson(containerKey(), c);
    writeJson(SAVE_KEY, save);
  }

  function readMeta() {
    var m = readJson(META_KEY);
    return m && typeof m === 'object' ? m : { updatedAt: 0 };
  }

  function writeMeta(ts) {
    writeJson(META_KEY, { updatedAt: ts || Date.now() });
  }

  function nick() {
    var n = '';
    try { n = window.localStorage.getItem(NICK_KEY) || ''; } catch (e) {}
    if (n && n.trim()) return n.trim().slice(0, 24);
    var uid = ctx && ctx.uid ? ctx.uid : 'guest';
    return 'Котозаяц-' + uid.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4);
  }

  function saveNick(n) {
    var clean = String(n || '').trim().slice(0, 24);
    try { window.localStorage.setItem(NICK_KEY, clean); } catch (e) {}
    if (ctx && ctx.uid) {
      var s = getLocalSave() || {};
      pushLeaderboard(s, Date.now()).catch(function () {});
    }
  }

  // ---------- Supabase ----------

  async function initSupabase() {
    var cfg = window.KOTOZ_SUPABASE || {};
    if (!cfg.url || !cfg.anonKey) return null;

    var mod = await import(SB_CDN);
    var createClient = mod.createClient || (mod.default && mod.default.createClient);
    if (!createClient) throw new Error('supabase-js не загрузился');

    var client = createClient(cfg.url, cfg.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });

    var session = null;
    try {
      var res = await client.auth.getSession();
      session = res && res.data ? res.data.session : null;
    } catch (e) {}

    // анонимный вход убран: облако требует регистрацию
    if (session && session.user && session.user.is_anonymous) {
      try { await client.auth.signOut(); } catch (e) {}
      session = null;
    }

    return {
      client: client,
      uid: session && session.user ? session.user.id : null,
      session: session || null
    };
  }

  async function fetchCloudSave() {
    var res = await ctx.client
      .from('saves')
      .select('save,best_altitude,level,coins,name,updated_at')
      .eq('uid', ctx.uid)
      .maybeSingle();
    if (res.error) throw res.error;
    return res.data || null;
  }

  async function pushSave(save) {
    if (!ctx || !ctx.uid || !save) return;
    var nowIso = new Date().toISOString();
    var ts = Date.now();
    var payload = {
      uid: ctx.uid,
      save: save,
      best_altitude: Number(save.bestAltitude) || 0,
      level: Number(save.level) || 1,
      coins: Number(save.coins) || 0,
      name: nick(),
      updated_at: nowIso
    };
    var res = await ctx.client.from('saves').upsert(payload, { onConflict: 'uid' });
    if (res.error) throw res.error;
    await pushLeaderboard(save, ts);
    try {
      await pushProfile({
        name: payload.name,
        best_altitude: payload.best_altitude,
        level: payload.level,
        coins: payload.coins
      });
    } catch (e) {
      console.warn('[cloud] не удалось обновить профиль:', e);
    }
    writeMeta(ts);
    lastPushedJson = JSON.stringify(save);
  }

  async function pushProfile(p) {
    if (!ctx || !ctx.uid) return;
    var res = await ctx.client.from('profiles').upsert({
      uid: ctx.uid,
      name: p && p.name != null ? String(p.name).slice(0, 24) : nick(),
      best_altitude: Number(p && p.best_altitude) || 0,
      level: Number(p && p.level) || 1,
      coins: Number(p && p.coins) || 0,
      updated_at: new Date().toISOString()
    }, { onConflict: 'uid' });
    if (res.error) throw res.error;
  }

  async function syncProfileFromLocal() {
    if (!ctx || !ctx.uid) return;
    var save = getLocalSave();
    if (!save) return;
    try {
      await pushProfile({
        name: nick(),
        best_altitude: Number(save.bestAltitude) || 0,
        level: Number(save.level) || 1,
        coins: Number(save.coins) || 0
      });
    } catch (e) {
      console.warn('[cloud] профиль:', e);
    }
  }

  async function pushLeaderboard(save, ts) {
    if (!ctx || !ctx.uid) return;
    var payload = {
      uid: ctx.uid,
      name: nick(),
      best_altitude: Number(save && save.bestAltitude) || 0,
      level: Number(save && save.level) || 1,
      updated_at: new Date(ts || Date.now()).toISOString()
    };
    var res = await ctx.client.from('leaderboard').upsert(payload, { onConflict: 'uid' });
    if (res.error) throw res.error;
  }

  function shouldLogVisit() {
    try {
      var last = Number(window.localStorage.getItem(VISIT_TS_KEY) || 0);
      if (Date.now() - last > VISIT_EVERY_MS) {
        window.localStorage.setItem(VISIT_TS_KEY, String(Date.now()));
        return true;
      }
    } catch (e) {
      return true;
    }
    return false;
  }

  async function logVisit(event) {
    if (!ctx || !ctx.uid) return;
    try {
      await ctx.client.from('visits').insert({
        uid: ctx.uid,
        name: nick(),
        email: userEmail(),
        event: event || 'login'
      });
    } catch (e) {
      console.warn('[cloud] журнал входов:', e);
    }
  }

  async function hydrate(opts) {
    if (!ctx || !ctx.uid) return;
    var preferCloud = !!(opts && opts.preferCloud);
    var cloud = null;
    try {
      cloud = await fetchCloudSave();
    } catch (e) {
      console.warn('[cloud] не удалось прочитать облачный сейв:', e);
      return;
    }
    var local = getLocalSave();
    var meta = readMeta();

    if (cloud && cloud.name) {
      try {
        if (preferCloud || !window.localStorage.getItem(NICK_KEY)) {
          window.localStorage.setItem(NICK_KEY, String(cloud.name).slice(0, 24));
        }
      } catch (e) {}
    }

    if (cloud && cloud.save) {
      if (!local || preferCloud) {
        setLocalSave(cloud.save);
        writeMeta(cloud.updated_at ? Date.parse(cloud.updated_at) : 0);
        lastPushedJson = JSON.stringify(cloud.save);
      } else {
        var cloudTs = cloud.updated_at ? Date.parse(cloud.updated_at) : 0;
        if (cloudTs > Number(meta.updatedAt || 0)) {
          setLocalSave(cloud.save);
          writeMeta(cloudTs);
          lastPushedJson = JSON.stringify(cloud.save);
        } else {
          await pushSave(local);
        }
      }
    } else if (local) {
      await pushSave(local);
    }
  }

  // ---------- синхронизация изменений ----------

  function scheduleSync() {
    if (!ctx || !ctx.uid) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncTimer = null;
      var save = getLocalSave();
      if (!save) return;
      var json = JSON.stringify(save);
      if (json === lastPushedJson) return;
      pushSave(save).catch(function (e) {
        console.warn('[cloud] сохранение не удалось:', e);
      });
    }, 1500);
  }

  function installHook() {
    try {
      var orig = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        var res = orig.call(this, key, value);
        try {
          if (key === containerKey() || key === SAVE_KEY) scheduleSync();
        } catch (e) {}
        return res;
      };
    } catch (e) {
      console.warn('[cloud] не удалось повесить хук на localStorage:', e);
    }
  }

  function startPolling() {
    if (pollTimer) return;
    pollTimer = setInterval(function () {
      if (!ctx || !ctx.uid) return;
      var st = window.game && window.game.state;
      if (st && typeof st.bestAltitude === 'number') {
        var save = getLocalSave();
        if (save && (Number(save.bestAltitude) !== st.bestAltitude || Number(save.level) !== st.level)) {
          scheduleSync();
        }
      }
    }, 5000);
  }

  // ---------- загрузка игры ----------

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.crossOrigin = 'anonymous';
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Не удалось загрузить ' + src)); };
      document.body.appendChild(s);
    });
  }

  async function bootGame() {
    if (booted) return;
    booted = true;
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/phaser@4.2.1/dist/phaser.min.js');
      await loadScript('dist/bundle.js');
    } catch (e) {
      console.error('[boot]', e);
    }
    hideLoader();
    if (ctx) {
      if (ctx.uid) startPolling();
      buildUI();
      renderAccount();
    }
  }

  // ---------- загрузочный экран ----------

  function showLoader() {
    var el = document.createElement('div');
    el.id = 'kotoz-loader';
    el.style.cssText =
      'position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;' +
      'background:#8fd3ff;color:#462614;font-family:sans-serif;font-size:18px;font-weight:700;';
    el.textContent = 'Загрузка…';
    (document.body || document.documentElement).appendChild(el);
  }

  function hideLoader() {
    var el = document.getElementById('kotoz-loader');
    if (el) el.remove();
  }

  // ---------- UI таблицы лидеров ----------

  var styleInjected = false;
  function injectStyles() {
    if (styleInjected) return;
    styleInjected = true;
    var css = [
      '#kotoz-lb-btn{position:fixed;top:10px;right:10px;z-index:120;width:44px;height:44px;border-radius:12px;',
      'border:2px solid #6b3e26;background:linear-gradient(180deg,#ff9d6c,#ef6c46);color:#fff;font-size:20px;',
      'cursor:pointer;box-shadow:0 6px 16px rgba(56,30,14,.35);display:flex;align-items:center;justify-content:center;}',
      '#kotoz-lb-btn:active{transform:scale(.95);}',
      '#kotoz-acc-btn{position:fixed;top:62px;right:10px;z-index:120;width:44px;height:44px;border-radius:12px;',
      'border:2px solid #6b3e26;background:linear-gradient(180deg,#8fd3ff,#5aa9e6);color:#fff;font-size:20px;',
      'cursor:pointer;box-shadow:0 6px 16px rgba(56,30,14,.35);display:flex;align-items:center;justify-content:center;}',
      '#kotoz-acc-btn:active{transform:scale(.95);}',
      '#kotoz-stat-btn{position:fixed;top:114px;right:10px;z-index:120;width:44px;height:44px;border-radius:12px;',
      'border:2px solid #6b3e26;background:linear-gradient(180deg,#ffd36b,#e0a93a);color:#462614;font-size:20px;',
      'cursor:pointer;box-shadow:0 6px 16px rgba(56,30,14,.35);display:flex;align-items:center;justify-content:center;}',
      '#kotoz-stat-btn:active{transform:scale(.95);}',
      '#kotoz-stat-overlay{position:fixed;inset:0;z-index:136;display:none;align-items:center;justify-content:center;',
      'padding:12px;background:rgba(56,36,24,.6);backdrop-filter:blur(4px);}',
      '#kotoz-stat-overlay.open{display:flex;}',
      '.kotoz-stat-ev{font-size:12px;color:#a06b46;font-weight:700;flex:0 0 auto;}',
      '.kotoz-stat-time{font-size:12px;color:#8a6a52;white-space:nowrap;flex:0 0 auto;}',
      '#kotoz-lb-overlay{position:fixed;inset:0;z-index:130;display:none;align-items:center;justify-content:center;',
      'padding:12px;background:rgba(56,36,24,.6);backdrop-filter:blur(4px);}',
      '#kotoz-lb-overlay.open{display:flex;}',
      '.kotoz-lb-modal{width:min(560px,100%);max-height:88dvh;display:flex;flex-direction:column;',
      'background:linear-gradient(180deg,#fffbf0,#ffefd2);border:4px solid #6b3e26;border-radius:22px;',
      'box-shadow:0 18px 44px rgba(56,30,14,.45);overflow:hidden;color:#462614;font-family:sans-serif;}',
      '.kotoz-lb-head{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;',
      'background:linear-gradient(180deg,#ff9d6c,#ef6c46);border-bottom:4px solid #6b3e26;color:#fff;}',
      '.kotoz-lb-head h2{margin:0;font-size:18px;}',
      '.kotoz-lb-close{border:none;background:rgba(0,0,0,.18);color:#fff;width:32px;height:32px;border-radius:9px;',
      'font-size:18px;cursor:pointer;}',
      '.kotoz-lb-nick{display:flex;gap:8px;padding:10px 16px;border-bottom:2px solid rgba(107,62,38,.25);}',
      '.kotoz-lb-nick input{flex:1;min-width:0;padding:9px 11px;border:2px solid #6b3e26;border-radius:10px;',
      'font-size:15px;color:#462614;background:#fff;}',
      '.kotoz-lb-nick button{padding:9px 14px;border:2px solid #6b3e26;border-radius:10px;cursor:pointer;',
      'background:#ffd36b;color:#462614;font-weight:700;}',
      '.kotoz-lb-list{overflow-y:auto;padding:6px 0;}',
      '.kotoz-lb-row{display:flex;align-items:center;gap:10px;padding:9px 16px;font-size:15px;}',
      '.kotoz-lb-row:nth-child(odd){background:rgba(107,62,38,.05);}',
      '.kotoz-lb-row.me{background:rgba(139,92,246,.16);font-weight:700;}',
      '.kotoz-lb-rank{width:30px;text-align:right;color:#a06b46;font-weight:700;}',
      '.kotoz-lb-name{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      '.kotoz-lb-val{font-variant-numeric:tabular-nums;color:#6b3e26;font-weight:700;}',
      '.kotoz-lb-empty{padding:28px 16px;text-align:center;color:#8a6a52;}',
      '.kotoz-acc{padding:10px 16px;border-bottom:2px solid rgba(107,62,38,.25);font-size:14px;}',
      '.kotoz-acc-status{color:#6b3e26;margin-bottom:8px;line-height:1.3;}',
      '.kotoz-acc-form{display:flex;flex-direction:column;gap:8px;}',
      '.kotoz-acc-form input{padding:9px 11px;border:2px solid #6b3e26;border-radius:10px;font-size:15px;color:#462614;background:#fff;}',
      '.kotoz-acc-btns{display:flex;gap:8px;}',
      '.kotoz-acc-btns button{flex:1;padding:9px 12px;border:2px solid #6b3e26;border-radius:10px;cursor:pointer;background:#ffd36b;color:#462614;font-weight:700;}',
      '.kotoz-acc-btns button:last-child{background:#8fd3ff;}',
      '#kotoz-acc-signout{align-self:flex-start;padding:8px 14px;border:2px solid #6b3e26;border-radius:10px;cursor:pointer;background:#fff;color:#6b3e26;font-weight:700;margin-top:4px;}',
      '.kotoz-acc-msg{margin-top:8px;min-height:16px;font-size:13px;line-height:1.3;}',
      '.kotoz-lb-row{cursor:pointer;}',
      '#kotoz-prof-overlay{position:fixed;inset:0;z-index:135;display:none;align-items:center;justify-content:center;',
      'padding:12px;background:rgba(56,36,24,.6);backdrop-filter:blur(4px);}',
      '#kotoz-prof-overlay.open{display:flex;}',
      '.kotoz-prof-modal{width:min(560px,100%);max-height:90dvh;display:flex;flex-direction:column;',
      'background:linear-gradient(180deg,#fffbf0,#ffefd2);border:4px solid #6b3e26;border-radius:22px;',
      'box-shadow:0 18px 44px rgba(56,30,14,.45);overflow:hidden;color:#462614;font-family:sans-serif;}',
      '.kotoz-prof-body{overflow-y:auto;padding:14px 16px;}',
      '.kotoz-prof-head{display:flex;align-items:center;gap:12px;margin-bottom:12px;}',
      '.kotoz-prof-ava{width:52px;height:52px;border-radius:14px;background:linear-gradient(180deg,#ff9d6c,#ef6c46);',
      'border:3px solid #6b3e26;color:#fff;font-size:24px;font-weight:800;display:flex;align-items:center;',
      'justify-content:center;flex:0 0 auto;}',
      '.kotoz-prof-nm{min-width:0;}',
      '.kotoz-prof-name{font-size:18px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.kotoz-prof-me{font-size:12px;color:#a06b46;font-weight:600;}',
      '.kotoz-prof-rank{font-size:13px;color:#6b3e26;}',
      '.kotoz-prof-joined{font-size:12px;color:#8a6a52;}',
      '.kotoz-prof-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;}',
      '.kotoz-stat{background:rgba(107,62,38,.08);border:2px solid rgba(107,62,38,.25);border-radius:12px;',
      'padding:8px 4px;text-align:center;}',
      '.kotoz-stat-v{font-size:16px;font-weight:800;color:#6b3e26;}',
      '.kotoz-stat-l{font-size:11px;color:#8a6a52;}',
      '.kotoz-prof-acc{margin:0 0 12px;padding:9px 14px;border:2px solid #6b3e26;border-radius:10px;cursor:pointer;',
      'background:#8fd3ff;color:#462614;font-weight:700;}',
      '.kotoz-cm-form{display:flex;flex-direction:column;gap:8px;margin-bottom:12px;}',
      '.kotoz-cm-form textarea{min-height:64px;resize:vertical;padding:9px 11px;border:2px solid #6b3e26;',
      'border-radius:10px;font-size:14px;color:#462614;background:#fff;font-family:inherit;}',
      '.kotoz-cm-form button{align-self:flex-end;padding:8px 16px;border:2px solid #6b3e26;border-radius:10px;',
      'cursor:pointer;background:#ffd36b;color:#462614;font-weight:700;}',
      '.kotoz-cm{background:#fff;border:2px solid rgba(107,62,38,.22);border-radius:12px;padding:8px 10px;margin-bottom:8px;}',
      '.kotoz-cm-top{display:flex;align-items:center;gap:8px;margin-bottom:4px;}',
      '.kotoz-cm-author{font-weight:700;color:#6b3e26;font-size:13px;}',
      '.kotoz-cm-date{font-size:11px;color:#a08a76;flex:1;}',
      '.kotoz-cm-del{border:none;background:rgba(179,38,30,.12);color:#b3261e;width:22px;height:22px;',
      'border-radius:6px;cursor:pointer;font-size:14px;line-height:1;}',
      '.kotoz-cm-body{font-size:14px;color:#462614;white-space:pre-wrap;word-break:break-word;}',
      '.kotoz-cm-msg{min-height:16px;font-size:12px;line-height:1.3;color:#b3261e;margin-bottom:8px;}'
    ].join('');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  }

  function buildUI() {
    if (document.getElementById('kotoz-lb-btn')) return;
    injectStyles();

    var btn = document.createElement('button');
    btn.id = 'kotoz-lb-btn';
    btn.type = 'button';
    btn.title = 'Таблица лидеров';
    btn.textContent = '🏆';
    btn.addEventListener('click', openLeaderboard);

    var accBtn = document.createElement('button');
    accBtn.id = 'kotoz-acc-btn';
    accBtn.type = 'button';
    accBtn.title = 'Вход / аккаунт';
    accBtn.textContent = '👤';
    accBtn.addEventListener('click', function () {
      if (ctx && ctx.uid) openProfile(ctx.uid, nick());
      else openLeaderboard();
    });

    var statBtn = document.createElement('button');
    statBtn.id = 'kotoz-stat-btn';
    statBtn.type = 'button';
    statBtn.title = 'Кто заходил';
    statBtn.textContent = '📊';
    statBtn.addEventListener('click', openStats);

    var overlay = document.createElement('div');
    overlay.id = 'kotoz-lb-overlay';
    overlay.innerHTML =
      '<div class="kotoz-lb-modal" role="dialog" aria-modal="true" aria-label="Таблица лидеров">' +
        '<div class="kotoz-lb-head"><h2>🏆 Таблица лидеров</h2>' +
          '<button class="kotoz-lb-close" type="button" aria-label="Закрыть">×</button></div>' +
        '<div class="kotoz-acc">' +
          '<div class="kotoz-acc-status" id="kotoz-acc-status">Гость</div>' +
          '<div class="kotoz-acc-form" id="kotoz-acc-form">' +
            '<input id="kotoz-acc-email" type="email" inputmode="email" autocomplete="email" placeholder="почта">' +
            '<input id="kotoz-acc-pass" type="password" autocomplete="current-password" placeholder="пароль (мин. 6)">' +
            '<div class="kotoz-acc-btns">' +
              '<button id="kotoz-acc-signin" type="button">Войти</button>' +
              '<button id="kotoz-acc-signup" type="button">Регистрация</button>' +
            '</div>' +
          '</div>' +
          '<button id="kotoz-acc-signout" type="button" style="display:none">Выйти</button>' +
          '<div class="kotoz-acc-msg" id="kotoz-acc-msg"></div>' +
        '</div>' +
        '<div class="kotoz-lb-nick">' +
          '<input id="kotoz-lb-nick-input" type="text" maxlength="24" placeholder="Твой ник">' +
          '<button id="kotoz-lb-nick-save" type="button">Сохранить</button>' +
        '</div>' +
        '<div class="kotoz-lb-list" id="kotoz-lb-list"><div class="kotoz-lb-empty">Загрузка…</div></div>' +
      '</div>';

    document.body.appendChild(btn);
    document.body.appendChild(accBtn);
    document.body.appendChild(statBtn);
    document.body.appendChild(overlay);

    var prof = document.createElement('div');
    prof.id = 'kotoz-prof-overlay';
    prof.innerHTML =
      '<div class="kotoz-prof-modal" role="dialog" aria-modal="true" aria-label="Профиль">' +
        '<div class="kotoz-lb-head"><h2 id="kotoz-prof-title">Профиль</h2>' +
          '<button class="kotoz-lb-close" id="kotoz-prof-close" type="button" aria-label="Закрыть">×</button></div>' +
        '<div class="kotoz-prof-body" id="kotoz-prof-body"></div>' +
      '</div>';
    document.body.appendChild(prof);
    prof.querySelector('#kotoz-prof-close').addEventListener('click', closeProfile);
    prof.addEventListener('click', function (e) { if (e.target === prof) closeProfile(); });

    var stOverlay = document.createElement('div');
    stOverlay.id = 'kotoz-stat-overlay';
    stOverlay.innerHTML =
      '<div class="kotoz-lb-modal" role="dialog" aria-modal="true" aria-label="Статистика">' +
        '<div class="kotoz-lb-head"><h2>📊 Кто заходил</h2>' +
          '<button class="kotoz-lb-close" id="kotoz-stat-close" type="button" aria-label="Закрыть">×</button></div>' +
        '<div class="kotoz-lb-list" id="kotoz-stat-list"><div class="kotoz-lb-empty">Загрузка…</div></div>' +
      '</div>';
    document.body.appendChild(stOverlay);
    stOverlay.querySelector('#kotoz-stat-close').addEventListener('click', closeStats);
    stOverlay.addEventListener('click', function (e) { if (e.target === stOverlay) closeStats(); });

    overlay.querySelector('#kotoz-lb-list').addEventListener('click', function (e) {
      var row = e.target && e.target.closest ? e.target.closest('.kotoz-lb-row') : null;
      if (!row) return;
      var uid = row.getAttribute('data-uid');
      if (uid) openProfile(uid, row.getAttribute('data-name'));
    });

    overlay.querySelector('.kotoz-lb-close').addEventListener('click', closeLeaderboard);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeLeaderboard();
    });

    var input = overlay.querySelector('#kotoz-lb-nick-input');
    input.value = nick();
    overlay.querySelector('#kotoz-lb-nick-save').addEventListener('click', function () {
      saveNick(input.value);
      input.value = nick();
      loadLeaderboard();
    });

    overlay.querySelector('#kotoz-acc-signin').addEventListener('click', doSignIn);
    overlay.querySelector('#kotoz-acc-signup').addEventListener('click', doSignUp);
    overlay.querySelector('#kotoz-acc-signout').addEventListener('click', doSignOut);
  }

  function openLeaderboard() {
    var overlay = document.getElementById('kotoz-lb-overlay');
    if (!overlay) return;
    overlay.classList.add('open');
    loadLeaderboard();
  }

  function closeLeaderboard() {
    var overlay = document.getElementById('kotoz-lb-overlay');
    if (overlay) overlay.classList.remove('open');
  }

  async function loadLeaderboard() {
    var list = document.getElementById('kotoz-lb-list');
    if (!list || !ctx) return;
    list.innerHTML = '<div class="kotoz-lb-empty">Загрузка…</div>';
    try {
      var res = await ctx.client
        .from('leaderboard')
        .select('uid,name,best_altitude,level')
        .order('best_altitude', { ascending: false })
        .limit(50);
      if (res.error) throw res.error;
      var rows = res.data || [];
      if (!rows.length) {
        list.innerHTML = '<div class="kotoz-lb-empty">Пока никого. Стань первым!</div>';
        return;
      }
      var html = '';
      for (var i = 0; i < rows.length; i++) {
        var data = rows[i] || {};
        var name = String(data.name || 'Котозаяц').slice(0, 24);
        var alt = Number(data.best_altitude) || 0;
        var lvl = Number(data.level) || 1;
        var me = data.uid === ctx.uid ? ' me' : '';
        html +=
          '<div class="kotoz-lb-row' + me + '" data-uid="' + escapeHtml(String(data.uid || '')) +
            '" data-name="' + escapeHtml(name) + '">' +
            '<span class="kotoz-lb-rank">' + (i + 1) + '</span>' +
            '<span class="kotoz-lb-name">' + escapeHtml(name) + '</span>' +
            '<span class="kotoz-lb-val">' + alt + ' м · ур.' + lvl + '</span>' +
          '</div>';
      }
      list.innerHTML = html;
    } catch (e) {
      console.warn('[cloud] лидерборд:', e);
      list.innerHTML = '<div class="kotoz-lb-empty">Не удалось загрузить таблицу</div>';
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // ---------- статистика входов ----------

  function eventLabel(ev) {
    if (ev === 'signup') return 'регистрация';
    if (ev === 'visit') return 'визит';
    return 'вход';
  }

  function fmtDateTime(iso) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleString('ru-RU', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return ''; }
  }

  function openStats() {
    var overlay = document.getElementById('kotoz-stat-overlay');
    if (!overlay) return;
    overlay.classList.add('open');
    loadStats();
  }

  function closeStats() {
    var overlay = document.getElementById('kotoz-stat-overlay');
    if (overlay) overlay.classList.remove('open');
  }

  async function loadStats() {
    var list = document.getElementById('kotoz-stat-list');
    if (!list) return;
    if (!ctx) {
      list.innerHTML = '<div class="kotoz-lb-empty">Нет связи с сервером</div>';
      return;
    }
    if (!ctx.uid) {
      list.innerHTML = '<div class="kotoz-lb-empty">Войди в аккаунт, чтобы смотреть статистику</div>';
      return;
    }
    list.innerHTML = '<div class="kotoz-lb-empty">Загрузка…</div>';
    try {
      var res = await ctx.client
        .from('visits')
        .select('name,email,event,created_at')
        .order('created_at', { ascending: false })
        .limit(100);
      if (res.error) {
        if (String(res.error.message || '').indexOf('Could not find the table') !== -1) {
          list.innerHTML = '<div class="kotoz-lb-empty">Таблица visits не создана — выполни SQL в Supabase.</div>';
          return;
        }
        throw res.error;
      }
      var rows = res.data || [];
      if (!rows.length) {
        list.innerHTML = '<div class="kotoz-lb-empty">Пока никто не заходил</div>';
        return;
      }
      var html = '';
      for (var i = 0; i < rows.length; i++) {
        var v = rows[i] || {};
        var nm = String(v.name || v.email || 'Котозаяц').slice(0, 24);
        html += '<div class="kotoz-lb-row">' +
          '<span class="kotoz-stat-ev">' + escapeHtml(eventLabel(v.event)) + '</span>' +
          '<span class="kotoz-lb-name">' + escapeHtml(nm) + '</span>' +
          '<span class="kotoz-stat-time">' + escapeHtml(fmtDateTime(v.created_at)) + '</span>' +
          '</div>';
      }
      list.innerHTML = html;
    } catch (e) {
      console.warn('[cloud] статистика:', e);
      list.innerHTML = '<div class="kotoz-lb-empty">Не удалось загрузить статистику</div>';
    }
  }

  // ---------- профили и комментарии ----------

  var profUid = null;

  function fmtDate(iso) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { return ''; }
  }

  function openProfile(uid, name) {
    if (!uid) return;
    profUid = uid;
    var overlay = document.getElementById('kotoz-prof-overlay');
    var title = document.getElementById('kotoz-prof-title');
    if (!overlay) return;
    if (title) title.textContent = String(name || 'Профиль').slice(0, 24);
    overlay.classList.add('open');
    loadProfile(uid);
  }

  function closeProfile() {
    var overlay = document.getElementById('kotoz-prof-overlay');
    if (overlay) overlay.classList.remove('open');
    profUid = null;
  }

  async function loadProfile(uid) {
    var body = document.getElementById('kotoz-prof-body');
    if (!body) return;
    if (!ctx) {
      body.innerHTML = '<div class="kotoz-lb-empty">Профили недоступны: нет связи с сервером</div>';
      return;
    }
    body.innerHTML = '<div class="kotoz-lb-empty">Загрузка…</div>';
    try {
      var pr = await ctx.client
        .from('profiles')
        .select('name,best_altitude,level,coins,created_at')
        .eq('uid', uid)
        .maybeSingle();
      if (pr.error && String(pr.error.message || '').indexOf('Could not find the table') !== -1) {
        body.innerHTML = '<div class="kotoz-lb-empty">Профили ещё не включены. Выполни SQL из инструкции в Supabase → SQL Editor.</div>';
        return;
      }
      var p = pr.data || null;
      if (!p) {
        var lr = await ctx.client
          .from('leaderboard')
          .select('name,best_altitude,level')
          .eq('uid', uid)
          .maybeSingle();
        p = lr.data || {};
      }
      var alt = Number(p.best_altitude) || 0;

      var rank = null;
      var rc = await ctx.client
        .from('leaderboard')
        .select('uid', { count: 'exact', head: true })
        .gt('best_altitude', alt);
      if (!rc.error && typeof rc.count === 'number') rank = rc.count + 1;

      var ccount = 0;
      var cc = await ctx.client
        .from('comments')
        .select('id', { count: 'exact', head: true })
        .eq('profile_uid', uid);
      if (!cc.error && typeof cc.count === 'number') ccount = cc.count;

      var cr = await ctx.client
        .from('comments')
        .select('id,author_uid,author_name,body,created_at')
        .eq('profile_uid', uid)
        .order('created_at', { ascending: false })
        .limit(50);
      var comments = cr.data || [];

      if (profUid !== uid) return;
      renderProfile(uid, p, rank, ccount, comments);
    } catch (e) {
      console.warn('[cloud] профиль:', e);
      body.innerHTML = '<div class="kotoz-lb-empty">Не удалось загрузить профиль</div>';
    }
  }

  function statBox(v, label) {
    return '<div class="kotoz-stat"><div class="kotoz-stat-v">' + escapeHtml(String(v)) +
      '</div><div class="kotoz-stat-l">' + escapeHtml(label) + '</div></div>';
  }

  function renderProfile(uid, p, rank, ccount, comments) {
    var body = document.getElementById('kotoz-prof-body');
    if (!body) return;
    var name = String((p && p.name) || 'Котозаяц').slice(0, 24);
    var alt = Number(p && p.best_altitude) || 0;
    var lvl = Number(p && p.level) || 1;
    var coins = Number(p && p.coins) || 0;
    var joined = p && p.created_at ? fmtDate(p.created_at) : '';
    var isMe = !!(ctx && uid === ctx.uid);

    var html = '';
    html += '<div class="kotoz-prof-head">' +
      '<div class="kotoz-prof-ava">' + escapeHtml(name.slice(0, 1).toUpperCase() || '?') + '</div>' +
      '<div class="kotoz-prof-nm">' +
        '<div class="kotoz-prof-name">' + escapeHtml(name) +
          (isMe ? ' <span class="kotoz-prof-me">(ты)</span>' : '') + '</div>' +
        (rank ? '<div class="kotoz-prof-rank">#' + rank + ' в топе</div>' : '') +
        (joined ? '<div class="kotoz-prof-joined">с ' + escapeHtml(joined) + '</div>' : '') +
      '</div></div>';

    html += '<div class="kotoz-prof-stats">' +
      statBox(alt + ' м', 'высота') +
      statBox(lvl, 'уровень') +
      statBox(coins, 'монеты') +
      statBox(ccount, 'комменты') +
      '</div>';

    if (isMe && !isPermanent()) {
      html += '<button class="kotoz-prof-acc" id="kotoz-prof-acc" type="button">Войти / зарегистрироваться</button>';
    }

    if (ctx && ctx.uid) {
      html += '<div class="kotoz-cm-form">' +
        '<textarea id="kotoz-cm-input" maxlength="500" placeholder="Оставить комментарий…"></textarea>' +
        '<button id="kotoz-cm-send" type="button">Отправить</button>' +
        '</div>' +
        '<div class="kotoz-cm-msg" id="kotoz-cm-msg"></div>';
    }

    html += '<div id="kotoz-cm-list">';
    if (!comments.length) {
      html += '<div class="kotoz-lb-empty">Комментов пока нет</div>';
    }
    for (var i = 0; i < comments.length; i++) {
      var c = comments[i] || {};
      var canDel = !!(ctx && c.author_uid === ctx.uid);
      html += '<div class="kotoz-cm">' +
        '<div class="kotoz-cm-top">' +
          '<span class="kotoz-cm-author">' + escapeHtml(String(c.author_name || 'Котозаяц').slice(0, 24)) + '</span>' +
          '<span class="kotoz-cm-date">' + escapeHtml(fmtDate(c.created_at)) + '</span>' +
          (canDel ? '<button class="kotoz-cm-del" data-id="' + escapeHtml(String(c.id)) + '" type="button">×</button>' : '') +
        '</div>' +
        '<div class="kotoz-cm-body">' + escapeHtml(c.body) + '</div>' +
      '</div>';
    }
    html += '</div>';

    body.innerHTML = html;

    var send = document.getElementById('kotoz-cm-send');
    if (send) send.addEventListener('click', function () { postComment(uid); });

    var accBtn2 = document.getElementById('kotoz-prof-acc');
    if (accBtn2) accBtn2.addEventListener('click', function () {
      closeProfile();
      openLeaderboard();
    });

    var list = document.getElementById('kotoz-cm-list');
    if (list) list.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains('kotoz-cm-del')) {
        deleteComment(t.getAttribute('data-id'), uid);
      }
    });
  }

  async function postComment(uid) {
    if (!ctx || !ctx.uid) {
      var gm = document.getElementById('kotoz-cm-msg');
      if (gm) gm.textContent = 'Войди в аккаунт, чтобы комментировать';
      return;
    }
    var ta = document.getElementById('kotoz-cm-input');
    if (!ta) return;
    var body = String(ta.value || '').trim();
    var msg = document.getElementById('kotoz-cm-msg');
    if (msg) msg.textContent = '';
    if (!body) return;
    if (body.length > 500) body = body.slice(0, 500);
    ta.disabled = true;
    try {
      var res = await ctx.client.from('comments').insert({
        profile_uid: uid,
        author_uid: ctx.uid,
        author_name: nick(),
        body: body
      });
      if (res.error) throw res.error;
      ta.value = '';
      loadProfile(uid);
    } catch (e) {
      console.warn('[cloud] коммент:', e);
      ta.disabled = false;
      var em = (e && e.message) ? e.message : 'ошибка';
      if (String(em).indexOf('Could not find the table') !== -1) {
        em = 'таблица комментариев не создана — выполни SQL в Supabase';
      }
      if (msg) msg.textContent = 'Не отправилось: ' + em;
    }
  }

  async function deleteComment(id, uid) {
    if (!ctx || !ctx.uid || !id) return;
    try {
      var res = await ctx.client.from('comments').delete()
        .eq('id', Number(id))
        .eq('author_uid', ctx.uid);
      if (res.error) throw res.error;
      loadProfile(uid);
    } catch (e) {
      console.warn('[cloud] удалить коммент:', e);
    }
  }

  // ---------- аккаунт по почте ----------

  function isPermanent() {
    return !!(ctx && ctx.session && ctx.session.user && !ctx.session.user.is_anonymous);
  }

  function userEmail() {
    return ctx && ctx.session && ctx.session.user ? (ctx.session.user.email || '') : '';
  }

  function authMsg(text, isErr) {
    var el = document.getElementById('kotoz-acc-msg');
    if (!el) return;
    el.textContent = text || '';
    el.style.color = isErr ? '#b3261e' : '#3d6b2e';
  }

  function authErrorText(e) {
    var m = (e && e.message) || String(e || '');
    if (/Invalid login credentials/i.test(m)) return 'Неверная почта или пароль';
    if (/already registered|already been registered/i.test(m)) return 'Такая почта уже есть — жми «Войти»';
    if (/at least 6 characters/i.test(m)) return 'Пароль минимум 6 символов';
    if (/valid email/i.test(m)) return 'Введи корректную почту';
    if (/Email not confirmed/i.test(m)) return 'Почта не подтверждена — проверь письмо';
    if (/Anonymous sign-ins are disabled/i.test(m)) return 'Анонимный вход выключен в Supabase';
    return m || 'Ошибка';
  }

  async function adoptSession(session) {
    if (!session || !session.user || !ctx) return;
    var prevUid = ctx.uid;
    ctx.session = session;
    ctx.uid = session.user.id;
    startPolling();
    if (session.user.id !== prevUid) {
      lastPushedJson = '';
      await hydrate({ preferCloud: true });
    }
    renderAccount();
    loadLeaderboard();
  }

  async function doSignIn() {
    if (!ctx) return;
    var email = (document.getElementById('kotoz-acc-email').value || '').trim();
    var pass = document.getElementById('kotoz-acc-pass').value || '';
    if (!email || !pass) { authMsg('Введи почту и пароль', true); return; }
    authMsg('Вхожу…');
    try {
      var r = await ctx.client.auth.signInWithPassword({ email: email, password: pass });
      if (r.error) throw r.error;
      await adoptSession(r.data && r.data.session);
      logVisit('login');
      authMsg('Готово, ты в аккаунте');
      document.getElementById('kotoz-acc-pass').value = '';
    } catch (e) {
      authMsg(authErrorText(e), true);
    }
  }

  async function doSignUp() {
    if (!ctx) return;
    if (isPermanent()) { authMsg('Ты уже в аккаунте', true); return; }
    var email = (document.getElementById('kotoz-acc-email').value || '').trim();
    var pass = document.getElementById('kotoz-acc-pass').value || '';
    if (!email || !pass) { authMsg('Введи почту и пароль', true); return; }
    authMsg('Создаю аккаунт…');
    var redirect = window.location.origin + window.location.pathname;
    try {
      var r = await ctx.client.auth.signUp(
        { email: email, password: pass },
        { emailRedirectTo: redirect }
      );
      if (r.error) throw r.error;
      var u = r.data && r.data.user;
      if (u && u.identities && u.identities.length === 0) {
        authMsg('Такая почта уже есть — жми «Войти»', true);
        return;
      }
      var s = r.data && r.data.session;
      if (s) {
        await adoptSession(s);
        logVisit('signup');
        authMsg('Аккаунт создан — прогресс в облаке', false);
      } else {
        authMsg('Аккаунт создан. Проверь почту и подтверди адрес, потом войди.', false);
      }
      document.getElementById('kotoz-acc-pass').value = '';
    } catch (e) {
      authMsg(authErrorText(e), true);
    }
  }

  async function doSignOut() {
    if (!ctx) return;
    try { await ctx.client.auth.signOut(); } catch (e) {}
    try {
      window.localStorage.removeItem(containerKey());
      window.localStorage.removeItem(SAVE_KEY);
      window.localStorage.removeItem(META_KEY);
    } catch (e) {}
    window.location.reload();
  }

  function renderAccount() {
    var status = document.getElementById('kotoz-acc-status');
    var form = document.getElementById('kotoz-acc-form');
    var out = document.getElementById('kotoz-acc-signout');
    if (!status || !form || !out) return;
    if (isPermanent()) {
      status.textContent = 'Аккаунт: ' + userEmail() + ' — прогресс в облаке';
      form.style.display = 'none';
      out.style.display = '';
    } else {
      status.textContent = 'Гость — войди или зарегистрируйся, чтобы сохранять прогресс в облаке.';
      form.style.display = '';
      out.style.display = 'none';
    }
  }

  // ---------- старт ----------

  (async function start() {
    showLoader();
    try {
      ctx = await initSupabase();
      if (ctx && ctx.uid) {
        await hydrate();
        await syncProfileFromLocal();
        if (shouldLogVisit()) logVisit('visit');
      }
    } catch (e) {
      console.warn('[cloud] Supabase недоступен, играем локально:', e);
      ctx = null;
    }
    installHook();
    await bootGame();
  })();
})();
