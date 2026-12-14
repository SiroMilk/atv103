#!/usr/bin/env node
'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');
var assert = require('assert');

var ROOT = path.resolve(__dirname, '..');
var DIST_FILE = path.join(ROOT, 'dist', 'userScript.js');
var TMP_PROBE = path.join(process.env.TMPDIR || '/data/data/com.termux/files/usr/tmp', 'avs_probe');

function testSpatialNavigation() {
  var code = fs.readFileSync(path.join(ROOT, 'src', 'spatial.js'), 'utf8');
  var sandbox = {};
  vm.runInNewContext(code + '\nthis.__spatial = AVS_SPATIAL;', sandbox);
  var spatial = sandbox.__spatial;

  // Build a 2-row x 5-column poster grid (cards 200x300, 20px spacing)
  var grid = [];
  for (var row = 0; row < 2; row++) {
    for (var col = 0; col < 5; col++) {
      grid.push({
        left: col * 220,
        top: 120 + row * 340,
        right: col * 220 + 200,
        bottom: 120 + row * 340 + 300,
        width: 200,
        height: 300
      });
    }
  }

  function step(fromIdx, dir) {
    var others = [];
    var idxMap = [];
    for (var i = 0; i < grid.length; i++) {
      if (i === fromIdx) continue;
      others.push(grid[i]);
      idxMap.push(i);
    }
    var found = spatial.findNextIndex(grid[fromIdx], others, dir);
    return found === -1 ? -1 : idxMap[found];
  }

  assert.strictEqual(step(0, 'right'), 1, '0 -> right should be 1');
  assert.strictEqual(step(1, 'left'), 0, '1 -> left should be 0');
  assert.strictEqual(step(2, 'down'), 7, '2 -> down should be 7');
  assert.strictEqual(step(7, 'up'), 2, '7 -> up should be 2');
  assert.strictEqual(step(0, 'left'), -1, '0 -> left should clamp at -1');
  assert.strictEqual(step(9, 'down'), -1, '9 -> down should clamp at -1');
  console.log('[PASS] Spatial 4-way D-pad navigation math (6/6 cases)');
}

