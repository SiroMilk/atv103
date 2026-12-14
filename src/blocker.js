/*
 * AnimeVietsub TV - Document-Start Ad, Popup & Lag Blocker (ES5)
 */

var AVS_BLOCKER = (function () {
  var removedCount = 0;

  function matchesList(str, list) {
    if (!str) return false;
    var low = String(str).toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (low.indexOf(list[i].toLowerCase()) !== -1) {
        return true;
      }
    }
    return false;
  }

  function isBlockedUrl(url) {
    return matchesList(url, AVS_CONFIG.blockedUrlPatterns);
  }

  function isBlockedWs(url) {
    return matchesList(url, AVS_CONFIG.blockedWsPatterns);
  }

  // Pre-seed ad cookies so site scripts (adx.js, PopupManager) treat quotas as exhausted
  function seedSuppressionCookies() {
    try {
      var farFuture = new Date(Date.now() + 86400000 * 30).toUTCString();
      document.cookie = 'adxPop=99; path=/; expires=' + farFuture;
      document.cookie = '_popup_index=99; path=/; expires=' + farFuture;
      document.cookie = '_preload-ads-1=1; path=/; expires=' + farFuture;
      document.cookie = '_preload-ads-2=1; path=/; expires=' + farFuture;
    } catch (e) {}
  }

  // Block popunders via window.open
  function patchWindowOpen() {
    var noopOpen = function () {
      return null;
    };
    try {
      Object.defineProperty(window, 'open', {
        configurable: true,
        writable: false,
        value: noopOpen
      });
    } catch (e) {
      try { window.open = noopOpen; } catch (e2) {}
    }
  }

  // Suppress pl.watchbk2.js old-browser alert() so Chromium 47/56 never freezes on a modal dialog
  function patchAlert() {
    var origAlert = window.alert;
    window.alert = function (msg) {
      var text = String(msg || '');
      if (
        text.indexOf('qu\u00e1 c\u0169') !== -1 ||
        text.indexOf('C\u1ea2NH B\u00c1O') !== -1 ||
        text.indexOf('ES6') !== -1 ||
        text.indexOf('Web Crypto') !== -1 ||
        text.indexOf('tr\u00ecnh duy\u1ec7t') !== -1
      ) {
        return;
      }
      if (typeof AVS_UI !== 'undefined' && AVS_UI.showToast) {
        AVS_UI.showToast(text);
        return;
      }
      if (typeof origAlert === 'function') {
        try { origAlert.call(window, text); } catch (e) {}
      }
    };
  }

  // Stub WebSocket connections to Centrifugo comment server to save TV CPU/RAM
  function patchWebSocket() {
    var OrigWS = window.WebSocket;
    if (typeof OrigWS !== 'function') return;

    function DummyWebSocket(url) {
      this.url = url;
      this.readyState = 3; // CLOSED
      this.bufferedAmount = 0;
      this.protocol = '';
      this.extensions = '';
      this.binaryType = 'blob';
    }
    DummyWebSocket.prototype.send = function () {};
    DummyWebSocket.prototype.close = function () {};
    DummyWebSocket.prototype.addEventListener = function () {};
    DummyWebSocket.prototype.removeEventListener = function () {};
    DummyWebSocket.CONNECTING = 0;
    DummyWebSocket.OPEN = 1;
    DummyWebSocket.CLOSING = 2;
    DummyWebSocket.CLOSED = 3;

    var PatchedWS = function (url, protocols) {
      if (isBlockedWs(url)) {
        return new DummyWebSocket(url);
      }
      if (arguments.length > 1) {
        return new OrigWS(url, protocols);
      }
      return new OrigWS(url);
    };
    PatchedWS.prototype = OrigWS.prototype;
    PatchedWS.CONNECTING = 0;
    PatchedWS.OPEN = 1;
    PatchedWS.CLOSING = 2;
    PatchedWS.CLOSED = 3;

    try {
      window.WebSocket = PatchedWS;
    } catch (e) {}
  }

  // Intercept dynamically inserted ad/comment scripts & ad iframes
  function patchDomInsertion() {
    var origAppend = Node.prototype.appendChild;
    var origInsert = Node.prototype.insertBefore;

    function shouldBlockNode(node) {
      if (!node || node.nodeType !== 1) return false;
      var tag = (node.tagName || '').toUpperCase();
      var id = node.id || '';
      if (id.indexOf('_preload-ads') === 0 || id === 'pc-catfixx' || id === 'mobile-catfixx' || id === 'mobile-catfish-top') {
        return true;
      }
      if (tag === 'SCRIPT') {
        var src = node.src || (node.getAttribute && node.getAttribute('src')) || '';
        if (isBlockedUrl(src)) return true;
        var text = node.textContent || '';
        if (text.indexOf('class PopupManager') !== -1 || text.indexOf('Popup Advertisement Manager') !== -1) {
          return true;
        }
      }
      if (tag === 'IFRAME' || tag === 'IMG') {
        var msrc = node.src || (node.getAttribute && node.getAttribute('src')) || '';
        if (isBlockedUrl(msrc)) return true;
      }
      if (tag === 'A') {
        var href = node.href || (node.getAttribute && node.getAttribute('href')) || '';
        if (isBlockedUrl(href)) return true;
      }
      return false;
    }

    Node.prototype.appendChild = function (child) {
      if (shouldBlockNode(child)) {
        removedCount++;
        return child;
      }
      return origAppend.call(this, child);
    };

    Node.prototype.insertBefore = function (child, ref) {
      if (shouldBlockNode(child)) {
        removedCount++;
        return child;
      }
      return origInsert.call(this, child, ref);
    };
  }

  // Prevent PopupManager global from activating even if parsed inline
  function neutralizeGlobals() {
    try {
      if (!window.AvsComment) {
        window.AvsComment = {
          init: function () { return null; }
        };
      }
    } catch (e) {}
  }

  // Block clicks on ad links or popunder triggers during capture phase
  function installClickGuard() {
    document.addEventListener('click', function (e) {
      var target = e.target;
      while (target && target !== document) {
        if (target.tagName && target.tagName.toUpperCase() === 'A') {
          var href = target.getAttribute('href') || '';
          var id = target.id || '';
          if (isBlockedUrl(href) || /^bb\d+$/.test(id)) {
            e.preventDefault();
            e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            return false;
          }
        }
        target = target.parentNode;
      }
    }, true);
  }

  function removeElement(el) {
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
      removedCount++;
    }
  }

  function scrubAds(root) {
    var scope = root || document;
    if (!scope || !scope.querySelectorAll) return;

    var selectors = AVS_CONFIG.adSelectors;
    for (var i = 0; i < selectors.length; i++) {
      try {
        var nodes = scope.querySelectorAll(selectors[i]);
        for (var j = 0; j < nodes.length; j++) {
          removeElement(nodes[j]);
        }
      } catch (e) {}
    }

    // Remove any full-screen fixed overlays injected with huge z-index (popup ads)
    try {
      var divs = scope.querySelectorAll('body > div[style*="99999"], body > div[style*="fixed"]');
      for (var k = 0; k < divs.length; k++) {
        var d = divs[k];
        if (!d.id || d.id.indexOf('avstv-') !== 0) {
          var st = d.getAttribute('style') || '';
          if (st.indexOf('99999') !== -1 || st.indexOf('100vw') !== -1) {
            removeElement(d);
          }
        }
      }
    } catch (e) {}
  }

  function startObserver() {
    if (typeof MutationObserver === 'undefined') return;
    var scheduled = false;
    var observer = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      setTimeout(function () {
        scheduled = false;
        scrubAds(document);
      }, 120);
    });

    var target = document.documentElement || document.body;
    if (target) {
      observer.observe(target, { childList: true, subtree: true });
    }
  }

  function initEarly() {
    seedSuppressionCookies();
    patchWindowOpen();
    patchAlert();
    patchWebSocket();
    patchDomInsertion();
    neutralizeGlobals();
    installClickGuard();
  }

  function initDom() {
    scrubAds(document);
    startObserver();
  }

  return {
    initEarly: initEarly,
    initDom: initDom,
    scrubAds: scrubAds,
    isBlockedUrl: isBlockedUrl,
    isBlockedWs: isBlockedWs,
    getRemovedCount: function () { return removedCount; }
  };
})();
