// Админ-панель «Прыг-Скок Котозаяц».
// Пароль проверяется серверной функцией admin_check; в коде страницы секрета нет.
(function () {
  'use strict';

  var cfg = window.KOTOZ_SUPABASE || {};
  var PW_KEY = 'kotoz_admin_pw';
  var client = null;
  var pw = '';
  var profilesCache = [];
  var state = { tab: 'comments' };

  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmt(iso) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleString('ru-RU', {
        day: '2-digit', month: '2-digit', year: '2-digit',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return ''; }
  }

  function evLabel(ev) {
    if (ev === 'signup') return 'регистрация';
    if (ev === 'visit') return 'визит';
    return 'вход';
  }

  function toast(msg, ok) {
    var t = document.createElement('div');
    t.className = 'toast' + (ok === false ? ' bad' : '');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 10);
    setTimeout(function () {
      t.classList.remove('show');
      setTimeout(function () { t.remove(); }, 250);
    }, 2600);
  }

  async function rpc(name, params) {
    var r = await client.rpc(name, params);
    if (r.error) throw new Error(r.error.message || 'ошибка сервера');
    return r.data;
  }

  async function init() {
    if (!cfg.url || !cfg.anonKey) {
      $('gate-msg').textContent = 'cloud-config.js не найден или пустой';
      return;
    }
    try {
      var mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      var create = mod.createClient || (mod.default && mod.default.createClient);
      client = create(cfg.url, cfg.anonKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
      });
    } catch (e) {
      $('gate-msg').textContent = 'Не удалось загрузить Supabase: ' + e.message;
      return;
    }
    var saved = '';
    try { saved = sessionStorage.getItem(PW_KEY) || ''; } catch (e) {}
    if (saved) {
      if (await verify(saved)) { pw = saved; enter(); return; }
      try { sessionStorage.removeItem(PW_KEY); } catch (e) {}
    }
    $('gate').style.display = 'flex';
    $('gate-pw').focus();
  }

  async function verify(p) {
    try { return (await rpc('admin_check', { pw: p })) === true; }
    catch (e) { return false; }
  }

  function enter() {
    $('gate').style.display = 'none';
    $('app').style.display = 'block';
    loadCounts();
    switchTab('comments');
  }

  function logout() {
    pw = '';
    try { sessionStorage.removeItem(PW_KEY); } catch (e) {}
    $('app').style.display = 'none';
    $('gate').style.display = 'flex';
    $('gate-pw').value = '';
    $('gate-msg').textContent = '';
    $('gate-pw').focus();
  }

  function switchTab(name) {
    state.tab = name;
    var btns = document.querySelectorAll('.tab');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-tab') === name);
    }
    renderTab();
  }

  function renderTab() {
    if (state.tab === 'comments') return loadComments();
    if (state.tab === 'visits') return loadVisits();
    if (state.tab === 'leaderboard') return loadLeaderboard();
    if (state.tab === 'profiles') return loadProfiles();
    if (state.tab === 'daily') return loadDaily();
    if (state.tab === 'tools') return renderTools();
  }

  async function loadCounts() {
    try {
      var c = await rpc('admin_counts', { pw: pw });
      $('counts').innerHTML =
        'комменты: <b>' + esc(c.comments) + '</b> ' +
        '(скрыто ' + esc(c.hidden) + ') · визиты: <b>' + esc(c.visits) + '</b> · ' +
        'профили: <b>' + esc(c.profiles) + '</b> · лидерборд: <b>' + esc(c.leaderboard) + '</b>';
    } catch (e) { /* тихо */ }
  }

  function errorBox(e) {
    $('panel').innerHTML = '<div class="empty err">' + esc(e.message) + '</div>';
  }

  // ---------- комментарии ----------

  async function loadComments() {
    $('panel').innerHTML = '<div class="empty">Загрузка…</div>';
    try {
      var rows = await rpc('admin_list_comments', { pw: pw });
      profilesCache = (await rpc('admin_list_profiles', { pw: pw })) || [];

      var html = '<div class="bar">' +
        '<button id="cm-del" class="danger">Удалить выбранные</button>' +
        '<button id="cm-hide">Скрыть</button>' +
        '<button id="cm-show">Показать</button>' +
        '<button id="cm-all" class="danger">Удалить все</button>' +
        '<span class="muted" id="cm-sel">выбрано: 0</span>' +
        '</div><div class="list">';

      if (!rows || !rows.length) {
        html += '<div class="empty">Комментариев пока нет</div>';
      } else {
        rows.forEach(function (c) {
          html += '<label class="row">' +
            '<input type="checkbox" class="cm-check" value="' + esc(c.id) + '">' +
            '<div class="main">' +
              '<div class="top"><b>' + esc(c.author_name || '—') + '</b> ' +
                '<span class="muted">#' + esc(c.id) + ' · ' + esc(fmt(c.created_at)) + '</span>' +
                (c.hidden ? ' <span class="tag hide">скрыт</span>' : '') +
              '</div>' +
              '<div class="body">' + esc(c.body) + '</div>' +
              '<div class="muted small">profile_uid: ' + esc(c.profile_uid) + '</div>' +
            '</div>' +
          '</label>';
        });
      }
      html += '</div>' + postForm(profilesCache);
      $('panel').innerHTML = html;
      wireComments();
    } catch (e) { errorBox(e); }
  }

  function postForm(profs) {
    var uidField;
    if (profs && profs.length) {
      uidField = '<select id="pf-uid">' + profs.map(function (p) {
        return '<option value="' + esc(p.uid) + '">' +
          esc((p.name || 'без имени') + ' · ' + String(p.uid).slice(0, 8)) + '</option>';
      }).join('') + '</select>';
    } else {
      uidField = '<input id="pf-uid" placeholder="uid профиля (uuid)">';
    }
    return '<form id="post-form" class="card">' +
      '<h3>Написать комментарий от любого имени</h3>' +
      '<label class="lbl">Профиль, где покажется</label>' + uidField +
      '<label class="lbl">Имя автора</label>' +
      '<input id="pf-name" maxlength="24" placeholder="например: Админ">' +
      '<label class="lbl">Текст</label>' +
      '<textarea id="pf-body" maxlength="500" placeholder="Текст комментария"></textarea>' +
      '<button type="submit">Отправить</button>' +
      '</form>';
  }

  function checkedIds() {
    var out = [];
    var els = document.querySelectorAll('.cm-check');
    for (var i = 0; i < els.length; i++) {
      if (els[i].checked) out.push(Number(els[i].value));
    }
    return out;
  }

  function wireComments() {
    var checks = document.querySelectorAll('.cm-check');
    function upd() {
      var n = checkedIds().length;
      var el = $('cm-sel');
      if (el) el.textContent = 'выбрано: ' + n;
    }
    for (var i = 0; i < checks.length; i++) checks[i].addEventListener('change', upd);

    var del = $('cm-del');
    if (del) del.addEventListener('click', async function () {
      var ids = checkedIds();
      if (!ids.length) return toast('Ничего не выбрано', false);
      if (!confirm('Удалить ' + ids.length + ' коммент(ов)?')) return;
      try {
        var n = await rpc('admin_delete_comments', { pw: pw, ids: ids });
        toast('Удалено: ' + n);
        loadComments(); loadCounts();
      } catch (e) { toast(e.message, false); }
    });

    var all = $('cm-all');
    if (all) all.addEventListener('click', async function () {
      if (!confirm('Удалить ВСЕ комментарии? Это необратимо.')) return;
      try {
        var n = await rpc('admin_delete_all_comments', { pw: pw });
        toast('Удалено: ' + n);
        loadComments(); loadCounts();
      } catch (e) { toast(e.message, false); }
    });

    function hide(flag) {
      return async function () {
        var ids = checkedIds();
        if (!ids.length) return toast('Ничего не выбрано', false);
        try {
          var n = await rpc('admin_set_hidden', { pw: pw, ids: ids, hidden: flag });
          toast((flag ? 'Скрыто: ' : 'Показано: ') + n);
          loadComments(); loadCounts();
        } catch (e) { toast(e.message, false); }
      };
    }
    if ($('cm-hide')) $('cm-hide').addEventListener('click', hide(true));
    if ($('cm-show')) $('cm-show').addEventListener('click', hide(false));

    var form = $('post-form');
    if (form) form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var uid = ($('pf-uid').value || '').trim();
      var name = ($('pf-name').value || '').trim();
      var body = ($('pf-body').value || '').trim();
      if (!uid) return toast('Укажи профиль', false);
      if (!body) return toast('Пустой текст', false);
      try {
        await rpc('admin_post_comment', {
          pw: pw, p_profile_uid: uid, p_author_name: name, p_body: body
        });
        toast('Отправлено');
        loadComments(); loadCounts();
      } catch (e2) { toast(e2.message, false); }
    });
  }

  // ---------- визиты ----------

  async function loadVisits() {
    $('panel').innerHTML = '<div class="empty">Загрузка…</div>';
    try {
      var rows = await rpc('admin_list_visits', { pw: pw });
      var html = '<div class="bar">' +
        '<button id="vs-clear" class="danger">Очистить журнал</button>' +
        '<span class="muted">последние ' + (rows ? rows.length : 0) + '</span></div>' +
        '<div class="list">';
      if (!rows || !rows.length) html += '<div class="empty">Журнал пуст</div>';
      else rows.forEach(function (v) {
        html += '<div class="row"><div class="main">' +
          '<div class="top"><span class="tag">' + esc(evLabel(v.event)) + '</span> ' +
            '<b>' + esc(v.name || '—') + '</b> ' +
            '<span class="muted">' + esc(fmt(v.created_at)) + '</span></div>' +
          '<div class="muted small">' + esc(v.email || '') + ' · ' + esc(v.uid) + '</div>' +
        '</div></div>';
      });
      html += '</div>';
      $('panel').innerHTML = html;
      var clr = $('vs-clear');
      if (clr) clr.addEventListener('click', async function () {
        if (!confirm('Очистить весь журнал визитов?')) return;
        try {
          var n = await rpc('admin_clear_visits', { pw: pw });
          toast('Удалено: ' + n);
          loadVisits(); loadCounts();
        } catch (e) { toast(e.message, false); }
      });
    } catch (e) { errorBox(e); }
  }

  // ---------- лидерборд ----------

  async function loadLeaderboard() {
    $('panel').innerHTML = '<div class="empty">Загрузка…</div>';
    try {
      var rows = await rpc('admin_list_leaderboard', { pw: pw });
      var html = '<div class="list">';
      if (!rows || !rows.length) html += '<div class="empty">Пусто</div>';
      else rows.forEach(function (r, i) {
        html += '<div class="row"><div class="rank">#' + (i + 1) + '</div>' +
          '<div class="main">' +
            '<div class="top"><b>' + esc(r.name || '—') + '</b> ' +
              '<span class="muted">' + esc(r.best_altitude) + ' м · ур.' + esc(r.level) + '</span></div>' +
            '<div class="muted small">' + esc(r.uid) + '</div>' +
          '</div>' +
          '<div class="acts">' +
            '<button data-act="ren" data-uid="' + esc(r.uid) + '" data-name="' + esc(r.name || '') + '">Имя</button>' +
            '<button data-act="del" data-uid="' + esc(r.uid) + '" class="danger">Удалить</button>' +
          '</div></div>';
      });
      html += '</div>';
      $('panel').innerHTML = html;
      wireRows('admin_rename', 'admin_delete_leaderboard', loadLeaderboard);
    } catch (e) { errorBox(e); }
  }

  // ---------- профили ----------

  async function loadProfiles() {
    $('panel').innerHTML = '<div class="empty">Загрузка…</div>';
    try {
      var rows = await rpc('admin_list_profiles', { pw: pw });
      profilesCache = rows || [];
      var html = '<div class="list">';
      if (!rows || !rows.length) html += '<div class="empty">Профилей нет</div>';
      else rows.forEach(function (p) {
        html += '<div class="row"><div class="main">' +
          '<div class="top"><b>' + esc(p.name || '—') + '</b> ' +
            '<span class="muted">' + esc(p.best_altitude) + ' м · ур.' + esc(p.level) + ' · ' + esc(p.coins) + ' монет</span></div>' +
          '<div class="muted small">' + esc(p.uid) + ' · с ' + esc(fmt(p.created_at)) + '</div>' +
        '</div>' +
        '<div class="acts">' +
          '<button data-act="ren" data-uid="' + esc(p.uid) + '" data-name="' + esc(p.name || '') + '">Имя</button>' +
          '<button data-act="del" data-uid="' + esc(p.uid) + '" class="danger">Удалить</button>' +
        '</div></div>';
      });
      html += '</div>';
      $('panel').innerHTML = html;
      wireRows('admin_rename', 'admin_delete_profile', loadProfiles);
    } catch (e) { errorBox(e); }
  }

  function wireRows(renameRpc, deleteRpc, reload) {
    var btns = document.querySelectorAll('.acts button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', async function () {
        var act = this.getAttribute('data-act');
        var uid = this.getAttribute('data-uid');
        var name = this.getAttribute('data-name');
        try {
          if (act === 'del') {
            if (!confirm('Удалить запись ' + uid.slice(0, 8) + '…?')) return;
            var n = await rpc(deleteRpc, { pw: pw, p_uid: uid });
            toast('Удалено: ' + n);
          } else if (act === 'ren') {
            var nn = prompt('Новое имя:', name || '');
            if (nn === null) return;
            await rpc(renameRpc, { pw: pw, p_uid: uid, new_name: nn.trim() });
            toast('Имя обновлено');
          }
          reload(); loadCounts();
        } catch (e) { toast(e.message, false); }
      });
    }
  }

  // ---------- ежедневки ----------

  function fileToJpeg(file, cb) {
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      var max = 900;
      var w = img.naturalWidth, h = img.naturalHeight;
      var k = Math.min(1, max / Math.max(w, h));
      var cw = Math.max(1, Math.round(w * k));
      var ch = Math.max(1, Math.round(h * k));
      var cv = document.createElement('canvas');
      cv.width = cw; cv.height = ch;
      var cx = cv.getContext('2d');
      cx.fillStyle = '#fff';
      cx.fillRect(0, 0, cw, ch);
      cx.drawImage(img, 0, 0, cw, ch);
      URL.revokeObjectURL(url);
      var data = cv.toDataURL('image/jpeg', 0.72);
      cb(data.slice(data.indexOf(',') + 1));
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb(null); };
    img.src = url;
  }

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  async function loadDaily() {
    $('panel').innerHTML = '<div class="empty">Загрузка…</div>';
    try {
      var rows = await rpc('admin_daily_list', { pw: pw });
      var html = '<div class="card">' +
        '<h3>Добавить / заменить котозайца</h3>' +
        '<label class="lbl">Дата</label>' +
        '<input id="dl-day" type="date" value="' + todayStr() + '">' +
        '<label class="lbl">Заголовок</label>' +
        '<input id="dl-title" maxlength="80" placeholder="например: Котозаяц дня">' +
        '<label class="lbl">Подпись</label>' +
        '<input id="dl-caption" maxlength="200" placeholder="пара слов">' +
        '<label class="lbl">Картинка (сожмётся до 900px JPEG)</label>' +
        '<input id="dl-file" type="file" accept="image/*">' +
        '<div id="dl-prev"></div>' +
        '<button id="dl-save">Сохранить</button>' +
        '</div><div class="list" id="dl-list">';

      if (!rows || !rows.length) html += '<div class="empty">Пока ни одного</div>';
      else rows.forEach(function (d) {
        var src = 'data:' + (d.mime || 'image/jpeg') + ';base64,' + d.image_b64;
        html += '<div class="row">' +
          '<div class="thumb"><img src="' + src + '" alt=""></div>' +
          '<div class="main">' +
            '<div class="top"><b>' + esc(d.day) + '</b> ' +
              (d.visible ? '' : '<span class="tag hide">скрыт</span>') + '</div>' +
            '<div class="small">' + esc(d.title || '—') + '</div>' +
            '<div class="muted small">' + esc(d.caption || '') +
              ' · ' + Math.round(d.image_b64.length * 0.75 / 1024) + ' КБ</div>' +
          '</div>' +
          '<div class="acts">' +
            '<button data-act="hide" data-id="' + esc(d.id) + '" data-day="' + esc(d.day) + '">' +
              (d.visible ? 'Скрыть' : 'Показать') + '</button>' +
            '<button data-act="del" data-id="' + esc(d.id) + '" data-day="' + esc(d.day) + '" class="danger">Удалить</button>' +
          '</div></div>';
      });
      html += '</div>';
      $('panel').innerHTML = html;

      var fileEl = $('dl-file');
      var prev = $('dl-prev');
      fileEl.addEventListener('change', function () {
        prev.innerHTML = '';
        if (!fileEl.files || !fileEl.files[0]) return;
        fileToJpeg(fileEl.files[0], function (b64) {
          if (!b64) return toast('Не удалось прочитать файл', false);
          prev.innerHTML = '<img class="preview" src="data:image/jpeg;base64,' + b64 + '">';
        });
      });

      $('dl-save').addEventListener('click', function () {
        var f = fileEl.files && fileEl.files[0];
        if (!f) return toast('Выбери картинку', false);
        var btn = this;
        btn.disabled = true;
        btn.textContent = 'Сжимаю…';
        fileToJpeg(f, async function (b64) {
          if (!b64) {
            btn.disabled = false; btn.textContent = 'Сохранить';
            return toast('Ошибка файла', false);
          }
          btn.textContent = 'Отправляю…';
          try {
            await rpc('admin_daily_save', {
              pw: pw,
              p_day: $('dl-day').value,
              p_title: $('dl-title').value.trim(),
              p_caption: $('dl-caption').value.trim(),
              p_mime: 'image/jpeg',
              p_image_b64: b64
            });
            toast('Сохранено (' + Math.round(b64.length / 1024) + ' КБ)');
            loadDaily(); loadCounts();
          } catch (e) {
            toast(e.message, false);
            btn.disabled = false; btn.textContent = 'Сохранить';
          }
        });
      });

      $('dl-list').addEventListener('click', async function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        var id = Number(b.getAttribute('data-id'));
        var day = b.getAttribute('data-day');
        var act = b.getAttribute('data-act');
        try {
          if (act === 'del') {
            if (!confirm('Удалить запись за ' + day + '?')) return;
            var n = await rpc('admin_daily_delete', { pw: pw, ids: [id] });
            toast('Удалено: ' + n);
          } else if (act === 'hide') {
            var isHide = b.textContent === 'Скрыть';
            await rpc('admin_daily_visible', { pw: pw, ids: [id], p_visible: !isHide });
            toast(isHide ? 'Скрыто' : 'Показано');
          }
          loadDaily(); loadCounts();
        } catch (err) { toast(err.message, false); }
      });
    } catch (e) { errorBox(e); }
  }

  // ---------- инструменты ----------

  async function renderTools() {
    $('panel').innerHTML = '<div class="empty">Загрузка…</div>';
    try {
      var c = await rpc('admin_counts', { pw: pw });
      var daily = 0;
      try { daily = await rpc('admin_daily_count', { pw: pw }); } catch (e) {}
      var html = '<div class="card">' +
        '<h3>Сводка</h3>' +
        '<div class="grid">' +
          stat('Комментарии', c.comments) +
          stat('Скрытые', c.hidden) +
          stat('Визиты', c.visits) +
          stat('Профили', c.profiles) +
          stat('Лидерборд', c.leaderboard) +
          stat('Ежедневки', daily) +
        '</div>' +
        '<button id="ex-json">Скачать JSON (всё)</button>' +
        '<button id="reload-all" class="ghost">Обновить</button>' +
        '</div>' +
        '<div class="card">' +
          '<h3>Сменить пароль</h3>' +
          '<p class="muted">Из панели нельзя (это защита). В Supabase SQL Editor выполни:</p>' +
          '<pre>select public.admin_set_password(\'новый-пароль\');</pre>' +
        '</div>';
      $('panel').innerHTML = html;

      var ex = $('ex-json');
      if (ex) ex.addEventListener('click', async function () {
        try {
          var data = await rpc('admin_export', { pw: pw });
          var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'kotoz-export-' + new Date().toISOString().slice(0, 10) + '.json';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
          toast('Файл скачан');
        } catch (e) { toast(e.message, false); }
      });
      var ra = $('reload-all');
      if (ra) ra.addEventListener('click', function () { renderTools(); loadCounts(); });
    } catch (e) { errorBox(e); }
  }

  function stat(label, val) {
    return '<div class="stat"><div class="val">' + esc(val) + '</div>' +
      '<div class="lbl2">' + esc(label) + '</div></div>';
  }

  // ---------- запуск ----------

  document.addEventListener('DOMContentLoaded', function () {
    var form = $('gate-form');
    if (form) form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var p = $('gate-pw').value;
      if (!p) return;
      $('gate-msg').textContent = 'Проверяю…';
      var btn = $('gate-btn');
      if (btn) btn.disabled = true;
      var ok = await verify(p);
      if (btn) btn.disabled = false;
      if (ok) {
        pw = p;
        try { sessionStorage.setItem(PW_KEY, p); } catch (e) {}
        enter();
      } else {
        $('gate-msg').textContent = 'Неверный пароль';
      }
    });

    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        switchTab(this.getAttribute('data-tab'));
      });
    }
    var lo = $('logout');
    if (lo) lo.addEventListener('click', logout);

    init();
  });
})();