function testBlockerInSandbox() {
  var bundle = fs.readFileSync(DIST_FILE, 'utf8');
  var wsOpened = [];
  var alertsShown = [];
  var insertedChildren = [];
  var cookies = [];

  function FakeNode() {}
  FakeNode.prototype.appendChild = function (c) {
    insertedChildren.push(c);
    return c;
  };
  FakeNode.prototype.insertBefore = function (c) {
    insertedChildren.push(c);
    return c;
  };

  function FakeWebSocket(url) {
    this.url = url;
    this.readyState = 1;
    wsOpened.push(url);
  }
  FakeWebSocket.CONNECTING = 0;
  FakeWebSocket.OPEN = 1;
  FakeWebSocket.CLOSING = 2;
  FakeWebSocket.CLOSED = 3;

  var docEl = Object.create(FakeNode.prototype);
  docEl.className = 'light-mode-pre';
  var headEl = Object.create(FakeNode.prototype);

  var fakeDocument = {
    readyState: 'loading',
    documentElement: docEl,
    head: headEl,
    body: null,
    get cookie() { return cookies.join('; '); },
    set cookie(v) { cookies.push(v); },
    getElementById: function () { return null; },
    createElement: function (tag) {
      var n = Object.create(FakeNode.prototype);
      n.nodeType = 1;
      n.tagName = tag.toUpperCase();
      return n;
    },
    createTextNode: function (t) { return { nodeType: 3, textContent: t }; },
    addEventListener: function () {}
  };

  var sandbox = {
    Node: FakeNode,
    document: fakeDocument,
    WebSocket: FakeWebSocket,
    alert: function (m) { alertsShown.push(m); },
    open: function () { return { opened: true }; },
    addEventListener: function () {},
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    location: { pathname: '/', origin: 'https://test.local', href: 'https://test.local/' }
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.top = sandbox;

  vm.runInNewContext(bundle, sandbox);

  // 1. window.open must be neutralized
  assert.strictEqual(sandbox.open('/popunder-ad'), null, 'window.open must return null');

  // 2. Old-browser warning alert from pl.watchbk2.js must be suppressed
  sandbox.alert('⚠️ CẢNH BÁO: Trình duyệt của bạn quá cũ!\nES6');
  assert.strictEqual(alertsShown.length, 0, 'Compat alert must be suppressed');

  // 3. Centrifugo comment WebSocket must be stubbed (not opened)
  var blockedWs = new sandbox.WebSocket('wss://rt.animevietsub.local/connection/websocket');
  assert.strictEqual(blockedWs.readyState, 3, 'Blocked WS must be CLOSED (3)');
  assert.strictEqual(wsOpened.length, 0, 'Blocked WS must not reach OrigWS');

  // 4. Legitimate WebSocket must still work
  var okWs = new sandbox.WebSocket('wss://example.local/live');
  assert.strictEqual(okWs.readyState, 1, 'Non-blocked WS must open normally');
  assert.strictEqual(wsOpened.length, 1);

  // 5. Ad script insertion must be intercepted
  var beforeCount = insertedChildren.length;
  var adScript = fakeDocument.createElement('script');
  adScript.src = '/ads/adx.js?v=6.9.0';
  headEl.appendChild(adScript);
  assert.strictEqual(insertedChildren.length, beforeCount, '/ads/adx.js must be blocked on appendChild');

  // 6. Legitimate player script must pass through
  var playerScript = fakeDocument.createElement('script');
  playerScript.src = '/statics/default/js/pl.watchbk2.js';
  headEl.appendChild(playerScript);
  assert.strictEqual(insertedChildren.length, beforeCount + 1, 'pl.watchbk2.js must be allowed');

  // 7. CSS injected & dark mode enforced
  assert.ok(docEl.className.indexOf('avstv-active') !== -1, 'html.avstv-active must be set');
  assert.strictEqual(docEl.className.indexOf('light-mode'), -1, 'light-mode-pre must be stripped');
  assert.ok(cookies.some(function (c) { return c.indexOf('adxPop=99') === 0; }), 'adxPop suppression cookie set');

  console.log('[PASS] Document-start blocker & CSS injection sandbox checks (7/7 assertions)');
}

function testLiveHtmlSelectors() {
  var pages = [
    { file: 's2.html', name: 'HOME', mustHave: ['class="TPostMv"', 'class="MovieList', 'class="Header MnBrCn', 'id="pc-catfixx"'] },
    { file: 'detail.html', name: 'DETAIL', mustHave: ['class="watch_button_more"', 'class="TPost Single"', 'class="MovieInfo TPost Single"'] },
    { file: 'watch.html', name: 'WATCH', mustHave: ['id="media-player-box"', 'id="media-player"', 'id="list-server"', 'class="list-episode', 'episode-link', 'data-id="117265"'] },
    { file: 'search.html', name: 'SEARCH', mustHave: ['class="TPostMv"', 'wp-pagenavi'] }
  ];

  var checked = 0;
  for (var i = 0; i < pages.length; i++) {
    var p = path.join(TMP_PROBE, pages[i].file);
    if (!fs.existsSync(p)) {
      console.log('[SKIP] Missing dumped HTML:', p);
      continue;
    }
    var html = fs.readFileSync(p, 'utf8');
    for (var j = 0; j < pages[i].mustHave.length; j++) {
      var token = pages[i].mustHave[j];
      assert.ok(html.indexOf(token) !== -1, pages[i].name + ' missing expected DOM token: ' + token);
    }
    checked++;
  }
  console.log('[PASS] Verified selectors against ' + checked + '/4 dumped animevietsub.zone pages');
}

function testManifest() {
  var pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.strictEqual(pkg.packageType, 'mods');
  assert.strictEqual(pkg.websiteURL, 'https://animevietsub.xyz');
  assert.strictEqual(pkg.main, 'dist/userScript.js');
  assert.ok(!pkg.evaluateScriptOnDocumentStart, 'evaluateScriptOnDocumentStart must be omitted/false so TizenBrew Modules.jsx navigates on OK');
  assert.ok(Array.isArray(pkg.keys) && pkg.keys.length >= 10);
  assert.ok(fs.existsSync(path.join(ROOT, pkg.main)), 'package.json main file must exist');
  console.log('[PASS] TizenBrew package.json manifest schema valid');
}

function testScrollCompatibility() {
  var css = fs.readFileSync(path.join(ROOT, 'src', 'tv-ui.css'), 'utf8');
  assert.ok(/html\.avstv-active body\s*\{[^}]*overflow:\s*visible\s*!important/.test(css), 'body must use overflow: visible so Chromium 47/56 root scroll works');
  assert.ok(css.indexOf('.announcement') !== -1, 'announcement banner must be hidden on TV');

  var remoteCode = fs.readFileSync(path.join(ROOT, 'src', 'remote.js'), 'utf8');
  assert.ok(remoteCode.indexOf('document.body.scrollTop') !== -1, 'remote.js must support document.body.scrollTop for Chromium 47/56');
  assert.ok(remoteCode.indexOf('scrollIntoView') !== -1, 'remote.js must keep scrollIntoView fallback');
  assert.ok(remoteCode.indexOf('main section > a.viewall') !== -1, 'viewall links must be focusable');
  console.log('[PASS] Chromium 47/56 scroll & overscan compatibility checks');
}

function testPlayerFallback() {
  var code = fs.readFileSync(path.join(ROOT, 'src', 'player.js'), 'utf8');
  var watchPath = path.join(TMP_PROBE, 'watch.html');
  var scriptText = '';
  if (fs.existsSync(watchPath)) {
    var html = fs.readFileSync(watchPath, 'utf8');
    var m = html.match(/window\.PLAYER_DATA\s*=\s*\{[\s\S]*?\};/);
    assert.ok(m, 'watch.html should contain inline window.PLAYER_DATA');
    scriptText = m[0];
  } else {
    scriptText = 'window.PLAYER_DATA = {"playTech":"iframe","link":"https://example.local/player/abc","episode_id":"1"};';
  }

  var mediaPlayerEl = {
    innerHTML: '<center>Đang tải phim, vui lòng đợi trong giây lát..</center>',
    querySelector: function (sel) {
      if (sel === 'iframe' && this.innerHTML.indexOf('<iframe') !== -1) return { tagName: 'IFRAME' };
      return null;
    }
  };
  var loaderEl = { style: { display: 'block' } };

  var sandbox = {
    document: {
      getElementById: function (id) {
        if (id === 'media-player') return mediaPlayerEl;
        if (id === 'player-loading') return loaderEl;
        return null;
      },
      getElementsByTagName: function (tag) {
        if (tag === 'script') return [{ textContent: scriptText }];
        return [];
      },
      querySelector: function () { return null; }
    },
    location: { origin: 'https://test.local' },
    setTimeout: setTimeout,
    clearTimeout: clearTimeout
  };
  sandbox.window = sandbox;

  // Simulate Chromium 47 missing padStart and IntersectionObserver
  vm.runInNewContext(
    'delete String.prototype.padStart; delete Array.prototype.includes;\n' +
    code + '\nthis.__player = AVS_PLAYER;',
    sandbox
  );

  var player = sandbox.__player;
  player.installPolyfills();
  assert.strictEqual(vm.runInNewContext('"5".padStart(2, "0")', sandbox), '05', 'padStart polyfill must work');
  assert.strictEqual(typeof sandbox.IntersectionObserver, 'function', 'IntersectionObserver shim must be installed');

  var extracted = player.extractInlinePlayerData();
  assert.ok(extracted && extracted.playTech === 'iframe' && extracted.link, 'extractInlinePlayerData must parse inline PLAYER_DATA');

  assert.strictEqual(player.hasActivePlayer(), false, 'before mount hasActivePlayer must be false');
  var ok = player.renderPlayerData(extracted);
  assert.strictEqual(ok, true, 'renderPlayerData must succeed for iframe');
  assert.strictEqual(player.hasActivePlayer(), true, 'after mount hasActivePlayer must be true');
  assert.ok(mediaPlayerEl.innerHTML.indexOf('<iframe') !== -1 && mediaPlayerEl.innerHTML.indexOf(extracted.link) !== -1, 'iframe must be injected with player URL');
  assert.strictEqual(loaderEl.style.display, 'none', '#player-loading must be hidden');
  console.log('[PASS] ES5 player fallback & Chromium 47/56 polyfills (6/6 assertions)');
}

function testIframeShieldAndUiFixes() {
  var bundle = fs.readFileSync(DIST_FILE, 'utf8');
  var uiSrc = fs.readFileSync(path.join(ROOT, 'src', 'ui.js'), 'utf8');
  var cssSrc = fs.readFileSync(path.join(ROOT, 'src', 'tv-ui.css'), 'utf8');

  assert.strictEqual(uiSrc.indexOf('avstv-hintbar'), -1, 'bottom hint bar must be removed from ui.js');
  assert.strictEqual(uiSrc.indexOf('\\u23ee'), -1, 'unsupported square-box arrow glyph must be removed');
  assert.ok(cssSrc.indexOf('.watch-notice') !== -1 && cssSrc.indexOf('.alert.alert-info') !== -1, 'white watch notice strip must be hidden in CSS');

  // Simulate child iframe context (window.top !== window.self)
  var parentMessages = [];
  var listeners = {};
  var videoPlayed = false;
  var fakeVideo = {
    paused: true,
    currentTime: 30,
    play: function () { this.paused = false; videoPlayed = true; },
    pause: function () { this.paused = true; }
  };

  var sandbox = {
    innerWidth: 1240,
    innerHeight: 698,
    outerWidth: 1920,
    outerHeight: 1080,
    console: { log: function (x) { return String(x); }, dir: function () {}, table: function () {} },
    alert: function () { throw new Error('alert should be suppressed'); },
    open: function () { return { bad: true }; },
    document: {
      querySelector: function (sel) { return sel === 'video' ? fakeVideo : null; }
    },
    addEventListener: function (ev, fn) { listeners[ev] = fn; },
    setTimeout: setTimeout,
    setInterval: setInterval,
    parent: { postMessage: function (msg) { parentMessages.push(msg); } },
    top: { isTop: true }
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;

  vm.runInNewContext(bundle, sandbox);

  // 1. Console getter trap must NOT fire
  var getterFired = false;
  var trap = {};
  Object.defineProperty(trap, 'id', {
    get: function () { getterFired = true; return 'trap'; }
  });
  sandbox.console.log(trap);
  sandbox.console.dir(trap);
  sandbox.console.table([trap]);
  assert.strictEqual(getterFired, false, 'console traps must never evaluate getters inside iframe');

  // 2. Dynamic debugger via Function / constructor must be stripped
  var r1 = vm.runInNewContext('Function("debugger; return 42;")()', sandbox);
  var r2 = vm.runInNewContext('(function(){}).constructor("debugger; return 7;")()', sandbox);
  assert.strictEqual(r1, 42, 'Function("debugger") must strip debugger keyword');
  assert.strictEqual(r2, 7, 'Function.prototype.constructor("debugger") must strip debugger keyword');

  // 3. outerWidth/outerHeight normalized to innerWidth/innerHeight
  assert.strictEqual(sandbox.outerWidth, 1240, 'outerWidth must match innerWidth inside iframe');
  assert.strictEqual(sandbox.outerHeight, 698, 'outerHeight must match innerHeight inside iframe');

  // 4. window.open blocked inside iframe
  assert.strictEqual(sandbox.open('https://popup.local'), null, 'window.open must be blocked in iframe');

  // 5. Remote bridge: postMessage media play + Back key forwarding
  assert.strictEqual(typeof listeners.message, 'function', 'iframe must listen for avstv_media postMessage');
  listeners.message({ data: { type: 'avstv_media', action: 'playpause' } });
  assert.strictEqual(videoPlayed, true, 'avstv_media playpause must start video in iframe');

  assert.strictEqual(typeof listeners.keydown, 'function', 'iframe must listen for keydown');
  listeners.keydown({ keyCode: 10009, preventDefault: function () {}, stopPropagation: function () {} });
  assert.strictEqual(parentMessages.length, 1, 'Back key inside iframe must forward to parent');
  assert.strictEqual(parentMessages[0].keyCode, 10009);

  console.log('[PASS] Iframe DevTools shield, remote bridge & v1.0.3 UI fixes (8/8 assertions)');
}

testManifest();
testSpatialNavigation();
testBlockerInSandbox();
testLiveHtmlSelectors();
testScrollCompatibility();
testPlayerFallback();
testIframeShieldAndUiFixes();
console.log('ALL VERIFICATION CHECKS PASSED');
