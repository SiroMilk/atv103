/*
 * AnimeVietsub TV - ES5 Compatibility Polyfills & Watch Player Fallback (Chromium 47/56)
 * Fixes infinite "Đang tải phim" spinner when site's pl.watchbk2.js fails to parse/run
 * on Samsung Tizen 3.0 (Chromium 47) & Tizen 4.0 (Chromium 56).
 */

var AVS_PLAYER = (function () {
  var mounted = false;
  var backupBound = false;
  var backupLoaded = false;

  function installPolyfills() {
    if (!String.prototype.padStart) {
      String.prototype.padStart = function (targetLength, padString) {
        var str = String(this);
        var len = targetLength >> 0;
        var pad = String(typeof padString !== 'undefined' ? padString : ' ');
        if (str.length >= len || !pad) return str;
        var needed = len - str.length;
        var prefix = '';
        while (prefix.length < needed) {
          prefix += pad;
        }
        return prefix.slice(0, needed) + str;
      };
    }

    if (!String.prototype.padEnd) {
      String.prototype.padEnd = function (targetLength, padString) {
        var str = String(this);
        var len = targetLength >> 0;
        var pad = String(typeof padString !== 'undefined' ? padString : ' ');
        if (str.length >= len || !pad) return str;
        var needed = len - str.length;
        var suffix = '';
        while (suffix.length < needed) {
          suffix += pad;
        }
        return str + suffix.slice(0, needed);
      };
    }

    if (!String.prototype.includes) {
      String.prototype.includes = function (search, start) {
        if (search instanceof RegExp) return false;
        return this.indexOf(search, start || 0) !== -1;
      };
    }

    if (!Array.prototype.includes) {
      Array.prototype.includes = function (searchElement, fromIndex) {
        var len = this.length >>> 0;
        if (len === 0) return false;
        var n = fromIndex | 0;
        var k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);
        while (k < len) {
          if (this[k] === searchElement || (this[k] !== this[k] && searchElement !== searchElement)) {
            return true;
          }
          k++;
        }
        return false;
      };
    }

    if (typeof window.IntersectionObserver === 'undefined') {
      window.IntersectionObserver = function (callback) {
        this._cb = callback;
      };
      window.IntersectionObserver.prototype.observe = function (el) {
        var self = this;
        setTimeout(function () {
          try {
            if (typeof self._cb === 'function') {
              self._cb([{ isIntersecting: true, target: el, intersectionRatio: 1 }], self);
            }
          } catch (e) {}
        }, 120);
      };
      window.IntersectionObserver.prototype.unobserve = function () {};
      window.IntersectionObserver.prototype.disconnect = function () {};
    }
  }

  function hasActivePlayer() {
    var box = document.getElementById('media-player');
    if (!box) return false;
    return !!(
      box.querySelector('iframe') ||
      box.querySelector('video') ||
      box.querySelector('.jwplayer')
    );
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function extractInlinePlayerData() {
    if (window.PLAYER_DATA && window.PLAYER_DATA.playTech) {
      return window.PLAYER_DATA;
    }
    try {
      var scripts = document.getElementsByTagName('script');
      for (var i = 0; i < scripts.length; i++) {
        var txt = scripts[i].textContent || scripts[i].innerHTML || '';
        if (txt.indexOf('PLAYER_DATA') === -1) continue;
        var m = txt.match(/window\.PLAYER_DATA\s*=\s*(\{[\s\S]*?\})\s*;/);
        if (m && m[1]) {
          var parsed = JSON.parse(m[1]);
          if (parsed && parsed.playTech) {
            window.PLAYER_DATA = parsed;
            return parsed;
          }
        }
      }
    } catch (e) {}
    return null;
  }

  function extractWatchMeta() {
    var epId = '';
    var filmId = '';
    var epHash = '';

    if (window.filmInfo) {
      if (window.filmInfo.episodeID) epId = String(window.filmInfo.episodeID);
      if (window.filmInfo.filmID) filmId = String(window.filmInfo.filmID);
    }
    if (!epId && window._epID) epId = String(window._epID);
    if (!epHash && window._epHash) epHash = String(window._epHash);

    if (!epId || !filmId || !epHash) {
      try {
        var scripts = document.getElementsByTagName('script');
        for (var i = 0; i < scripts.length; i++) {
          var txt = scripts[i].textContent || '';
          if (!epId) {
            var mEp = txt.match(/filmInfo\.episodeID\s*=\s*parseInt\(['"](\d+)['"]\)/) ||
                      txt.match(/window\._epID\s*=\s*(\d+)/);
            if (mEp) epId = mEp[1];
          }
          if (!filmId) {
            var mFilm = txt.match(/filmInfo\.filmID\s*=\s*parseInt\(['"](\d+)['"]\)/);
            if (mFilm) filmId = mFilm[1];
          }
          if (!epHash) {
            var mHash = txt.match(/window\._epHash\s*=\s*['"]([^'"]+)['"]/);
            if (mHash) epHash = mHash[1];
          }
        }
      } catch (e) {}
    }

    if (!epHash && epId) {
      var a = document.querySelector('#list-server ul.list-episode a.episode-link[data-id="' + epId + '"]');
      if (a) epHash = a.getAttribute('data-hash') || '';
    }

    return { epId: epId, filmId: filmId, epHash: epHash };
  }

  function postForm(url, params, onOk, onErr) {
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('POST', url, true);
      xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8');
      xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            var data = JSON.parse(xhr.responseText);
            if (onOk) onOk(data);
          } catch (e) {
            if (onErr) onErr(e);
          }
        } else if (onErr) {
          onErr(new Error('HTTP ' + xhr.status));
        }
      };

      var pairs = [];
      for (var k in params) {
        if (Object.prototype.hasOwnProperty.call(params, k)) {
          pairs.push(encodeURIComponent(k) + '=' + encodeURIComponent(params[k]));
        }
      }
      xhr.send(pairs.join('&'));
    } catch (e) {
      if (onErr) onErr(e);
    }
  }

  function renderPlayerData(f) {
    var box = document.getElementById('media-player');
    if (!box || !f) return false;

    var loader = document.getElementById('player-loading');
    if (loader) loader.style.display = 'none';

    var tech = String(f.playTech || '').toLowerCase();

    if (tech === 'iframe' && typeof f.link === 'string' && f.link) {
      box.innerHTML =
        '<iframe id="avstv-player-iframe" src="' + escapeAttr(f.link) +
        '" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen="allowfullscreen" allow="autoplay; fullscreen" tabindex="0"></iframe>';
      mounted = true;
      return true;
    }

    if (tech === 'embed' && typeof f.link === 'string' && f.link) {
      var url = f.link;
      if (url.indexOf('drive.google.com') !== -1) {
        url = url.replace('/view', '/preview').replace('drive.google.com', 'docs.google.com');
      } else if (url.indexOf('youtube.com') !== -1 && url.indexOf('watch?v=') !== -1) {
        url = url.replace('watch?v=', 'embed/') + '?autoplay=1';
      }
      box.innerHTML =
        '<iframe id="avstv-player-iframe" src="' + escapeAttr(url) +
        '" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen="allowfullscreen" allow="autoplay; fullscreen" tabindex="0"></iframe>';
      mounted = true;
      return true;
    }

    if ((tech === 'api' || tech === 'all') && f.link) {
      if (typeof f.link === 'string') {
        box.innerHTML =
          '<div style="display:table;width:100%;height:100%;background:#000;color:#f1f5f9;text-align:center;">' +
          '<span style="display:table-cell;vertical-align:middle;font-size:22px;padding:24px;">' + f.link + '</span></div>';
        mounted = true;
        return true;
      }

      if (Object.prototype.toString.call(f.link) === '[object Array]' && f.link.length > 0) {
        var sources = [];
        for (var i = 0; i < f.link.length; i++) {
          var item = f.link[i];
          if (item && item.file) {
            sources.push({
              file: String(item.file).replace('&http', 'http'),
              label: item.label || 'HD',
              type: item.type || 'hls'
            });
          }
        }
        if (sources.length) {
          if (typeof window.jwplayer === 'function') {
            try {
              window.jwplayer('media-player').setup({
                sources: sources,
                width: '100%',
                height: '100%',
                autostart: true
              });
              mounted = true;
              return true;
            } catch (e) {}
          }
          box.innerHTML =
            '<video controls="controls" autoplay="autoplay" playsinline="playsinline" style="width:100%;height:100%;background:#000;" src="' +
            escapeAttr(sources[0].file) + '"></video>';
          mounted = true;
          return true;
        }
      }
    }

    return false;
  }

  function bindBackupSwitcher() {
    if (backupBound) return;
    var container = document.getElementById('links-backup');
    if (!container) return;
    backupBound = true;

    container.addEventListener('click', function (e) {
      if (typeof window.AnimeVsub === 'function') return;
      var target = e.target;
      while (target && target !== container) {
        if (target.tagName && target.tagName.toUpperCase() === 'A') {
          e.preventDefault();
          var links = container.querySelectorAll('a');
          for (var i = 0; i < links.length; i++) {
            links[i].className = (links[i].className || '').replace(/\bactive\b/g, '').replace(/\s+/g, ' ');
          }
          target.className = (target.className ? target.className + ' ' : '') + 'active';

          var bId = target.getAttribute('data-id') || '';
          var bPlay = target.getAttribute('data-play') || '';
          var bHref = target.getAttribute('data-href') || '';
          postForm(
            window.location.origin + '/ajax/player',
            { link: bHref, play: bPlay, id: bId, backuplinks: 1 },
            function (res) {
              if (res && res.success == 1) {
                renderPlayerData(res);
              }
            }
          );
          return;
        }
        target = target.parentNode;
      }
    }, false);
  }

  function loadBackupServers(epId) {
    if (backupLoaded || !epId) return;
    var container = document.getElementById('links-backup');
    if (!container) return;
    if (container.querySelectorAll('a').length > 0) {
      backupLoaded = true;
      return;
    }
    backupLoaded = true;
    postForm(
      window.location.origin + '/ajax/player',
      { episodeId: epId, backup: 1 },
      function (res) {
        if (res && res.success == 1 && res.html) {
          container.innerHTML = res.html;
          bindBackupSwitcher();
        }
      }
    );
  }

  function ensurePlayerMounted() {
    var box = document.getElementById('media-player');
    if (!box) return;

    bindBackupSwitcher();

    if (hasActivePlayer()) {
      mounted = true;
      return;
    }

    var data = extractInlinePlayerData();
    var meta = extractWatchMeta();

    if (data && renderPlayerData(data)) {
      if (meta.epId || data.episode_id) {
        loadBackupServers(meta.epId || String(data.episode_id));
      }
      return;
    }

    if (meta.epHash && meta.filmId) {
      postForm(
        window.location.origin + '/ajax/player',
        { link: meta.epHash, id: meta.filmId },
        function (res) {
          if (res && !hasActivePlayer()) {
            renderPlayerData(res);
          }
          if (meta.epId) loadBackupServers(meta.epId);
        }
      );
    }
  }

  function initWatchPage() {
    if (!document.getElementById('media-player')) return;
    // Give site's own script a brief window; if pl.watchbk2.js failed to parse on Chromium 47/56, take over cleanly
    setTimeout(function () {
      if (!hasActivePlayer() && typeof window.AnimeVsub !== 'function') {
        ensurePlayerMounted();
      }
    }, 450);

    setTimeout(function () {
      if (!hasActivePlayer()) {
        ensurePlayerMounted();
      }
    }, 1400);
  }

  return {
    installPolyfills: installPolyfills,
    initWatchPage: initWatchPage,
    ensurePlayerMounted: ensurePlayerMounted,
    extractInlinePlayerData: extractInlinePlayerData,
    renderPlayerData: renderPlayerData,
    hasActivePlayer: hasActivePlayer
  };
})();
