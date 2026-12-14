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

testManifest();
testSpatialNavigation();
testBlockerInSandbox();
testLiveHtmlSelectors();
console.log('ALL VERIFICATION CHECKS PASSED');
