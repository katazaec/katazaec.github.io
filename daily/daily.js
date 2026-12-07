// Ежедневные котозайцы: читаем base64-картинки из Supabase и рисуем галерею.
(function () {
  'use strict';

  var cfg = window.KOTOZ_SUPABASE || {};
  var stateEl = document.getElementById('state');
  var latestEl = document.getElementById('latest');
  var gridEl = document.getElementById('grid');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtDay(d) {
    try {
      var dt = new Date(d + 'T12:00:00');
      if (isNaN(dt.getTime())) return d;
      return dt.toLocaleDateString('ru-RU', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      });
    } catch (e) { return d; }
  }

  function src(d) {
    return 'data:' + (d.mime || 'image/jpeg') + ';base64,' + d.image_b64;
  }

  function lightbox(d) {
    var ov = document.createElement('div');
    ov.className = 'lb';
    ov.innerHTML = '<div class="lb-inner"><img src="' + src(d) + '" alt="">' +
      '<div class="lb-cap"><b>' + esc(d.title || '') + '</b>' +
      '<span>' + esc(fmtDay(d.day)) + '</span></div></div>';
    function close() { ov.remove(); document.body.style.overflow = ''; }
    ov.addEventListener('click', close);
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
  }

  function render(rows) {
    if (!rows || !rows.length) {
      stateEl.textContent = 'Пока пусто — загляни позже.';
      return;
    }
    var top = rows[0];
    latestEl.innerHTML = '<article class="latest">' +
      '<img src="' + src(top) + '" alt="">' +
      '<div class="meta"><div class="day">' + esc(fmtDay(top.day)) + '</div>' +
      '<h2>' + esc(top.title || 'Котозаяц дня') + '</h2>' +
      (top.caption ? '<p>' + esc(top.caption) + '</p>' : '') +
      '</div></article>';
    latestEl.querySelector('.latest').addEventListener('click', function () { lightbox(top); });

    var rest = rows.slice(1);
    if (!rest.length) return;
    gridEl.innerHTML = rest.map(function (d, i) {
      return '<article class="cell" data-i="' + i + '">' +
        '<img loading="lazy" src="' + src(d) + '" alt="">' +
        '<div class="cday">' + esc(d.day) + '</div></article>';
    }).join('');
    var cells = gridEl.querySelectorAll('.cell');
    for (var i = 0; i < cells.length; i++) {
      (function (el) {
        el.addEventListener('click', function () {
          lightbox(rest[Number(el.getAttribute('data-i'))]);
        });
      })(cells[i]);
    }
  }

  async function init() {
    if (!cfg.url || !cfg.anonKey) {
      stateEl.textContent = 'Нет cloud-config.js — страница не подключена к базе.';
      return;
    }
    try {
      var mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      var create = mod.createClient || (mod.default && mod.default.createClient);
      var client = create(cfg.url, cfg.anonKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
      });
      var r = await client
        .from('daily_catbunnies')
        .select('id,day,title,caption,mime,image_b64')
        .eq('visible', true)
        .order('day', { ascending: false })
        .limit(24);

      if (r.error) {
        if (r.error.code === '42P01') {
          stateEl.textContent = 'Таблица ещё не создана — выполни game/daily-schema.sql в Supabase.';
        } else {
          stateEl.textContent = 'Ошибка загрузки: ' + r.error.message;
        }
        return;
      }
      stateEl.textContent = '';
      render(r.data || []);
    } catch (e) {
      stateEl.textContent = 'Не загрузилось: ' + e.message;
    }
  }

  init();
})();
