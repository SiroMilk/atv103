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
