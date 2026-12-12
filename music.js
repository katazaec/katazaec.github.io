// Фоновая музыка сайта: один трек на всех страницах, кнопка mute, память позиции.
(function () {
  'use strict';

  var SRC = '/assets/music/cake-race.mp3?v=20261207d';
  var VOLUME = 0.28;
  var MUTE_KEY = 'site_music_muted';
  var POS_KEY = 'site_music_pos';

  var audio = new Audio();
  audio.src = SRC;
  audio.loop = true;
  audio.volume = VOLUME;
  audio.preload = 'auto';

  var muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) {}
  audio.muted = muted;

  var btn = null;
  var started = false;

  function paint() {
    if (!btn) return;
    btn.textContent = muted ? '🔇' : '🔊';
    btn.title = muted ? 'Включить музыку' : 'Выключить музыку';
    btn.setAttribute('aria-label', btn.title);
  }

  function ensureBtn() {
    if (btn || !document.body) return;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'site-music-btn';
    btn.style.cssText = [
      'position:fixed', 'left:12px', 'bottom:12px', 'z-index:9000',
      'width:44px', 'height:44px', 'border-radius:50%',
      'border:1px solid rgba(255,255,255,.22)',
      'background:rgba(15,15,24,.82)', 'color:#fff',
      'font-size:19px', 'line-height:1', 'cursor:pointer',
      'display:flex', 'align-items:center', 'justify-content:center',
      'backdrop-filter:blur(10px)',
      'box-shadow:0 10px 26px -10px rgba(0,0,0,.8)'
    ].join(';');
    btn.addEventListener('click', function () {
      muted = !muted;
      audio.muted = muted;
      try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) {}
      if (!muted) start();
      paint();
    });
    document.body.appendChild(btn);
    paint();
  }

  function savePos() {
    try { sessionStorage.setItem(POS_KEY, String(audio.currentTime || 0)); } catch (e) {}
  }

  function restorePos() {
    try {
      var t = Number(sessionStorage.getItem(POS_KEY) || 0);
      if (t > 0 && isFinite(t)) audio.currentTime = Math.min(t, (audio.duration || t + 1) - 0.25);
    } catch (e) {}
  }

  function start() {
    if (started || muted) return;
    var p = audio.play();
    if (p && p.catch) {
      p.then(function () { started = true; }).catch(function () { started = false; });
    } else {
      started = true;
    }
  }

  function armAutostart() {
    start();
    var unlock = function () {
      start();
      if (started) {
        document.removeEventListener('pointerdown', unlock, true);
        document.removeEventListener('keydown', unlock, true);
        document.removeEventListener('touchstart', unlock, true);
      }
    };
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
    document.addEventListener('touchstart', unlock, true);

    audio.addEventListener('play', function () { started = true; }, { once: true });
  }

  audio.addEventListener('loadedmetadata', function () {
    restorePos();
    if (!muted) armAutostart();
  }, { once: true });

  window.addEventListener('pagehide', savePos);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') savePos();
  });

  function boot() {
    if (!muted) start();
    audio.addEventListener('loadedmetadata', function () { if (!muted) start(); }, { once: true });
    ensureBtn();
    if (!muted) armAutostart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
