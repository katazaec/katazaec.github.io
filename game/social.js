// Аккаунт + журнал визитов + гостевые комментарии для «Симулятора».
// Подключается после cloud-config.js; рисует собственный виджет, разметку игры не трогает.
(function () {
  'use strict';

  var cfg = window.KOTOZ_SUPABASE || {};
  if (!cfg.url || !cfg.anonKey) return;

  var client = null;
  var session = null;
  var refs = {};
  var VISIT_KEY = 'sim_visit_ts';
  var VISIT_GAP = 30 * 60 * 1000;

  function mk(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function nick() {
    if (!session || !session.user) return '';
    var meta = session.user.user_metadata || {};
    if (meta.name) return String(meta.name);
    var email = session.user.email || '';
    return email.split('@')[0] || 'гость';
  }

  function userEmail() {
    return (session && session.user && session.user.email) || '';
  }

  function fmtTime(t) {
    try {
      var d = new Date(t);
      return d.toLocaleString('ru-RU', {
        day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return ''; }
  }

  function authErrorText(e) {
    var m = ((e && e.message) || '').toLowerCase();
    if (m.indexOf('invalid login') >= 0) return 'Неверная почта или пароль.';
    if (m.indexOf('email not confirmed') >= 0) return 'Почта не подтверждена — проверь письмо.';
    if (m.indexOf('already registered') >= 0) return 'Такая почта уже есть — нажми «Войти».';
    if (m.indexOf('password should be') >= 0) return 'Слишком короткий пароль (минимум 6 символов).';
    if (m.indexOf('invalid email') >= 0) return 'Похоже, почта введена с ошибкой.';
    if (m.indexOf('rate limit') >= 0) return 'Слишком много попыток, подожди минуту.';
    return 'Ошибка: ' + ((e && e.message) || 'неизвестно');
  }

  function msg(text, isErr) {
    if (!refs.msg) return;
    refs.msg.textContent = text || '';
    refs.msg.className = 'simst-msg' + (isErr ? ' err' : '');
  }

  function injectCSS() {
    var css = [
      '.simst-fab{position:fixed;right:12px;bottom:12px;z-index:9000;',
      'display:flex;align-items:center;gap:7px;padding:10px 16px;border-radius:999px;',
      'border:1px solid rgba(255,255,255,.22);background:rgba(15,15,24,.82);',
      'color:#fff;font:600 14px/1 "Segoe UI",Roboto,sans-serif;cursor:pointer;',
      'backdrop-filter:blur(10px);box-shadow:0 10px 26px -10px rgba(0,0,0,.8)}',
      '.simst-fab:active{transform:scale(.97)}',
      '.simst-panel{position:fixed;right:12px;bottom:66px;z-index:9001;width:min(360px,calc(100vw - 24px));',
      'max-height:min(72vh,620px);overflow:auto;padding:14px;border-radius:16px;',
      'background:rgba(14,14,22,.94);border:1px solid rgba(255,255,255,.16);color:#fff;',
      'font:14px/1.45 "Segoe UI",Roboto,sans-serif;backdrop-filter:blur(14px);',
      'box-shadow:0 24px 60px -18px rgba(0,0,0,.9);display:none}',
      '.simst-panel.open{display:block}',
      '.simst-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}',
      '.simst-head b{font-size:15px}',
      '.simst-x{border:0;background:transparent;color:#aab;font-size:22px;line-height:1;cursor:pointer;padding:0 4px}',
      '.simst-panel input,.simst-panel textarea{width:100%;box-sizing:border-box;margin:6px 0;padding:9px 11px;',
      'border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);',
      'color:#fff;font:14px/1.3 inherit;user-select:text;-webkit-user-select:text}',
      '.simst-panel textarea{resize:vertical;min-height:58px}',
      '.simst-row{display:flex;gap:8px;margin-top:4px}',
      '.simst-btn{flex:1;padding:9px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.2);',
      'background:rgba(255,255,255,.08);color:#fff;font:600 14px/1 inherit;cursor:pointer}',
      '.simst-btn.pri{background:linear-gradient(135deg,#8b5cf6,#6d28d9);border-color:transparent}',
      '.simst-btn[disabled]{opacity:.55;cursor:default}',
      '.simst-msg{min-height:18px;margin:8px 0 2px;font-size:12.5px;color:#9fe0b4}',
      '.simst-msg.err{color:#ff9d9d}',
      '.simst-me{margin:8px 0 4px;font-size:13px;color:#c9cfe0;word-break:break-all}',
      '.simst-sep{border:0;border-top:1px solid rgba(255,255,255,.12);margin:12px 0}',
      '.simst-list{margin:8px 0 10px;padding:0;list-style:none}',
      '.simst-item{padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)}',
      '.simst-item:last-child{border-bottom:0}',
      '.simst-item .who{display:flex;justify-content:space-between;gap:8px;align-items:baseline;',
      'font-size:12px;color:#9aa3b8;margin-bottom:3px}',
      '.simst-item .who b{color:#c4b5fd;font-size:12.5px;max-width:70%;overflow:hidden;',
      'text-overflow:ellipsis;white-space:nowrap}',
      '.simst-item .body{white-space:pre-wrap;word-break:break-word;font-size:13.5px}',
      '.simst-del{border:0;background:transparent;color:#ff8080;cursor:pointer;font-size:14px;padding:0 2px}',
      '.simst-empty{font-size:13px;color:#8b93a3;padding:6px 0}'
    ].join('');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  }

  function buildUI() {
    injectCSS();

    var fab = mk('button', 'simst-fab');
    fab.type = 'button';
    fab.textContent = '👤 Войти';
    fab.addEventListener('click', function () {
      refs.panel.classList.toggle('open');
      if (refs.panel.classList.contains('open')) loadComments();
    });
    refs.fab = fab;
    document.body.appendChild(fab);

    var panel = mk('div', 'simst-panel');
    refs.panel = panel;

    var head = mk('div', 'simst-head');
    head.appendChild(mk('b', null, 'Аккаунт и комментарии'));
    var x = mk('button', 'simst-x', '×');
    x.type = 'button';
    x.addEventListener('click', function () { panel.classList.remove('open'); });
    head.appendChild(x);
    panel.appendChild(head);

    var authBox = mk('div');
    refs.authBox = authBox;
    refs.email = mk('input');
    refs.email.type = 'email';
    refs.email.placeholder = 'почта';
    refs.email.autocomplete = 'email';
    refs.pass = mk('input');
    refs.pass.type = 'password';
    refs.pass.placeholder = 'пароль';
    refs.pass.autocomplete = 'current-password';
    authBox.appendChild(refs.email);
    authBox.appendChild(refs.pass);

    var row = mk('div', 'simst-row');
    var signIn = mk('button', 'simst-btn pri', 'Войти');
    signIn.type = 'button';
    var signUp = mk('button', 'simst-btn', 'Создать аккаунт');
    signUp.type = 'button';
    row.appendChild(signIn);
    row.appendChild(signUp);
    authBox.appendChild(row);

    refs.msg = mk('div', 'simst-msg');
    authBox.appendChild(refs.msg);
    refs.signIn = signIn;
    refs.signUp = signUp;
    signIn.addEventListener('click', doSignIn);
    signUp.addEventListener('click', doSignUp);
    panel.appendChild(authBox);

    var userBox = mk('div');
    refs.userBox = userBox;
    refs.me = mk('div', 'simst-me');
    userBox.appendChild(refs.me);
    var outBtn = mk('button', 'simst-btn', 'Выйти');
    outBtn.type = 'button';
    outBtn.addEventListener('click', doSignOut);
    userBox.appendChild(outBtn);
    panel.appendChild(userBox);

    panel.appendChild(mk('hr', 'simst-sep'));
    panel.appendChild(mk('div', null, 'Комментарии'));

    refs.list = mk('ul', 'simst-list');
    panel.appendChild(refs.list);

    refs.body = mk('textarea');
    refs.body.placeholder = 'Написать комментарий…';
    refs.body.maxLength = 500;
    panel.appendChild(refs.body);

    var send = mk('button', 'simst-btn pri', 'Отправить');
    send.type = 'button';
    send.addEventListener('click', postComment);
    panel.appendChild(send);

    document.body.appendChild(panel);
  }

  function renderAuth() {
    if (!refs.authBox) return;
    var logged = !!session;
    refs.authBox.style.display = logged ? 'none' : '';
    refs.userBox.style.display = logged ? '' : 'none';
    if (logged) {
      refs.me.textContent = 'Вошёл как ' + userEmail();
      refs.fab.textContent = '👤 ' + nick();
    } else {
      refs.fab.textContent = '👤 Войти';
    }
  }

  async function maybeVisit() {
    if (!session) return;
    var now = Date.now();
    var last = 0;
    try { last = Number(localStorage.getItem(VISIT_KEY) || 0); } catch (e) {}
    if (now - last < VISIT_GAP) return;
    await logVisit('visit');
  }

  async function logVisit(event) {
    if (!client || !session) return;
    try {
      await client.from('visits').insert({
        uid: session.user.id,
        name: nick(),
        email: userEmail(),
        event: event || 'login'
      });
      try { localStorage.setItem(VISIT_KEY, String(Date.now())); } catch (e) {}
    } catch (e) {
      console.warn('[social] журнал визитов:', e && e.message);
    }
  }

  async function upsertProfile() {
    if (!client || !session) return;
    try {
      await client.from('profiles').upsert(
        { uid: session.user.id, name: nick() },
        { onConflict: 'uid' }
      );
    } catch (e) {
      console.warn('[social] профиль:', e && e.message);
    }
  }

  async function doSignIn() {
    if (!client) return;
    var email = (refs.email.value || '').trim();
    var pass = refs.pass.value || '';
    if (!email || !pass) return msg('Введи почту и пароль', true);
    refs.signIn.disabled = true;
    msg('Вхожу…');
    try {
      var r = await client.auth.signInWithPassword({ email: email, password: pass });
      if (r.error) throw r.error;
      session = (r.data && r.data.session) || session;
      refs.pass.value = '';
      renderAuth();
      msg('Готово, ты в аккаунте');
      await logVisit('login');
      await upsertProfile();
      loadComments();
    } catch (e) {
      msg(authErrorText(e), true);
    } finally {
      refs.signIn.disabled = false;
    }
  }

  async function doSignUp() {
    if (!client) return;
    var email = (refs.email.value || '').trim();
    var pass = refs.pass.value || '';
    if (!email || !pass) return msg('Введи почту и пароль', true);
    if (pass.length < 6) return msg('Пароль минимум 6 символов', true);
    refs.signUp.disabled = true;
    msg('Создаю аккаунт…');
    try {
      var redirect = window.location.origin + window.location.pathname;
      var r = await client.auth.signUp(
        { email: email, password: pass },
        { emailRedirectTo: redirect }
      );
      if (r.error) throw r.error;
      var u = r.data && r.data.user;
      if (u && u.identities && u.identities.length === 0) {
        msg('Такая почта уже есть — нажми «Войти»', true);
        return;
      }
      var s = r.data && r.data.session;
      refs.pass.value = '';
      if (s) {
        session = s;
        renderAuth();
        msg('Аккаунт создан');
        await logVisit('signup');
        await upsertProfile();
        loadComments();
      } else {
        msg('Аккаунт создан. Проверь почту, подтверди адрес — потом войди.');
      }
    } catch (e) {
      msg(authErrorText(e), true);
    } finally {
      refs.signUp.disabled = false;
    }
  }

  async function doSignOut() {
    if (!client) return;
    try { await client.auth.signOut(); } catch (e) {}
    session = null;
    renderAuth();
    msg('Вышел из аккаунта');
    loadComments();
  }

  function renderComments(rows) {
    var list = refs.list;
    list.textContent = '';
    if (!rows || !rows.length) {
      list.appendChild(mk('li', 'simst-empty', 'Пока ни одного комментария.'));
      return;
    }
    var myId = session && session.user ? session.user.id : null;
    rows.forEach(function (c) {
      var li = mk('li', 'simst-item');
      var who = mk('div', 'who');
      who.appendChild(mk('b', null, c.author_name || 'аноним'));
      var right = mk('span');
      right.appendChild(document.createTextNode(fmtTime(c.created_at) + ' '));
      if (myId && c.author_uid === myId) {
        var del = mk('button', 'simst-del', '×');
        del.type = 'button';
        del.title = 'Удалить';
        del.addEventListener('click', function () { deleteComment(c.id); });
        right.appendChild(del);
      }
      who.appendChild(right);
      li.appendChild(who);
      li.appendChild(mk('div', 'body', c.body));
      list.appendChild(li);
    });
  }

  async function loadComments() {
    if (!client || !refs.list) return;
    try {
      var r = await client
        .from('comments')
        .select('id,author_uid,author_name,body,created_at')
        .order('created_at', { ascending: false })
        .limit(60);
      if (r.error) {
        if (r.error.code === '42P01') {
          refs.list.textContent = '';
          refs.list.appendChild(mk('li', 'simst-empty', 'Таблица комментариев ещё не создана в Supabase.'));
        } else {
          refs.list.textContent = '';
          refs.list.appendChild(mk('li', 'simst-empty', 'Не загрузилось: ' + r.error.message));
        }
        return;
      }
      renderComments(r.data || []);
    } catch (e) {
      console.warn('[social] комментарии:', e && e.message);
    }
  }

  async function postComment() {
    if (!client) return;
    if (!session) return msg('Войди, чтобы писать комментарии', true);
    var text = (refs.body.value || '').trim();
    if (!text) return msg('Пустой комментарий', true);
    if (text.length > 500) return msg('Максимум 500 символов', true);
    msg('');
    refs.body.disabled = true;
    try {
      var r = await client.from('comments').insert({
        profile_uid: session.user.id,
        author_uid: session.user.id,
        author_name: nick(),
        body: text
      });
      if (r.error) throw r.error;
      refs.body.value = '';
      await loadComments();
    } catch (e) {
      msg('Не отправилось: ' + ((e && e.message) || 'ошибка'), true);
    } finally {
      refs.body.disabled = false;
    }
  }

  async function deleteComment(id) {
    if (!client || !session) return;
    try {
      var r = await client.from('comments').delete().eq('id', id);
      if (r.error) throw r.error;
      await loadComments();
    } catch (e) {
      msg('Не удалилось: ' + ((e && e.message) || 'ошибка'), true);
    }
  }

  async function init() {
    try {
      var mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      var create = mod.createClient || (mod.default && mod.default.createClient);
      client = create(cfg.url, cfg.anonKey);

      buildUI();

      var r = await client.auth.getSession();
      session = r.data && r.data.session;
      renderAuth();
      loadComments();
      if (session) maybeVisit();

      client.auth.onAuthStateChange(function (_evt, s) {
        session = s;
        renderAuth();
        if (s) { upsertProfile(); maybeVisit(); }
      });
    } catch (e) {
      console.warn('[social] init:', e && e.message);
    }
  }

  init();
})();
