// ==UserScript==
// @name         AnimeVietsub TV (10-Foot UI + Remote + AdBlock)
// @namespace    https://animevietsub.xyz/
// @version      1.0.0
// @description  Smart TV 10-foot UI, remote D-pad control, and ad/lag blocker for AnimeVietsub
// @match        *://animevietsub.*/*
// @match        *://*.animevietsub.*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
/* AnimeVietsub TV for TizenBrew (Tizen 3.0/4.0 ES5 Bundle) */
(function () {
  "use strict";
  var AVS_TV_CSS = "[id^=\"_preload-ads\"],.popup-icon-close,#pc-catfixx,.pc-catfixx,.pc_catfix_adv,#hide_catfix,#mobile-catfixx,#mobile-catfish-top,#hide_catfish,#invideo_wrapper,#close-and-play,.Adv,.Ads,.ad-center-header,.ad-center-980,.header-ads-pc,.header-ads-mobile,.ads_player,.bellow_ads_player,.below-player,.below-playerm,.ads-300,.ads-banner,.ads-textlink,.ballon-ck,#float_content_left,#float_content_right,#kwybox12,#kwybpkrw,#kwvim5do,#__clb-1832980,.__clb-1988212,#__clb-1832983,.modern-anime-container,aside.widget-area,#activity-home,#comments,.avs-comment-section,#recentCommentsSection,footer.Footer,.MovieListTopCn,.MovieListSldCn,.TPMvCn,.social-button,.announcement,.notif-300,.watch-notice,.box-content.alerts,.alert.alert-info,#episode-search,#episode-search-meta,#loading,header.Header.MnBrCn{display:none !important;visibility:hidden !important;height:0 !important;overflow:hidden !important}html.avstv-active{background:#090d16 !important;background-color:#090d16 !important;height:auto !important;min-height:100% !important;overflow-x:hidden !important;overflow-y:auto !important;margin:0 !important;padding:0 !important}html.avstv-active body{background:#090d16 !important;background-color:#090d16 !important;color:#f1f5f9 !important;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,\"Helvetica Neue\",Arial,sans-serif !important;font-size:18px !important;line-height:1.45 !important;margin:0 !important;padding:0 !important;height:auto !important;min-height:100% !important;overflow:visible !important;position:static !important}html.avstv-active *{box-sizing:border-box !important}html.avstv-active #Tp-Wp,html.avstv-active .Body.Container,html.avstv-active .Content,html.avstv-active .TpRwCont,html.avstv-active .TpRwCont > main{width:100% !important;max-width:100% !important;height:auto !important;overflow:visible !important;margin:0 !important;padding:0 !important;float:none !important;background:transparent !important;border:none !important;box-shadow:none !important}html.avstv-active .Body.Container{max-width:1720px !important;width:91% !important;margin:0 auto !important;padding:90px 0 44px 0 !important}#avstv-topbar{position:fixed;top:0;left:0;right:0;height:74px;z-index:9000;background-color:#0b101d;border-bottom:1px solid #1b253a;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;padding:0 4.5%}.avstv-brand{font-size:30px;font-weight:800;letter-spacing:-0.5px;color:#ffffff;text-decoration:none;white-space:nowrap;margin-right:36px}.avstv-brand span{color:#00e5ff;text-shadow:0 0 18px rgba(0,229,255,0.55)}.avstv-nav-links{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-flex:1 1 auto;flex:1 1 auto}.avstv-nav-item{display:inline-block;color:#cbd5e1 !important;text-decoration:none !important;font-size:21px;font-weight:600;padding:10px 20px;margin-right:12px;border-radius:10px;border:2px solid transparent;background:transparent;cursor:pointer;white-space:nowrap}.avstv-nav-item.avstv-nav-current{color:#00e5ff !important}.avstv-search-box{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;background:#131c2e;border:2px solid #24334d;border-radius:999px;padding:0 18px;height:48px;width:340px}#avstv-search-input{width:100%;height:42px;background:transparent !important;border:none !important;outline:none !important;color:#f8fafc !important;font-size:18px !important;padding:0 8px !important;margin:0 !important}#avstv-search-input::-webkit-input-placeholder{color:#64748b}.avstv-focused,html.avstv-active a.avstv-focused,html.avstv-active button.avstv-focused,html.avstv-active div.avstv-focused,html.avstv-active input.avstv-focused{outline:none !important;border-color:#00e5ff !important;box-shadow:0 0 0 3px #00e5ff,0 0 24px rgba(0,229,255,0.55) !important;z-index:50 !important;position:relative !important}.avstv-nav-item.avstv-focused{background-color:#0d2b3e !important;color:#ffffff !important}.avstv-search-box.avstv-focused{border-color:#00e5ff !important;box-shadow:0 0 0 3px #00e5ff,0 0 20px rgba(0,229,255,0.45) !important}html.avstv-active main section{margin:0 0 42px 0 !important;padding:0 !important;background:transparent !important;border:none !important}html.avstv-active main section > .Top{display:-webkit-flex !important;display:flex !important;-webkit-flex-wrap:wrap !important;flex-wrap:wrap !important;-webkit-align-items:center !important;align-items:center !important;margin:0 0 22px 0 !important;padding:0 !important;background:transparent !important;border:none !important}html.avstv-active main section > .Top h1,html.avstv-active main section > .Top h2{font-size:30px !important;font-weight:800 !important;color:#ffffff !important;margin:0 24px 8px 0 !important;padding:0 !important;text-transform:none !important;background:transparent !important}html.avstv-active main section > .Top h1 i,html.avstv-active main section > .Top h2 i{color:#00e5ff !important;margin-left:8px}html.avstv-active main section > .Top a.STPb{display:inline-block !important;font-size:17px !important;font-weight:600 !important;color:#94a3b8 !important;background:#131c2e !important;border:2px solid #22304a !important;border-radius:999px !important;padding:7px 18px !important;margin:0 10px 8px 0 !important;text-decoration:none !important}html.avstv-active main section > .Top a.STPb.Current{background:#082f49 !important;border-color:#00e5ff !important;color:#00e5ff !important}html.avstv-active ul.MovieList{display:-webkit-flex !important;display:flex !important;-webkit-flex-wrap:wrap !important;flex-wrap:wrap !important;list-style:none !important;margin:0 -10px !important;padding:0 !important}html.avstv-active ul.MovieList > li.TPostMv{width:20% !important;max-width:20% !important;padding:0 10px 26px 10px !important;margin:0 !important;float:none !important;display:block !important}html.avstv-active ul.MovieList > li.TPostMv > article.TPost{background:transparent !important;margin:0 !important;padding:0 !important;border:none !important}html.avstv-active ul.MovieList > li.TPostMv > article.TPost > a{display:block !important;background:#111827 !important;border-radius:14px !important;overflow:hidden !important;border:3px solid #1c283d !important;text-decoration:none !important;-webkit-transition:-webkit-transform 0.14s ease,border-color 0.14s ease;transition:transform 0.14s ease,border-color 0.14s ease}html.avstv-active ul.MovieList > li.TPostMv > article.TPost > a.avstv-focused{-webkit-transform:scale(1.05) !important;transform:scale(1.05) !important;background:#162238 !important}html.avstv-active ul.MovieList > li.TPostMv .Image{position:relative !important;width:100% !important;padding-top:145% !important;margin:0 !important;overflow:hidden !important;background:#0d1524 !important}html.avstv-active ul.MovieList > li.TPostMv .Image figure{position:absolute !important;top:0 !important;left:0 !important;width:100% !important;height:100% !important;margin:0 !important;padding:0 !important}html.avstv-active ul.MovieList > li.TPostMv .Image figure:before,html.avstv-active ul.MovieList > li.TPostMv .Image figure:after{display:none !important}html.avstv-active ul.MovieList > li.TPostMv .Image img{position:absolute !important;top:0 !important;left:0 !important;width:100% !important;height:100% !important;object-fit:cover !important;border-radius:0 !important}html.avstv-active ul.MovieList > li.TPostMv .mli-eps{position:absolute !important;top:10px !important;right:10px !important;left:auto !important;bottom:auto !important;width:auto !important;height:auto !important;border-radius:8px !important;background:#00d8ff !important;color:#04131f !important;font-size:14px !important;font-weight:800 !important;line-height:1.2 !important;padding:5px 10px !important;text-transform:uppercase !important;box-shadow:0 4px 12px rgba(0,0,0,0.45) !important}html.avstv-active ul.MovieList > li.TPostMv .mli-eps i{font-style:normal !important;font-size:14px !important;display:inline !important;margin-left:4px !important;color:#04131f !important}html.avstv-active ul.MovieList > li.TPostMv .anime-extras{position:absolute !important;top:10px !important;left:10px !important;background:rgba(9,13,22,0.85) !important;color:#fbbf24 !important;border-radius:8px !important;padding:4px 8px !important;font-size:14px !important;font-weight:700 !important}html.avstv-active ul.MovieList > li.TPostMv h2.Title{font-size:18px !important;font-weight:700 !important;color:#f8fafc !important;line-height:1.32 !important;height:48px !important;overflow:hidden !important;margin:12px 12px 4px 12px !important;padding:0 !important;text-align:left !important}html.avstv-active ul.MovieList > li.TPostMv span.Year{display:block !important;font-size:14px !important;color:#94a3b8 !important;margin:0 12px 12px 12px !important;text-align:left !important}html.avstv-active main section > a.viewall{display:inline-block !important;margin:4px 0 12px 0 !important;padding:11px 28px !important;font-size:18px !important;font-weight:700 !important;color:#e2e8f0 !important;background:#131c2e !important;border:2px solid #263552 !important;border-radius:999px !important;text-decoration:none !important}html.avstv-active main section > a.viewall.avstv-focused{background:#082f49 !important;color:#ffffff !important}html.avstv-active .wp-pagenavi{display:-webkit-flex !important;display:flex !important;-webkit-flex-wrap:wrap !important;flex-wrap:wrap !important;-webkit-justify-content:center !important;justify-content:center !important;margin:24px 0 10px 0 !important}html.avstv-active .wp-pagenavi a,html.avstv-active .wp-pagenavi span{display:inline-block !important;min-width:52px !important;height:48px !important;line-height:44px !important;text-align:center !important;font-size:18px !important;font-weight:700 !important;background:#131c2e !important;color:#e2e8f0 !important;border:2px solid #24334d !important;border-radius:10px !important;margin:0 6px 10px 6px !important;padding:0 16px !important;text-decoration:none !important}html.avstv-active .wp-pagenavi span.current{background:#082f49 !important;border-color:#00e5ff !important;color:#00e5ff !important}html.avstv-active article.TPost.Single{position:relative !important;background:#111827 !important;border:1px solid #1f2d45 !important;border-radius:18px !important;padding:32px !important;margin:0 0 32px 0 !important;overflow:hidden !important}html.avstv-active article.TPost.Single .TPostBg{opacity:0.14 !important}html.avstv-active article.TPost.Single header{position:relative !important;z-index:2 !important;padding-left:240px !important;min-height:310px !important}html.avstv-active article.TPost.Single header .Image{position:absolute !important;top:0 !important;left:0 !important;width:210px !important}html.avstv-active article.TPost.Single header .Image img{width:210px !important;height:300px !important;object-fit:cover !important;border-radius:12px !important;border:2px solid #25344f !important}html.avstv-active article.TPost.Single header h1.Title{font-size:36px !important;font-weight:800 !important;color:#ffffff !important;margin:0 0 6px 0 !important}html.avstv-active article.TPost.Single header h2.SubTitle{font-size:20px !important;color:#94a3b8 !important;margin:0 0 18px 0 !important}html.avstv-active article.TPost.Single header .Description{font-size:19px !important;line-height:1.55 !important;color:#cbd5e1 !important;max-height:150px !important;overflow:hidden !important;margin-bottom:20px !important}html.avstv-active article.TPost.Single a.watch_button_more{display:inline-block !important;position:static !important;margin-top:14px !important;width:210px !important;height:56px !important;line-height:52px !important;text-align:center !important;font-size:22px !important;font-weight:800 !important;background:#00d8ff !important;color:#04131f !important;border:3px solid #00e5ff !important;border-radius:12px !important;text-decoration:none !important;text-transform:uppercase !important}html.avstv-active article.TPost.Single a.watch_button_more.avstv-focused{background:#ffffff !important;color:#04131f !important;-webkit-transform:scale(1.06) !important;transform:scale(1.06) !important}html.avstv-active .MovieInfo.TPost.Single{background:#111827 !important;border:1px solid #1f2d45 !important;border-radius:16px !important;padding:24px !important;margin-bottom:30px !important}html.avstv-active #watch-block{background:transparent !important;margin:0 0 28px 0 !important;padding:0 !important}html.avstv-active #media-player-box{position:relative !important;width:100% !important;max-width:1240px !important;height:0 !important;padding-top:56.25% !important;margin:0 auto 20px auto !important;background:#000000 !important;border:2px solid #233350 !important;border-radius:16px !important;overflow:hidden !important;box-shadow:0 18px 46px rgba(0,0,0,0.65) !important}html.avstv-active #media-player-box > #media-player{position:absolute !important;top:0 !important;left:0 !important;width:100% !important;height:100% !important}html.avstv-active #media-player iframe,html.avstv-active #media-player video{width:100% !important;height:100% !important;border:0 !important}html.avstv-active #watch-block .MovieTabNav.ControlPlayer{display:none !important}#avstv-watch-controls{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;max-width:1240px;margin:0 auto 22px auto}.avstv-ctrl-btn{display:inline-block;background:#162033;color:#f1f5f9 !important;border:2px solid #2a3a57;border-radius:999px;font-size:19px;font-weight:700;padding:12px 26px;margin:0 8px 10px 8px;cursor:pointer;text-decoration:none !important}.avstv-ctrl-btn.avstv-focused{background:#082f49 !important;color:#ffffff !important}html.avstv-active #links-backup{display:-webkit-flex !important;display:flex !important;-webkit-flex-wrap:wrap !important;flex-wrap:wrap !important;-webkit-justify-content:center !important;justify-content:center !important;-webkit-align-items:center !important;align-items:center !important;margin:0 auto 22px auto !important;max-width:1240px !important;color:#cbd5e1 !important;font-size:18px !important;font-weight:600 !important}html.avstv-active #links-backup span,html.avstv-active #links-backup p,html.avstv-active #links-backup strong,html.avstv-active #links-backup label{color:#cbd5e1 !important;font-size:18px !important;margin:0 10px 0 0 !important}html.avstv-active #links-backup a{display:inline-block !important;height:auto !important;min-height:44px !important;line-height:22px !important;background:#131c2e !important;color:#e2e8f0 !important;border:2px solid #263552 !important;border-radius:10px !important;padding:10px 22px !important;margin:4px 8px !important;font-size:17px !important;font-weight:700 !important;text-decoration:none !important;vertical-align:middle !important;box-shadow:none !important;text-shadow:none !important}html.avstv-active #links-backup a.active{background:#082f49 !important;border-color:#00e5ff !important;color:#00e5ff !important}html.avstv-active #list-server{max-width:1240px !important;margin:0 auto 32px auto !important;padding:22px 24px !important;background:#0f1624 !important;border:1px solid #1e2c44 !important;border-radius:16px !important}html.avstv-active #list-server input[type=\"text\"],html.avstv-active #list-server input[type=\"search\"]{display:none !important}html.avstv-active #list-server .schedule-enhanced{background:#131d30 !important;border:1px solid #1f304d !important;border-radius:12px !important;padding:12px 18px !important;margin-bottom:18px !important;color:#cbd5e1 !important}html.avstv-active #list-server .schedule-enhanced .highlight{color:#00e5ff !important}html.avstv-active #list-server h3.server-name{display:block !important;position:static !important;clear:both !important;font-size:20px !important;font-weight:700 !important;color:#cbd5e1 !important;margin:4px 0 16px 0 !important;padding:0 !important;line-height:1.3 !important}html.avstv-active #list-server ul.list-episode{display:-webkit-flex !important;display:flex !important;-webkit-flex-wrap:wrap !important;flex-wrap:wrap !important;list-style:none !important;margin:0 -7px !important;padding:0 !important;max-height:none !important;overflow:visible !important}html.avstv-active #list-server ul.list-episode li.episode{display:block !important;position:static !important;width:12.5% !important;height:auto !important;min-height:0 !important;padding:0 7px 14px 7px !important;margin:0 !important;float:none !important}html.avstv-active #list-server ul.list-episode li.episode a.episode-link{display:block !important;position:relative !important;top:auto !important;left:auto !important;right:auto !important;bottom:auto !important;width:100% !important;height:54px !important;min-height:54px !important;line-height:50px !important;text-align:center !important;font-size:19px !important;font-weight:700 !important;background:#141e31 !important;color:#e2e8f0 !important;border:2px solid #263552 !important;border-radius:12px !important;margin:0 !important;padding:0 6px !important;text-decoration:none !important;box-shadow:none !important;text-shadow:none !important;overflow:hidden !important;white-space:nowrap !important}html.avstv-active #list-server ul.list-episode li.episode a.episode-link.active,html.avstv-active #list-server ul.list-episode li.episode.active a.episode-link{background:#082f49 !important;border-color:#00e5ff !important;color:#ffffff !important;box-shadow:0 0 16px rgba(0,229,255,0.35) !important}html.avstv-cinema,html.avstv-cinema body{overflow:hidden !important}html.avstv-cinema #avstv-topbar{display:none !important}html.avstv-cinema #media-player-box{position:fixed !important;top:0 !important;left:0 !important;width:100vw !important;height:100vh !important;max-width:none !important;padding-top:0 !important;margin:0 !important;border:none !important;border-radius:0 !important;z-index:99990 !important;background:#000000 !important}#avstv-toast{position:fixed;top:102px;right:3.2%;z-index:99995;background:#0f1d33;color:#f8fafc;border:2px solid #00e5ff;border-radius:12px;padding:12px 22px;font-size:18px;font-weight:600;box-shadow:0 10px 30px rgba(0,0,0,0.6);display:none}";

  /* --- config.js --- */
/*
 * AnimeVietsub TV - Verified site configuration & selectors
 * Target: animevietsub.xyz -> animevietsub.link -> animevietsub.zone (domain-agnostic)
 * Verified against live HTML dumps on 2026-12-14 (Home, Detail, Watch, Search)
 * Runtime target: Samsung Tizen 3.0 (Chromium 47) & Tizen 4.0 (Chromium 56) - strict ES5
 */

var AVS_CONFIG = {
  version: '1.0.3',

  // Keyword tokens of script/iframe/image/link URLs to block from loading
  blockedUrlPatterns: [
    '/ads/adx.js',
    'adqc',
    'sunwinchinhhang',
    'five88chinhhang',
    'uk88chinhhang',
    'centrifuge.min.js',
    'centrifugo-shared.js',
    'recent-comments.js',
    '/js/comment.js',
    'user-hover-card.js',
    'cloudflareinsights',
    'googletagmanager',
    'google-analytics',
    'googlesyndication',
    'doubleclick',
    'popads',
    'popcash',
    'exoclick',
    'histats',
    'mgid',
    'adskeeper'
  ],

  // WebSocket URL tokens to stub out (stops background comment/realtime CPU burn)
  blockedWsPatterns: [
    'rt.animevietsub.',
    '/connection/websocket'
  ],

  // Ad/popup/noise DOM selectors verified from animevietsub.zone HTML & /ads/adx.js
  adSelectors: [
    '[id^="_preload-ads"]',
    '.popup-icon-close',
    '#pc-catfixx',
    '.pc-catfixx',
    '.pc_catfix_adv',
    '#hide_catfix',
    '#mobile-catfixx',
    '#mobile-catfish-top',
    '#hide_catfish',
    '#invideo_wrapper',
    '#close-and-play',
    '.Adv',
    '.Ads',
    '.ad-center-header',
    '.ad-center-980',
    '.header-ads-pc',
    '.header-ads-mobile',
    '.ads_player',
    '.bellow_ads_player',
    '.below-player',
    '.below-playerm',
    '.ads-300',
    '.ads-banner',
    '.ads-textlink',
    '.ballon-ck',
    '#float_content_left',
    '#float_content_right',
    '#kwybox12',
    '#kwybpkrw',
    '#kwvim5do',
    '#__clb-1832980',
    '.__clb-1988212',
    '#__clb-1832983',
    'a[id^="bb"][data-wpel-link="external"]',
    'a[href*="adqc"]',
    'a[href*="sunwin"]',
    'a[href*="five88"]',
    'a[href*="uk88"]',
    '.modern-anime-container',
    'aside.widget-area',
    '#activity-home',
    '#comments',
    '.avs-comment-section',
    '#recentCommentsSection',
    'footer.Footer',
    '.MovieListTopCn',
    '.MovieListSldCn',
    '.TPMvCn',
    '.social-button',
    '.announcement',
    '.notif-300',
    '.watch-notice',
    '.box-content.alerts',
    '.alert.alert-info',
    '#loading'
  ],

  // Samsung Tizen TV & standard keyboard key codes
  keys: {
    LEFT: 37,
    UP: 38,
    RIGHT: 39,
    DOWN: 40,
    ENTER: 13,
    BACK_TIZEN: 10009,
    BACK_ESC: 27,
    BACK_BS: 8,
    PLAY_PAUSE: 10252,
    PLAY: 415,
    PAUSE: 19,
    STOP: 413,
    REWIND: 412,
    FAST_FORWARD: 417,
    RED: 403,
    GREEN: 404,
    YELLOW: 405,
    BLUE: 406,
    CH_UP: 427,
    CH_DOWN: 428
  },

  tizenKeyNames: [
    'MediaPlayPause',
    'MediaPlay',
    'MediaPause',
    'MediaStop',
    'MediaRewind',
    'MediaFastForward',
    'ColorF0Red',
    'ColorF1Green',
    'ColorF2Yellow',
    'ColorF3Blue',
    'ChannelUp',
    'ChannelDown'
  ],

  navItems: [
    { id: 'avstv-nav-home', label: 'Trang ch\u1ee7', href: '/' },
    { id: 'avstv-nav-search', label: 'T\u00ecm ki\u1ebfm', action: 'search' },
    { id: 'avstv-nav-series', label: 'Phim b\u1ed9', href: '/anime-bo/' },
    { id: 'avstv-nav-movies', label: 'Phim l\u1ebb', href: '/anime-le/' },
    { id: 'avstv-nav-top', label: 'Top', href: '/bang-xep-hang/day.html' }
  ]
};


  /* --- player.js --- */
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


  /* --- iframe-shield.js --- */
/*
 * AnimeVietsub TV - Cross-Origin Player Iframe Shield & Remote Bridge (ES5)
 * Runs ONLY inside child video player iframes:
 * 1) Neutralizes DevTools / CDP Runtime.enable() & Debugger.enable() detection traps
 * 2) Blocks popunder ads & modal alerts inside player iframes
 * 3) Bridges Samsung TV remote keys & media playback controls with parent window
 */

var AVS_IFRAME_SHIELD = (function () {
  var initialized = false;

  function patchConsole() {
    var noop = function () {};
    var methods = [
      'log', 'debug', 'info', 'warn', 'error', 'dir', 'dirxml',
      'table', 'trace', 'group', 'groupCollapsed', 'groupEnd',
      'clear', 'count', 'countReset', 'assert', 'profile', 'profileEnd',
      'time', 'timeLog', 'timeEnd', 'timeStamp'
    ];

    var silentConsole = {};
    for (var i = 0; i < methods.length; i++) {
      silentConsole[methods[i]] = noop;
    }

    try {
      if (window.console) {
        for (var j = 0; j < methods.length; j++) {
          try {
            Object.defineProperty(window.console, methods[j], {
              configurable: false,
              writable: false,
              value: noop
            });
          } catch (e1) {
            try { window.console[methods[j]] = noop; } catch (e2) {}
          }
        }
      }
    } catch (e) {}

    try {
      Object.defineProperty(window, 'console', {
        configurable: false,
        get: function () { return silentConsole; },
        set: function () {}
      });
    } catch (e) {
      try { window.console = silentConsole; } catch (e2) {}
    }
  }

  function stripDebuggerKeyword(code) {
    if (typeof code !== 'string') return code;
    if (code.indexOf('debugger') === -1) return code;
    return code.replace(/\bdebugger\b/g, '/* */');
  }

  function patchDynamicDebugger() {
    var OrigFunction = window.Function;
    if (typeof OrigFunction === 'function') {
      var SafeFunction = function () {
        var args = [];
        for (var i = 0; i < arguments.length; i++) {
          args.push(i === arguments.length - 1 ? stripDebuggerKeyword(arguments[i]) : arguments[i]);
        }
        return OrigFunction.apply(this, args);
      };
      SafeFunction.prototype = OrigFunction.prototype;
      try {
        Object.defineProperty(OrigFunction.prototype, 'constructor', {
          configurable: true,
          writable: true,
          value: SafeFunction
        });
      } catch (e) {
        try { OrigFunction.prototype.constructor = SafeFunction; } catch (e2) {}
      }
      try {
        window.Function = SafeFunction;
      } catch (e) {}
    }

    var origSetInterval = window.setInterval;
    if (typeof origSetInterval === 'function') {
      window.setInterval = function (fn, delay) {
        if (typeof fn === 'string') {
          fn = stripDebuggerKeyword(fn);
        }
        var rest = [];
        for (var i = 2; i < arguments.length; i++) rest.push(arguments[i]);
        return origSetInterval.apply(window, [fn, delay].concat(rest));
      };
    }

    var origSetTimeout = window.setTimeout;
    if (typeof origSetTimeout === 'function') {
      window.setTimeout = function (fn, delay) {
        if (typeof fn === 'string') {
          fn = stripDebuggerKeyword(fn);
        }
        var rest = [];
        for (var i = 2; i < arguments.length; i++) rest.push(arguments[i]);
        return origSetTimeout.apply(window, [fn, delay].concat(rest));
      };
    }
  }

  function normalizeWindowDimensions() {
    try {
      Object.defineProperty(window, 'outerWidth', {
        configurable: true,
        get: function () { return window.innerWidth; }
      });
    } catch (e) {}
    try {
      Object.defineProperty(window, 'outerHeight', {
        configurable: true,
        get: function () { return window.innerHeight; }
      });
    } catch (e) {}
    try {
      if (typeof window.Firebug !== 'undefined') {
        window.Firebug = undefined;
      }
    } catch (e) {}
  }

  function blockIframePopupsAndAlerts() {
    var noopOpen = function () { return null; };
    try {
      Object.defineProperty(window, 'open', {
        configurable: true,
        writable: false,
        value: noopOpen
      });
    } catch (e) {
      try { window.open = noopOpen; } catch (e2) {}
    }
    try {
      window.alert = function () {};
    } catch (e) {}
  }

  function controlLocalPlayer(action) {
    try {
      if (typeof window.jwplayer === 'function') {
        var inst = window.jwplayer();
        if (inst && typeof inst.getState === 'function') {
          var st = String(inst.getState() || '').toLowerCase();
          if (action === 'playpause' || action === 'clickplay') {
            inst.play(st !== 'playing');
          } else if (action === 'play') {
            inst.play(true);
          } else if (action === 'pause') {
            inst.pause(true);
          } else if (action === 'rw') {
            inst.seek(Math.max(0, (inst.getPosition() || 0) - 10));
          } else if (action === 'ff') {
            inst.seek((inst.getPosition() || 0) + 10);
          }
          return true;
        }
      }
    } catch (e) {}

    var video = document.querySelector ? document.querySelector('video') : null;
    if (video) {
      try {
        if (action === 'playpause' || action === 'clickplay') {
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

    if ((action === 'playpause' || action === 'play' || action === 'clickplay') && document.querySelector) {
      var btn =
        document.querySelector('.jw-display-icon-container') ||
        document.querySelector('.vjs-big-play-button') ||
        document.querySelector('.plyr__control--overlaid') ||
        document.querySelector('[aria-label*="Play"], [aria-label*="play"], .play-button, #play');
      if (btn && btn.click) {
        try { btn.click(); return true; } catch (e) {}
      }
    }
    return false;
  }

  function bindRemoteBridge() {
    window.addEventListener('message', function (e) {
      if (!e || !e.data || e.data.type !== 'avstv_media') return;
      controlLocalPlayer(e.data.action);
    }, false);

    window.addEventListener('keydown', function (e) {
      var code = e.keyCode || e.which || 0;
      var K = AVS_CONFIG.keys;

      // Forward navigation / exit / color keys to parent so user is never trapped in iframe
      if (
        code === K.BACK_TIZEN || code === K.BACK_ESC || code === K.BACK_BS ||
        code === K.RED || code === K.GREEN || code === K.YELLOW || code === K.BLUE ||
        code === K.CH_UP || code === K.CH_DOWN
      ) {
        if (e.preventDefault) e.preventDefault();
        if (e.stopPropagation) e.stopPropagation();
        try {
          window.parent.postMessage({ type: 'avstv_key', keyCode: code }, '*');
        } catch (err) {}
        return;
      }

      if (code === K.PLAY_PAUSE || code === K.ENTER) {
        if (controlLocalPlayer('playpause')) {
          if (e.preventDefault) e.preventDefault();
        }
      } else if (code === K.PLAY) {
        if (controlLocalPlayer('play') && e.preventDefault) e.preventDefault();
      } else if (code === K.PAUSE) {
        if (controlLocalPlayer('pause') && e.preventDefault) e.preventDefault();
      } else if (code === K.REWIND || code === K.LEFT) {
        if (controlLocalPlayer('rw') && e.preventDefault) e.preventDefault();
      } else if (code === K.FAST_FORWARD || code === K.RIGHT) {
        if (controlLocalPlayer('ff') && e.preventDefault) e.preventDefault();
      }
    }, true);
  }

  function init() {
    if (initialized) return;
    initialized = true;
    patchConsole();
    patchDynamicDebugger();
    normalizeWindowDimensions();
    blockIframePopupsAndAlerts();
    bindRemoteBridge();
  }

  return {
    init: init,
    controlLocalPlayer: controlLocalPlayer
  };
})();


  /* --- blocker.js --- */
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


  /* --- spatial.js --- */
/*
 * AnimeVietsub TV - Pure Geometric 4-Way Spatial Navigation (ES5)
 * Kept pure (operates on plain {left, top, right, bottom, width, height} rects)
 * so navigation math can be unit-tested cleanly outside the TV browser.
 */

var AVS_SPATIAL = (function () {
  function rectCenter(r) {
    return {
      x: r.left + r.width / 2,
      y: r.top + r.height / 2
    };
  }

  // Returns index of best candidate rect in direction ('left'|'right'|'up'|'down'), or -1
  function findNextIndex(currentRect, candidateRects, direction) {
    if (!currentRect || !candidateRects || !candidateRects.length) return -1;

    var cur = rectCenter(currentRect);
    var bestIndex = -1;
    var bestScore = Infinity;

    for (var i = 0; i < candidateRects.length; i++) {
      var r = candidateRects[i];
      if (!r || r.width <= 0 || r.height <= 0) continue;

      var c = rectCenter(r);
      var dx = c.x - cur.x;
      var dy = c.y - cur.y;

      var primary = 0;
      var secondary = 0;
      var overlapsCrossAxis = false;

      if (direction === 'right') {
        if (dx <= 4) continue;
        primary = r.left >= currentRect.right - 8 ? (r.left - currentRect.right + 8) : dx;
        secondary = Math.abs(dy);
        overlapsCrossAxis = !(r.bottom <= currentRect.top + 4 || r.top >= currentRect.bottom - 4);
      } else if (direction === 'left') {
        if (dx >= -4) continue;
        primary = currentRect.left >= r.right - 8 ? (currentRect.left - r.right + 8) : -dx;
        secondary = Math.abs(dy);
        overlapsCrossAxis = !(r.bottom <= currentRect.top + 4 || r.top >= currentRect.bottom - 4);
      } else if (direction === 'down') {
        if (dy <= 4) continue;
        primary = r.top >= currentRect.bottom - 8 ? (r.top - currentRect.bottom + 8) : dy;
        secondary = Math.abs(dx);
        overlapsCrossAxis = !(r.right <= currentRect.left + 4 || r.left >= currentRect.right - 4);
      } else if (direction === 'up') {
        if (dy >= -4) continue;
        primary = currentRect.top >= r.bottom - 8 ? (currentRect.top - r.bottom + 8) : -dy;
        secondary = Math.abs(dx);
        overlapsCrossAxis = !(r.right <= currentRect.left + 4 || r.left >= currentRect.right - 4);
      } else {
        return -1;
      }

      if (primary < 0) primary = 0;

      // Strongly prefer candidates aligned in the same row (left/right) or same column (up/down)
      var crossPenalty = overlapsCrossAxis ? 1.2 : 3.2;
      var score = primary + secondary * crossPenalty;

      // Reject extreme diagonal jumps for horizontal movement when moving left/right
      if ((direction === 'left' || direction === 'right') && !overlapsCrossAxis && secondary > Math.max(currentRect.height, r.height) * 0.9) {
        score += 10000;
      }

      if (score < bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }

    return bestIndex;
  }

  return {
    findNextIndex: findNextIndex
  };
})();


  /* --- ui.js --- */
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
    btnPrev.textContent = '\u00ab T\u1eadp tr\u01b0\u1edbc';
    btnPrev.addEventListener('click', function () {
      goToPrevEpisode();
    });

    var btnNext = document.createElement('button');
    btnNext.type = 'button';
    btnNext.id = 'avstv-btn-next';
    btnNext.className = 'avstv-ctrl-btn avstv-focusable';
    btnNext.textContent = 'T\u1eadp ti\u1ebfp \u00bb';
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

  function hideDesktopEpisodeSearch() {
    var input = document.getElementById('episode-search');
    if (!input) return;
    var wrap = input.parentNode;
    if (wrap && wrap.id !== 'list-server' && wrap.tagName === 'DIV') {
      // Hide immediate search box wrapper if it does not hold episode list items
      if (!wrap.querySelector || !wrap.querySelector('ul.list-episode')) {
        wrap.style.display = 'none';
        return;
      }
    }
    input.style.display = 'none';
  }

  function initDom() {
    markHtmlActive();
    buildTopBar();
    buildWatchControls();
    highlightActiveEpisode();
    hideDesktopEpisodeSearch();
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


  /* --- remote.js --- */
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


  /* --- main.js --- */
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


})();
