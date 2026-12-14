/*
 * AnimeVietsub TV - Samsung Tizen Remote Controller & Spatial Focus Engine (ES5)
 */

var AVS_REMOTE = (function () {
  var currentEl = null;

  var FOCUSABLE_SELECTORS = [
    '#avstv-topbar .avstv-focusable',
    'main section > .Top a.STPb',
    'article.TPost.Single a.watch_button_more',
    '#avstv-watch-controls .avstv-focusable',
    '#links-backup a',
    '#list-server ul.list-episode li.episode a.episode-link',
    'ul.MovieList > li.TPostMv > article.TPost > a',
    '.wp-pagenavi a'
  ].join(', ');

  function registerTizenKeys() {
    try {
      if (window.tizen && window.tizen.tvinputdevice) {
        var dev = window.tizen.tvinputdevice;
        for (var i = 0; i < AVS_CONFIG.tizenKeyNames.length; i++) {
          try {
            dev.registerKey(AVS_CONFIG.tizenKeyNames[i]);
          } catch (e) {}
        }
      }
    } catch (e) {}
  }

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    var st = window.getComputedStyle ? window.getComputedStyle(el) : null;
    if (st && (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0')) {
      return false;
    }
    return true;
  }

  function getCandidates() {
    var raw = document.querySelectorAll(FOCUSABLE_SELECTORS);
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      if (isVisible(raw[i])) {
        out.push(raw[i]);
      }
    }
    return out;
  }

  function toAbsRect(el) {
    var r = el.getBoundingClientRect();
    var sx = window.pageXOffset || document.documentElement.scrollLeft || 0;
    var sy = window.pageYOffset || document.documentElement.scrollTop || 0;
    return {
      left: r.left + sx,
      top: r.top + sy,
      right: r.right + sx,
      bottom: r.bottom + sy,
      width: r.width,
      height: r.height
    };
  }

  function scrollIntoSafeView(el) {
    if (!el || !el.getBoundingClientRect) return;
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight || 720;
    var topMargin = 110;
    var bottomMargin = 90;

    if (r.top < topMargin) {
      window.scrollBy(0, r.top - topMargin - 40);
    } else if (r.bottom > vh - bottomMargin) {
      window.scrollBy(0, r.bottom - (vh - bottomMargin) + 40);
    }
  }

  function clearFocusClass(el) {
    if (!el) return;
    el.className = (el.className || '').replace(/\bavstv-focused\b/g, '').replace(/\s+/g, ' ');
    if (el.id === 'avstv-search-input') {
      var box = document.getElementById('avstv-search-box');
      if (box) {
        box.className = box.className.replace(/\bavstv-focused\b/g, '').replace(/\s+/g, ' ');
      }
    }
  }

  function setFocus(el) {
    if (!el || !isVisible(el)) return;
    if (currentEl && currentEl !== el) {
      clearFocusClass(currentEl);
    }
    currentEl = el;
    if (el.className.indexOf('avstv-focused') === -1) {
      el.className = (el.className ? el.className + ' ' : '') + 'avstv-focused';
    }
    if (el.id === 'avstv-search-input') {
      var box = document.getElementById('avstv-search-box');
      if (box && box.className.indexOf('avstv-focused') === -1) {
        box.className += ' avstv-focused';
      }
    }
    scrollIntoSafeView(el);
  }

  function focusSearchInput() {
    var input = document.getElementById('avstv-search-input');
    if (!input) return;
    if (AVS_UI.isCinemaMode()) {
      AVS_UI.setCinemaMode(false);
    }
    window.scrollTo(0, 0);
    setFocus(input);
    try { input.focus(); } catch (e) {}
  }

  function focusInitial() {
    var preferred =
      document.querySelector('article.TPost.Single a.watch_button_more') ||
      document.getElementById('avstv-btn-cinema') ||
      document.querySelector('#list-server ul.list-episode li.episode a.episode-link.active') ||
      document.querySelector('ul.MovieList > li.TPostMv > article.TPost > a') ||
      document.getElementById('avstv-nav-home');

    if (preferred && isVisible(preferred)) {
      setFocus(preferred);
      return;
    }
    var all = getCandidates();
    if (all.length) {
      setFocus(all[0]);
    }
  }

  function move(direction) {
    var candidates = getCandidates();
    if (!candidates.length) return;

    if (!currentEl || !isVisible(currentEl)) {
      setFocus(candidates[0]);
      return;
    }

    var curRect = toAbsRect(currentEl);
    var filtered = [];
    var rects = [];
    for (var i = 0; i < candidates.length; i++) {
      if (candidates[i] === currentEl) continue;
      filtered.push(candidates[i]);
      rects.push(toAbsRect(candidates[i]));
    }

    var nextIdx = AVS_SPATIAL.findNextIndex(curRect, rects, direction);
    if (nextIdx !== -1) {
      setFocus(filtered[nextIdx]);
    }
  }

  function activateCurrent() {
    if (!currentEl) {
      focusInitial();
      return;
    }

    var action = currentEl.getAttribute('data-avstv-action');
    if (action === 'search') {
      focusSearchInput();
      return;
    }

    if (currentEl.id === 'avstv-search-input') {
      if (document.activeElement === currentEl && currentEl.value) {
        AVS_UI.navigateToSearch(currentEl.value);
      } else {
        try { currentEl.focus(); } catch (e) {}
      }
      return;
    }

    var tag = (currentEl.tagName || '').toUpperCase();
    if (tag === 'A') {
      var href = currentEl.getAttribute('href');
      if (href && href !== '#' && href.indexOf('javascript:') !== 0 && !currentEl.getAttribute('data-play')) {
        window.location.href = currentEl.href;
        return;
      }
    }

    try { currentEl.click(); } catch (e) {}
  }

  // Control JWPlayer or HTML5 <video> when directly accessible in same-origin DOM
  function controlMedia(action) {
    var jw = null;
    try {
      if (typeof window.jwplayer === 'function') {
        var inst = window.jwplayer();
        if (inst && typeof inst.getState === 'function') {
          jw = inst;
        }
      }
    } catch (e) {}

    if (jw) {
      try {
        var state = String(jw.getState() || '').toLowerCase();
        if (action === 'playpause') {
          jw.play(state !== 'playing');
        } else if (action === 'play') {
          jw.play(true);
        } else if (action === 'pause') {
          jw.pause(true);
        } else if (action === 'rw') {
          jw.seek(Math.max(0, (jw.getPosition() || 0) - 10));
        } else if (action === 'ff') {
          jw.seek((jw.getPosition() || 0) + 10);
        }
        return true;
      } catch (e) {}
    }

    var video = document.querySelector('#media-player video') || document.querySelector('video');
    if (video) {
      try {
        if (action === 'playpause') {
          if (video.paused) video.play(); else video.pause();
        } else if (action === 'play') {
          video.play();
        } else if (action === 'pause') {
          video.pause();
        } else if (action === 'rw') {
          video.currentTime = Math.max(0, (video.currentTime || 0) - 10);
        } else if (action === 'ff') {
          video.currentTime = (video.currentTime || 0) + 10;
        }
        return true;
      } catch (e) {}
    }

    // Fallback: best-effort postMessage to embedded iframe player
    var iframe = document.querySelector('#media-player iframe');
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage({ type: 'avstv_media', action: action }, '*');
      } catch (e) {}
    }
    return false;
  }

  function handleBack() {
    var active = document.activeElement;
    if (active && active.id === 'avstv-search-input') {
      try { active.blur(); } catch (e) {}
      return;
    }
    if (AVS_UI.isCinemaMode()) {
      AVS_UI.setCinemaMode(false);
      return;
    }
    if (window.history && window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  }

  function onKeyDown(e) {
    var code = e.keyCode || e.which;
    var K = AVS_CONFIG.keys;
    var active = document.activeElement;
    var inInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');

    // Allow normal typing inside search box except Down / Escape / Tizen Back
    if (inInput) {
      if (code === K.BACK_TIZEN || code === K.BACK_ESC) {
        e.preventDefault();
        active.blur();
        return;
      }
      if (code === K.DOWN) {
        e.preventDefault();
        active.blur();
        move('down');
        return;
      }
      return;
    }

    // Inside Cinema mode, only Back, Yellow, Green, Media keys, and Channel keys act
    if (AVS_UI.isCinemaMode()) {
      if (code === K.BACK_TIZEN || code === K.BACK_ESC || code === K.BACK_BS || code === K.YELLOW) {
        e.preventDefault();
        AVS_UI.setCinemaMode(false);
        return;
      }
      if (code === K.GREEN || code === K.CH_UP) {
        e.preventDefault();
        AVS_UI.goToNextEpisode();
        return;
      }
      if (code === K.CH_DOWN) {
        e.preventDefault();
        AVS_UI.goToPrevEpisode();
        return;
      }
      if (code === K.PLAY_PAUSE) { e.preventDefault(); controlMedia('playpause'); return; }
      if (code === K.PLAY) { e.preventDefault(); controlMedia('play'); return; }
      if (code === K.PAUSE) { e.preventDefault(); controlMedia('pause'); return; }
      if (code === K.REWIND || code === K.LEFT) { e.preventDefault(); controlMedia('rw'); return; }
      if (code === K.FAST_FORWARD || code === K.RIGHT) { e.preventDefault(); controlMedia('ff'); return; }
      return;
    }

    if (code === K.LEFT) { e.preventDefault(); move('left'); return; }
    if (code === K.RIGHT) { e.preventDefault(); move('right'); return; }
    if (code === K.UP) { e.preventDefault(); move('up'); return; }
    if (code === K.DOWN) { e.preventDefault(); move('down'); return; }
    if (code === K.ENTER) { e.preventDefault(); activateCurrent(); return; }

    if (code === K.BACK_TIZEN || code === K.BACK_ESC || code === K.BACK_BS) {
      e.preventDefault();
      handleBack();
      return;
    }

    if (code === K.RED) {
      e.preventDefault();
      focusSearchInput();
      return;
    }
    if (code === K.GREEN || code === K.CH_UP) {
      e.preventDefault();
      AVS_UI.goToNextEpisode();
      return;
    }
    if (code === K.CH_DOWN) {
      e.preventDefault();
      AVS_UI.goToPrevEpisode();
      return;
    }
    if (code === K.YELLOW) {
      e.preventDefault();
      AVS_UI.toggleCinemaMode();
      return;
    }
    if (code === K.BLUE) {
      e.preventDefault();
      window.location.href = '/';
      return;
    }

    if (code === K.PLAY_PAUSE) { e.preventDefault(); controlMedia('playpause'); return; }
    if (code === K.PLAY) { e.preventDefault(); controlMedia('play'); return; }
    if (code === K.PAUSE) { e.preventDefault(); controlMedia('pause'); return; }
    if (code === K.REWIND) { e.preventDefault(); controlMedia('rw'); return; }
    if (code === K.FAST_FORWARD) { e.preventDefault(); controlMedia('ff'); return; }
  }

  function matchesSelector(el, selector) {
    if (!el || el.nodeType !== 1) return false;
    var fn = el.matches || el.webkitMatchesSelector || el.msMatchesSelector;
    if (!fn) return false;
    try { return fn.call(el, selector); } catch (e) { return false; }
  }

  function init() {
    registerTizenKeys();
    document.addEventListener('keydown', onKeyDown, true);
    // Sync focus if user clicks with magic remote pointer or mouse
    document.addEventListener('mouseover', function (e) {
      var node = e.target;
      while (node && node !== document.body) {
        if (matchesSelector(node, FOCUSABLE_SELECTORS)) {
          setFocus(node);
          break;
        }
        node = node.parentNode;
      }
    }, false);

    setTimeout(focusInitial, 150);
  }

  return {
    init: init,
    focusInitial: focusInitial,
    move: move
  };
})();
