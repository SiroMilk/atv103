/*
 * AnimeVietsub TV - Bootstrap Entrypoint (ES5)
 */

(function bootstrapAvsTv() {
  // Prevent double injection across frames or reload hooks
  if (window.__AVS_TV_LOADED__) return;

  // Polyfills first (needed in both top window and cross-origin player iframes on Chromium 47/56)
  AVS_PLAYER.installPolyfills();

  // Inside child iframes: install DevTools anti-detection shield + remote media bridge only
  if (window.top !== window.self) {
    window.__AVS_TV_LOADED__ = true;
    AVS_IFRAME_SHIELD.init();
    return;
  }

  window.__AVS_TV_LOADED__ = true;

  // Phase 1: Document-start hooks (before site scripts & ads run)
  AVS_BLOCKER.initEarly();
  AVS_UI.markHtmlActive();
  AVS_UI.injectCss(AVS_TV_CSS);

  // Phase 2: DOM Ready UI construction + Remote engine + Watch player fallback
  function onReady() {
    if (!document.body) {
      setTimeout(onReady, 50);
      return;
    }
    AVS_UI.injectCss(AVS_TV_CSS);
    AVS_BLOCKER.initDom();
    AVS_UI.initDom();
    AVS_PLAYER.initWatchPage();
    AVS_REMOTE.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }

  // Re-ensure CSS, clean ads, and ensure watch player mounted after full window load
  window.addEventListener('load', function () {
    AVS_BLOCKER.scrubAds(document);
    AVS_UI.initDom();
    AVS_PLAYER.ensurePlayerMounted();
  });
})();
