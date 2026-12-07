/* 宝宝巴士乐园 - 公共工具：音效、星星、弹窗、彩纸 */
(function (global) {
  'use strict';

  var audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  /** 播放一个音符 */
  function tone(freq, duration, type, delay, volume) {
    var ctx = getAudioCtx();
    if (!ctx) return;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    var start = ctx.currentTime + (delay || 0);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.18, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  var Sound = {
    tap: function () { tone(660, 0.09, 'sine', 0, 0.12); },
    flip: function () { tone(520, 0.08, 'triangle', 0, 0.12); },
    correct: function () {
      tone(523, 0.12, 'sine', 0, 0.16);
      tone(659, 0.12, 'sine', 0.1, 0.16);
      tone(784, 0.18, 'sine', 0.2, 0.16);
    },
    wrong: function () { tone(220, 0.18, 'sawtooth', 0, 0.1); tone(180, 0.2, 'sawtooth', 0.12, 0.08); },
    pop: function () { tone(880, 0.07, 'sine', 0, 0.14); tone(1200, 0.06, 'sine', 0.04, 0.1); },
    win: function () {
      var notes = [523, 659, 784, 1047, 784, 1047];
      notes.forEach(function (n, i) { tone(n, 0.22, 'triangle', i * 0.13, 0.16); });
    }
  };

  /* ---------- 星星收藏 ---------- */
  var STORAGE_KEY = 'babybus_stars';
  function getStars() {
    try { return parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0; }
    catch (e) { return 0; }
  }
  function addStars(n) {
    var total = getStars() + n;
    try { localStorage.setItem(STORAGE_KEY, String(total)); } catch (e) {}
    updateStarDisplay();
    return total;
  }
  function updateStarDisplay() {
    var el = document.getElementById('starCount');
    if (el) el.textContent = getStars();
  }

  /* ---------- 彩纸 ---------- */
  function confetti(count) {
    var layer = document.getElementById('confettiLayer');
    if (!layer) return;
    var colors = ['#ff7ba9', '#4fc3f7', '#66d19e', '#ffd54f', '#a78bfa', '#ff9800'];
    for (var i = 0; i < (count || 50); i++) {
      var piece = document.createElement('div');
      piece.className = 'confetti';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = (2 + Math.random() * 2) + 's';
      piece.style.animationDelay = (Math.random() * 0.6) + 's';
      piece.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
      layer.appendChild(piece);
      (function (p) { setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 4500); })(piece);
    }
  }

  /* ---------- 通关弹窗 ---------- */
  function showWin(options) {
    var modal = document.getElementById('winModal');
    document.getElementById('winTitle').textContent = options.title || '太棒啦！';
    document.getElementById('winText').textContent = options.text || '你完成游戏了！';
    document.getElementById('winStars').textContent = new Array((options.stars || 3) + 1).join('⭐');
    var againBtn = document.getElementById('winAgain');
    var homeBtn = document.getElementById('winHome');
    againBtn.onclick = function () { hideWin(); if (options.onAgain) options.onAgain(); };
    homeBtn.onclick = function () { hideWin(); if (global.App) global.App.goHome(); };
    modal.classList.add('show');
    Sound.win();
    confetti(60);
    addStars(options.stars || 3);
  }
  function hideWin() {
    var modal = document.getElementById('winModal');
    if (modal) modal.classList.remove('show');
  }

  /* ---------- 通用工具 ---------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function byId(id) { return document.getElementById(id); }

  global.BB = {
    Sound: Sound,
    getStars: getStars,
    addStars: addStars,
    updateStarDisplay: updateStarDisplay,
    confetti: confetti,
    showWin: showWin,
    hideWin: hideWin,
    shuffle: shuffle,
    randomInt: randomInt,
    byId: byId
  };
})(window);
