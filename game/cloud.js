// Kotoz Cloud (Supabase): анонимный вход + облачный сейв + таблица лидеров.
// Грузит игру после того, как облачный сейв подтянут, чтобы прогресс не потерялся.
(function () {
  'use strict';

  var SAVE_KEY = 'catbunny_save_v1';
  var META_KEY = 'kotoz_cloud_meta_v1';
  var NICK_KEY = 'kotoz_nick_v1';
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
    if (ctx) {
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

    if (!session) {
      var signRes = await client.auth.signInAnonymously();
      if (signRes.error) throw signRes.error;
      session = signRes.data ? signRes.data.session : null;
    }
    if (!session || !session.user) throw new Error('нет сессии');

    return { client: client, uid: session.user.id, session: session };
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
    if (!ctx || !save) return;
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
    writeMeta(ts);
    lastPushedJson = JSON.stringify(save);
  }

  async function pushLeaderboard(save, ts) {
    if (!ctx) return;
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

  async function hydrate(opts) {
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
    if (!ctx) return;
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
      if (!ctx) return;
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
      startPolling();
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
      '.kotoz-acc-msg{margin-top:8px;min-height:16px;font-size:13px;line-height:1.3;}'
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
    accBtn.addEventListener('click', openLeaderboard);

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
              '<button id="kotoz-acc-signup" type="button">Привязать</button>' +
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
    document.body.appendChild(overlay);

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
          '<div class="kotoz-lb-row' + me + '">' +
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
    authMsg('Привязываю…');
    var redirect = window.location.origin + window.location.pathname;
    try {
      var r = await ctx.client.auth.updateUser(
        { email: email, password: pass },
        { emailRedirectTo: redirect }
      );
      if (r.error) throw r.error;
      var s = await ctx.client.auth.getSession();
      await adoptSession(s && s.data ? s.data.session : null);
      var u = r.data && r.data.user;
      if (u && !u.email_confirmed_at) authMsg('Проверь почту и подтверди адрес', false);
      else authMsg('Аккаунт привязан, прогресс в облаке', false);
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
      status.textContent = 'Гость — прогресс только в этом браузере. Привяжи почту, чтобы не потерять.';
      form.style.display = '';
      out.style.display = 'none';
    }
  }

  // ---------- старт ----------

  (async function start() {
    showLoader();
    try {
      ctx = await initSupabase();
      if (ctx) {
        await hydrate();
      }
    } catch (e) {
      console.warn('[cloud] Supabase недоступен, играем локально:', e);
      ctx = null;
    }
    installHook();
    await bootGame();
  })();
})();
