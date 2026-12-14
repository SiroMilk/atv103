/*
 * AnimeVietsub TV - Bootstrap Entrypoint (ES5)
 */

(function bootstrapAvsTv() {
  // Prevent double injection across frames or reload hooks
  if (window.__AVS_TV_LOADED__) return;

  // Only execute in the top-level AnimeVietsub window (never break cross-origin video iframes)
  if (window.top !== window.self) return;

  window.__AVS_TV_LOADED__ = true;

  // Phase 1: Polyfills + Document-start hooks (before site scripts & ads run)
  AVS_PLAYER.installPolyfills();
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
