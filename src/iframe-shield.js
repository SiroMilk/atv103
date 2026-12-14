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
