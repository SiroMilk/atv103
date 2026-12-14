/*
 * AnimeVietsub TV - 10-Foot UI Builder & Helpers (ES5)
 */

var AVS_UI = (function () {
  var toastTimer = null;
  var cinemaActive = false;

  function injectCss(cssText) {
    var existing = document.getElementById('avstv-style');
    var host = document.head || document.documentElement;
    if (!host) return;
    if (existing) {
      // Keep our stylesheet last in <head> so it always wins cascade over site CSS
      if (document.head && existing.parentNode !== document.head) {
        document.head.appendChild(existing);
      } else if (document.head && document.head.lastChild !== existing) {
        document.head.appendChild(existing);
      }
      return;
    }
    var style = document.createElement('style');
    style.id = 'avstv-style';
    style.type = 'text/css';
    style.appendChild(document.createTextNode(cssText));
    host.appendChild(style);
  }

  function markHtmlActive() {
    var root = document.documentElement;
    if (root && root.className.indexOf('avstv-active') === -1) {
      root.className = (root.className ? root.className + ' ' : '') + 'avstv-active';
    }
    // Strip light-mode class so TV stays in dark theme
    if (root && root.className.indexOf('light-mode') !== -1) {
      root.className = root.className.replace(/\blight-mode(-pre)?\b/g, '');
    }
  }

  function showToast(msg, durationMs) {
    var el = document.getElementById('avstv-toast');
    if (!el && document.body) {
      el = document.createElement('div');
      el.id = 'avstv-toast';
      document.body.appendChild(el);
    }
    if (!el) return;
    el.textContent = String(msg || '');
    el.style.display = 'block';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.style.display = 'none';
    }, durationMs || 2600);
  }

  function navigateToSearch(rawQuery) {
    var q = String(rawQuery || '').replace(/^\s+|\s+$/g, '');
    if (!q) {
      showToast('Nh\u1eadp t\u00ean anime c\u1ea7n t\u00ecm');
      return;
    }
    var encoded = encodeURIComponent(q).replace(/%20/g, '+');
    window.location.href = window.location.origin + '/tim-kiem/' + encoded + '/';
  }

  function buildTopBar() {
    if (!document.body || document.getElementById('avstv-topbar')) return;

    var bar = document.createElement('div');
    bar.id = 'avstv-topbar';

    var brand = document.createElement('a');
    brand.className = 'avstv-brand';
    brand.href = '/';
    brand.innerHTML = 'Anime<span>Vietsub</span>';
    bar.appendChild(brand);

    var nav = document.createElement('div');
    nav.className = 'avstv-nav-links';

    var path = window.location.pathname || '/';
    for (var i = 0; i < AVS_CONFIG.navItems.length; i++) {
      var item = AVS_CONFIG.navItems[i];
      var btn = document.createElement(item.href ? 'a' : 'button');
      btn.id = item.id;
      btn.className = 'avstv-nav-item avstv-focusable';
      btn.textContent = item.label;
      if (item.href) {
        btn.href = item.href;
        if (
          (item.href === '/' && (path === '/' || path === '')) ||
          (item.href !== '/' && path.indexOf(item.href) === 0)
        ) {
          btn.className += ' avstv-nav-current';
        }
      } else {
        btn.type = 'button';
        btn.setAttribute('data-avstv-action', item.action);
      }
      nav.appendChild(btn);
    }
    bar.appendChild(nav);

    var searchBox = document.createElement('div');
    searchBox.className = 'avstv-search-box';
    searchBox.id = 'avstv-search-box';

    var input = document.createElement('input');
    input.id = 'avstv-search-input';
    input.className = 'avstv-focusable';
    input.type = 'text';
    input.placeholder = 'T\u00ecm anime...';
    input.setAttribute('autocomplete', 'off');
    input.addEventListener('keydown', function (e) {
      if (e.keyCode === AVS_CONFIG.keys.ENTER) {
        e.preventDefault();
        e.stopPropagation();
        navigateToSearch(input.value);
      }
    });
    searchBox.appendChild(input);
    bar.appendChild(searchBox);

    document.body.insertBefore(bar, document.body.firstChild);
  }

  function findActiveEpisodeLink() {
    var byClass =
      document.querySelector('#list-server ul.list-episode li.episode a.episode-link.active') ||
      document.querySelector('#list-server ul.list-episode li.episode.active a.episode-link');
    if (byClass) return byClass;

    var epId = '';
    if (window.filmInfo && window.filmInfo.episodeID) {
      epId = String(window.filmInfo.episodeID);
    } else if (window.PLAYER_DATA && window.PLAYER_DATA.episode_id) {
      epId = String(window.PLAYER_DATA.episode_id);
    }
    if (epId) {
      var byId = document.querySelector('#list-server ul.list-episode a.episode-link[data-id="' + epId + '"]');
      if (byId) return byId;
    }

    var path = window.location.pathname || '';
    var links = document.querySelectorAll('#list-server ul.list-episode a.episode-link');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (path && href && href.indexOf(path) !== -1) {
        return links[i];
      }
    }
    return null;
  }

  function highlightActiveEpisode() {
    var active = findActiveEpisodeLink();
    if (active && active.className.indexOf('active') === -1) {
      active.className = (active.className ? active.className + ' ' : '') + 'active';
    }
  }

  function findEpisodeNeighbors() {
    var active = findActiveEpisodeLink();
    var prevUrl = '';
    var nextUrl = '';

    if (active) {
      var li = active.parentNode;
      var prevLi = li ? li.previousElementSibling : null;
      var nextLi = li ? li.nextElementSibling : null;
      if (prevLi) {
        var prevA = prevLi.querySelector('a.episode-link');
        if (prevA && prevA.href) prevUrl = prevA.href;
      }
      if (nextLi) {
        var nextA = nextLi.querySelector('a.episode-link');
        if (nextA && nextA.href) nextUrl = nextA.href;
      }
    }

    return { prevUrl: prevUrl, nextUrl: nextUrl };
  }

  function goToNextEpisode() {
    var nb = findEpisodeNeighbors();
    if (nb.nextUrl) {
      window.location.href = nb.nextUrl;
      return true;
    }
    var origNext = document.getElementById('btn-nextepisode');
    if (origNext) {
      origNext.click();
      return true;
    }
    showToast('\u0110\u00e3 \u1edf t\u1eadp m\u1edbi nh\u1ea5t');
    return false;
  }

  function goToPrevEpisode() {
    var nb = findEpisodeNeighbors();
    if (nb.prevUrl) {
      window.location.href = nb.prevUrl;
      return true;
    }
    showToast('\u0110\u00e3 \u1edf t\u1eadp \u0111\u1ea7u ti\u00ean');
    return false;
  }

  function setCinemaMode(enabled) {
    var box = document.getElementById('media-player-box');
    if (!box) return false;
    cinemaActive = !!enabled;
    var root = document.documentElement;
    if (cinemaActive) {
      if (root.className.indexOf('avstv-cinema') === -1) {
        root.className += ' avstv-cinema';
      }
      var frame = box.querySelector('iframe');
      if (frame && frame.focus) {
        try { frame.focus(); } catch (e) {}
      }
      showToast('Ch\u1ebf \u0111\u1ed9 to\u00e0n m\u00e0n h\u00ecnh (b\u1ea5m Back ho\u1eb7c V\u00e0ng \u0111\u1ec3 tho\u00e1t)', 2400);
    } else {
      root.className = root.className.replace(/\bavstv-cinema\b/g, '').replace(/\s+/g, ' ');
    }
    var btn = document.getElementById('avstv-btn-cinema');
    if (btn) {
      btn.textContent = cinemaActive ? 'Thu nh\u1ecf' : 'Ph\u00f3ng to';
    }
    return cinemaActive;
  }

  function toggleCinemaMode() {
    return setCinemaMode(!cinemaActive);
  }

  function isCinemaMode() {
    return cinemaActive;
  }

  function buildWatchControls() {
    var box = document.getElementById('media-player-box');
    if (!box || document.getElementById('avstv-watch-controls')) return;

    var bar = document.createElement('div');
    bar.id = 'avstv-watch-controls';

    var btnPrev = document.createElement('button');
    btnPrev.type = 'button';
    btnPrev.id = 'avstv-btn-prev';
    btnPrev.className = 'avstv-ctrl-btn avstv-focusable';
    btnPrev.textContent = '\u23ee T\u1eadp tr\u01b0\u1edbc';
    btnPrev.addEventListener('click', function () {
      goToPrevEpisode();
    });

    var btnNext = document.createElement('button');
    btnNext.type = 'button';
    btnNext.id = 'avstv-btn-next';
    btnNext.className = 'avstv-ctrl-btn avstv-focusable';
    btnNext.textContent = 'T\u1eadp ti\u1ebfp \u23ed';
    btnNext.addEventListener('click', function () {
      goToNextEpisode();
    });

    var btnCinema = document.createElement('button');
    btnCinema.type = 'button';
    btnCinema.id = 'avstv-btn-cinema';
    btnCinema.className = 'avstv-ctrl-btn avstv-focusable';
    btnCinema.textContent = 'Ph\u00f3ng to';
    btnCinema.addEventListener('click', function () {
      toggleCinemaMode();
    });

    bar.appendChild(btnPrev);
    bar.appendChild(btnNext);
    bar.appendChild(btnCinema);

    if (box.parentNode) {
      box.parentNode.insertBefore(bar, box.nextSibling);
    }
  }

  function buildHintBar() {
    if (!document.body || document.getElementById('avstv-hintbar')) return;

    var isWatch = !!document.getElementById('media-player-box');
    var bar = document.createElement('div');
    bar.id = 'avstv-hintbar';

    var html =
      '<span class="avstv-hint-item"><span class="avstv-dot avstv-dot-red"></span>T\u00ecm ki\u1ebfm</span>';
    if (isWatch) {
      html +=
        '<span class="avstv-hint-item"><span class="avstv-dot avstv-dot-green"></span>T\u1eadp ti\u1ebfp</span>' +
        '<span class="avstv-hint-item"><span class="avstv-dot avstv-dot-yellow"></span>Ph\u00f3ng to</span>';
    }
    html +=
      '<span class="avstv-hint-item"><span class="avstv-dot avstv-dot-blue"></span>Trang ch\u1ee7</span>' +
      '<span class="avstv-hint-item">OK: Ch\u1ecdn &nbsp;|&nbsp; Back: Quay l\u1ea1i</span>';

    bar.innerHTML = html;
    document.body.appendChild(bar);
  }

  function initDom() {
    markHtmlActive();
    buildTopBar();
    buildWatchControls();
    highlightActiveEpisode();
    buildHintBar();
  }

  return {
    injectCss: injectCss,
    markHtmlActive: markHtmlActive,
    initDom: initDom,
    showToast: showToast,
    navigateToSearch: navigateToSearch,
    goToNextEpisode: goToNextEpisode,
    goToPrevEpisode: goToPrevEpisode,
    setCinemaMode: setCinemaMode,
    toggleCinemaMode: toggleCinemaMode,
    isCinemaMode: isCinemaMode
  };
})();
