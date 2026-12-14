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
    'main section > a.viewall',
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

  function getScrollY() {
    return window.pageYOffset ||
      (document.scrollingElement && document.scrollingElement.scrollTop) ||
      (document.documentElement && document.documentElement.scrollTop) ||
      (document.body && document.body.scrollTop) || 0;
  }

  function getScrollX() {
    return window.pageXOffset ||
      (document.scrollingElement && document.scrollingElement.scrollLeft) ||
      (document.documentElement && document.documentElement.scrollLeft) ||
      (document.body && document.body.scrollLeft) || 0;
  }

  function setScrollY(y) {
    var target = y < 0 ? 0 : Math.round(y);
    try { window.scrollTo(0, target); } catch (e) {}
    try {
      if (document.scrollingElement) document.scrollingElement.scrollTop = target;
    } catch (e) {}
    try {
      if (document.documentElement) document.documentElement.scrollTop = target;
    } catch (e) {}
    try {
      if (document.body) document.body.scrollTop = target;
    } catch (e) {}
  }

  function isInsideTopbar(el) {
    var node = el;
    while (node && node !== document) {
      if (node.id === 'avstv-topbar') return true;
      node = node.parentNode;
    }
    return false;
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
    if (isInsideTopbar(el)) {
      return {
        left: r.left,
        top: r.top,
        right: r.right,
        bottom: r.bottom,
        width: r.width,
        height: r.height
      };
    }
    var sx = getScrollX();
    var sy = getScrollY();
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
    if (isInsideTopbar(el)) {
      setScrollY(0);
      return;
    }

    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || (document.documentElement && document.documentElement.clientHeight) || 720;
    var topMargin = 92;
    var bottomMargin = 64;

    if (r.top < topMargin || r.bottom > vh - bottomMargin) {
      var curY = getScrollY();
      var elAbsTop = r.top + curY;
      var safeHeight = vh - topMargin - bottomMargin;
      var targetY;

      if (r.height < safeHeight) {
        targetY = elAbsTop - topMargin - Math.round((safeHeight - r.height) / 2);
      } else {
        targetY = elAbsTop - topMargin - 12;
      }
      if (targetY < 0) targetY = 0;

      setScrollY(targetY);

      // Fallback for Tizen WebViews if window/body scrollTop did not move
      var afterY = getScrollY();
      if (Math.abs(afterY - curY) < 2 && Math.abs(targetY - curY) > 20) {
        try {
          el.scrollIntoView(r.top < topMargin);
        } catch (e) {}
      }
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
    } else if (el.focus && el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') {
      try { el.focus(); } catch (e) {}
    }
    scrollIntoSafeView(el);
  }

  function focusSearchInput() {
    var input = document.getElementById('avstv-search-input');
    if (!input) return;
    if (AVS_UI.isCinemaMode()) {
      AVS_UI.setCinemaMode(false);
    }
    setScrollY(0);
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
      return;
    }

    // Edge scroll fallback so pressing Down/Up at the edge still reveals remaining page content
    var vh = window.innerHeight || (document.documentElement && document.documentElement.clientHeight) || 720;
    if (direction === 'down') {
      setScrollY(getScrollY() + Math.round(vh * 0.5));
    } else if (direction === 'up') {
      setScrollY(Math.max(0, getScrollY() - Math.round(vh * 0.5)));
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
      var isBackupBtn = currentEl.parentNode && currentEl.parentNode.id === 'links-backup';
      if (
        href &&
        href !== '#' &&
        href.indexOf('javascript:') !== 0 &&
        !isBackupBtn &&
        (!currentEl.getAttribute('data-play') || typeof window.AnimeVsub !== 'function')
      ) {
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

  function consumeKey(e) {
    if (e.preventDefault) e.preventDefault();
    if (e.stopPropagation) e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
  }

  function resolveKeyCode(e) {
    var code = e.keyCode || e.which || 0;
    if (code) return code;
    var k = e.key || '';
    var K = AVS_CONFIG.keys;
    if (k === 'ArrowLeft' || k === 'Left') return K.LEFT;
    if (k === 'ArrowUp' || k === 'Up') return K.UP;
    if (k === 'ArrowRight' || k === 'Right') return K.RIGHT;
    if (k === 'ArrowDown' || k === 'Down') return K.DOWN;
    if (k === 'Enter') return K.ENTER;
    if (k === 'Escape' || k === 'XF86Back' || k === 'GoBack') return K.BACK_TIZEN;
    return 0;
  }

  function onKeyDown(e) {
    var code = resolveKeyCode(e);
    var K = AVS_CONFIG.keys;
    var active = document.activeElement;
    var inInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');

    if (inInput) {
      if (code === K.BACK_TIZEN || code === K.BACK_ESC) {
        consumeKey(e);
        active.blur();
        return;
      }
      if (code === K.DOWN) {
        consumeKey(e);
        active.blur();
        move('down');
        return;
      }
      return;
    }

    if (AVS_UI.isCinemaMode()) {
      if (code === K.BACK_TIZEN || code === K.BACK_ESC || code === K.BACK_BS || code === K.YELLOW) {
        consumeKey(e);
        AVS_UI.setCinemaMode(false);
        return;
      }
      if (code === K.GREEN || code === K.CH_UP) {
        consumeKey(e);
        AVS_UI.goToNextEpisode();
        return;
      }
      if (code === K.CH_DOWN) {
        consumeKey(e);
        AVS_UI.goToPrevEpisode();
        return;
      }
      if (code === K.PLAY_PAUSE || code === K.ENTER) { consumeKey(e); controlMedia('playpause'); return; }
      if (code === K.PLAY) { consumeKey(e); controlMedia('play'); return; }
      if (code === K.PAUSE) { consumeKey(e); controlMedia('pause'); return; }
      if (code === K.REWIND || code === K.LEFT) { consumeKey(e); controlMedia('rw'); return; }
      if (code === K.FAST_FORWARD || code === K.RIGHT) { consumeKey(e); controlMedia('ff'); return; }
      return;
    }

    if (code === K.LEFT) { consumeKey(e); move('left'); return; }
    if (code === K.RIGHT) { consumeKey(e); move('right'); return; }
    if (code === K.UP) { consumeKey(e); move('up'); return; }
    if (code === K.DOWN) { consumeKey(e); move('down'); return; }
    if (code === K.ENTER) { consumeKey(e); activateCurrent(); return; }

    if (code === K.BACK_TIZEN || code === K.BACK_ESC || code === K.BACK_BS) {
      consumeKey(e);
      handleBack();
      return;
    }

    if (code === K.RED) {
      consumeKey(e);
      focusSearchInput();
      return;
    }
    if (code === K.GREEN || code === K.CH_UP) {
      consumeKey(e);
      AVS_UI.goToNextEpisode();
      return;
    }
    if (code === K.CH_DOWN) {
      consumeKey(e);
      AVS_UI.goToPrevEpisode();
      return;
    }
    if (code === K.YELLOW) {
      consumeKey(e);
      AVS_UI.toggleCinemaMode();
      return;
    }
    if (code === K.BLUE) {
      consumeKey(e);
      window.location.href = '/';
      return;
    }

    if (code === K.PLAY_PAUSE) { consumeKey(e); controlMedia('playpause'); return; }
    if (code === K.PLAY) { consumeKey(e); controlMedia('play'); return; }
    if (code === K.PAUSE) { consumeKey(e); controlMedia('pause'); return; }
    if (code === K.REWIND) { consumeKey(e); controlMedia('rw'); return; }
    if (code === K.FAST_FORWARD) { consumeKey(e); controlMedia('ff'); return; }
  }

  function matchesSelector(el, selector) {
    if (!el || el.nodeType !== 1) return false;
    var fn = el.matches || el.webkitMatchesSelector || el.msMatchesSelector;
    if (!fn) return false;
    try { return fn.call(el, selector); } catch (e) { return false; }
  }

  function init() {
    registerTizenKeys();
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('message', function (e) {
      if (!e || !e.data || e.data.type !== 'avstv_key' || !e.data.keyCode) return;
      onKeyDown({ keyCode: e.data.keyCode });
    }, false);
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
