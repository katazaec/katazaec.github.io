// Kotoz Cloud: анонимный вход Firebase + облачный сейв + таблица лидеров.
// Грузит игру после того, как облачный сейв подтянут, чтобы прогресс не потерялся.
(function () {
  'use strict';

  var FB_VERSION = '10.12.2';
  var SAVE_KEY = 'catbunny_save_v1';
  var META_KEY = 'kotoz_cloud_meta_v1';
  var NICK_KEY = 'kotoz_nick_v1';

  var ctx = null;            // { db, uid, fb }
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
    // на случай, если игра прочитает напрямую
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
      pushLeaderboard(s).catch(function () {});
    }
  }

  // ---------- Firebase ----------

  async function initFirebase() {
    var cfg = window.KOTOZ_FIREBASE_CONFIG || {};
    if (!cfg.apiKey || !cfg.projectId) return null;

    var appMod = await import('https://www.gstatic.com/firebasejs/' + FB_VERSION + '/firebase-app.js');
    var authMod = await import('https://www.gstatic.com/firebasejs/' + FB_VERSION + '/firebase-auth.js');
    var fsMod = await import('https://www.gstatic.com/firebasejs/' + FB_VERSION + '/firebase-firestore.js');

    var app = appMod.initializeApp(cfg);
    var auth = authMod.getAuth(app);
    var db = fsMod.getFirestore(app);

    var cred = await authMod.signInAnonymously(auth);
    return { db: db, uid: cred.user.uid, fb: { authMod: authMod, fsMod: fsMod } };
  }

  function docRef(path, uid) {
    return ctx.fb.fsMod.doc(ctx.db, path, uid);
  }

  async function fetchCloudSave() {
    var snap = await ctx.fb.fsMod.getDoc(docRef('saves', ctx.uid));
    return snap.exists() ? snap.data() : null;
  }

  async function pushSave(save) {
    if (!ctx || !save) return;
    var ts = Date.now();
    var payload = {
      save: save,
      bestAltitude: Number(save.bestAltitude) || 0,
      level: Number(save.level) || 1,
      coins: Number(save.coins) || 0,
      name: nick(),
      updatedAt: ts
    };
    await ctx.fb.fsMod.setDoc(docRef('saves', ctx.uid), payload, { merge: true });
    await pushLeaderboard(save, ts);
    writeMeta(ts);
    lastPushedJson = JSON.stringify(save);
  }

  async function pushLeaderboard(save, ts) {
    if (!ctx) return;
    var payload = {
      name: nick(),
      bestAltitude: Number(save && save.bestAltitude) || 0,
      level: Number(save && save.level) || 1,
      updatedAt: ts || Date.now()
    };
    await ctx.fb.fsMod.setDoc(docRef('leaderboard', ctx.uid), payload, { merge: true });
  }

  async function hydrate() {
    var cloud = null;
    try {
      cloud = await fetchCloudSave();
    } catch (e) {
      console.warn('[cloud] не удалось прочитать облачный сейв:', e);
      return;
    }
    var local = getLocalSave();
    var meta = readMeta();

    if (cloud && cloud.save) {
      if (!local) {
        setLocalSave(cloud.save);
        writeMeta(cloud.updatedAt || 0);
        lastPushedJson = JSON.stringify(cloud.save);
      } else {
        var cloudTs = Number(cloud.updatedAt) || 0;
        if (cloudTs > Number(meta.updatedAt || 0)) {
          // облако новее — забираем его
          setLocalSave(cloud.save);
          writeMeta(cloudTs);
          lastPushedJson = JSON.stringify(cloud.save);
        } else {
          // локальный прогресс новее — заливаем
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
      '.kotoz-lb-empty{padding:28px 16px;text-align:center;color:#8a6a52;}'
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

    var overlay = document.createElement('div');
    overlay.id = 'kotoz-lb-overlay';
    overlay.innerHTML =
      '<div class="kotoz-lb-modal" role="dialog" aria-modal="true" aria-label="Таблица лидеров">' +
        '<div class="kotoz-lb-head"><h2>🏆 Таблица лидеров</h2>' +
          '<button class="kotoz-lb-close" type="button" aria-label="Закрыть">×</button></div>' +
        '<div class="kotoz-lb-nick">' +
          '<input id="kotoz-lb-nick-input" type="text" maxlength="24" placeholder="Твой ник">' +
          '<button id="kotoz-lb-nick-save" type="button">Сохранить</button>' +
        '</div>' +
        '<div class="kotoz-lb-list" id="kotoz-lb-list"><div class="kotoz-lb-empty">Загрузка…</div></div>' +
      '</div>';

    document.body.appendChild(btn);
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
      var fs = ctx.fb.fsMod;
      var q = fs.query(
        fs.collection(ctx.db, 'leaderboard'),
        fs.orderBy('bestAltitude', 'desc'),
        fs.limit(50)
      );
      var snap = await fs.getDocs(q);
      if (snap.empty) {
        list.innerHTML = '<div class="kotoz-lb-empty">Пока никого. Стань первым!</div>';
        return;
      }
      var html = '';
      var i = 0;
      snap.forEach(function (d) {
        i += 1;
        var data = d.data() || {};
        var name = String(data.name || 'Котозаяц').slice(0, 24);
        var alt = Number(data.bestAltitude) || 0;
        var lvl = Number(data.level) || 1;
        var me = d.id === ctx.uid ? ' me' : '';
        html +=
          '<div class="kotoz-lb-row' + me + '">' +
            '<span class="kotoz-lb-rank">' + i + '</span>' +
            '<span class="kotoz-lb-name">' + escapeHtml(name) + '</span>' +
            '<span class="kotoz-lb-val">' + alt + ' м · ур.' + lvl + '</span>' +
          '</div>';
      });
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

  // ---------- старт ----------

  (async function start() {
    showLoader();
    try {
      ctx = await initFirebase();
      if (ctx) {
        await hydrate();
      }
    } catch (e) {
      console.warn('[cloud] Firebase недоступен, играем локально:', e);
      ctx = null;
    }
    installHook();
    await bootGame();
  })();
})();
