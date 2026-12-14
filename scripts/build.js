#!/usr/bin/env node
'use strict';

var fs = require('fs');
var path = require('path');

var ROOT = path.resolve(__dirname, '..');
var SRC = path.join(ROOT, 'src');
var DIST = path.join(ROOT, 'dist');

var JS_MODULES = [
  'config.js',
  'player.js',
  'iframe-shield.js',
  'blocker.js',
  'spatial.js',
  'ui.js',
  'remote.js',
  'main.js'
];

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

function checkChromium47Css(css) {
  var stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
  var errors = [];
  if (/display\s*:\s*grid\b/i.test(stripped)) errors.push('CSS uses display:grid (unsupported in Chromium 47)');
  if (/var\(\s*--/i.test(stripped)) errors.push('CSS uses custom properties var(--*) (unsupported in Chromium 47)');
  if (/backdrop-filter\s*:/i.test(stripped)) errors.push('CSS uses backdrop-filter (unsupported/laggy in Chromium 47/56)');
  if (/(?:^|[{;\s])gap\s*:/i.test(stripped)) errors.push('CSS uses flex/grid gap (unsupported in Chromium 47/56)');
  if (/aspect-ratio\s*:/i.test(stripped)) errors.push('CSS uses aspect-ratio (unsupported in Chromium 47/56)');
  return errors;
}

function checkStrictEs5(code, filename) {
  // Strip comments and string literals before syntax token checks
  var stripped = code
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/[^\n]*/g, ' ')
    .replace(/'(?:\\.|[^'\\])*'/g, "''")
    .replace(/"(?:\\.|[^"\\])*"/g, '""');

  var checks = [
    { re: /\b(?:const|let)\s+[a-zA-Z_$]/, msg: 'uses const/let' },
    { re: /=>/, msg: 'uses arrow function (=>)' },
    { re: /`/, msg: 'uses template literal (`)' },
    { re: /\bclass\s+[a-zA-Z_$]/, msg: 'uses ES6 class' },
    { re: /\basync\s+function\b/, msg: 'uses async function' },
    { re: /\?\./, msg: 'uses optional chaining (?.)' },
    { re: /\?\?/, msg: 'uses nullish coalescing (??)' },
    { re: /\.includes\s*\(/, msg: 'uses .includes() (avoid for strict ES5)' },
    { re: /Object\.assign\b/, msg: 'uses Object.assign' }
  ];

  var errors = [];
  for (var i = 0; i < checks.length; i++) {
    if (checks[i].re.test(stripped)) {
      errors.push(filename + ': ' + checks[i].msg);
    }
  }
  return errors;
}

function build() {
  if (!fs.existsSync(DIST)) {
    fs.mkdirSync(DIST, { recursive: true });
  }

  var rawCss = fs.readFileSync(path.join(SRC, 'tv-ui.css'), 'utf8');
  var cssErrors = checkChromium47Css(rawCss);
  if (cssErrors.length) {
    console.error('CSS COMPATIBILITY ERRORS:\n  - ' + cssErrors.join('\n  - '));
    process.exit(1);
  }

  var minCss = minifyCss(rawCss);
  var parts = [];
  var es5Errors = [];

  parts.push('/* AnimeVietsub TV for TizenBrew (Tizen 3.0/4.0 ES5 Bundle) */');
  parts.push('(function () {');
  parts.push('  "use strict";');
  parts.push('  var AVS_TV_CSS = ' + JSON.stringify(minCss) + ';');

  for (var i = 0; i < JS_MODULES.length; i++) {
    var name = JS_MODULES[i];
    var src = fs.readFileSync(path.join(SRC, name), 'utf8');
    es5Errors = es5Errors.concat(checkStrictEs5(src, name));
    parts.push('\n  /* --- ' + name + ' --- */\n' + src);
  }

  parts.push('\n})();\n');

  if (es5Errors.length) {
    console.error('ES5 COMPATIBILITY ERRORS:\n  - ' + es5Errors.join('\n  - '));
    process.exit(1);
  }

  var bundle = parts.join('\n');

  // Verify valid JS syntax using Function constructor
  try {
    new Function(bundle);
  } catch (err) {
    console.error('JS SYNTAX ERROR in bundle:', err.message);
    process.exit(1);
  }

  var outMain = path.join(DIST, 'userScript.js');
  fs.writeFileSync(outMain, bundle, 'utf8');

  var userscriptHeader = [
    '// ==UserScript==',
    '// @name         AnimeVietsub TV (10-Foot UI + Remote + AdBlock)',
    '// @namespace    https://animevietsub.xyz/',
    '// @version      1.0.0',
    '// @description  Smart TV 10-foot UI, remote D-pad control, and ad/lag blocker for AnimeVietsub',
    '// @match        *://animevietsub.*/*',
    '// @match        *://*.animevietsub.*/*',
    '// @run-at       document-start',
    '// @grant        none',
    '// ==/UserScript==',
    ''
  ].join('\n');

  var outUserscript = path.join(DIST, 'animevietsub-tv.user.js');
  fs.writeFileSync(outUserscript, userscriptHeader + bundle, 'utf8');

  console.log('BUILD OK');
  console.log('  -> ' + outMain + ' (' + Buffer.byteLength(bundle, 'utf8') + ' bytes)');
  console.log('  -> ' + outUserscript + ' (' + Buffer.byteLength(userscriptHeader + bundle, 'utf8') + ' bytes)');
}

build();
