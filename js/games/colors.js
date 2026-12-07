/* 游戏3：颜色配对 */
(function (global) {
  'use strict';
  var BB = global.BB;
  var COLORS = [
    { name: '红色', hex: '#f44336' },
    { name: '黄色', hex: '#ffc107' },
    { name: '蓝色', hex: '#2196f3' },
    { name: '绿色', hex: '#4caf50' },
    { name: '紫色', hex: '#9c27b0' },
    { name: '橙色', hex: '#ff9800' }
  ];
  var targetEl, targetNameEl, optionsEl, scoreEl;
  var score = 0, round = 0, target = null;
  var TOTAL_ROUNDS = 8;

  function build() {
    targetEl = BB.byId('colorTarget');
    targetNameEl = BB.byId('targetColorName');
    optionsEl = BB.byId('colorOptions');
    scoreEl = BB.byId('colorScore');
    score = 0; round = 0;
    scoreEl.textContent = '0';
    BB.updateStarDisplay();
    nextRound();
  }

  function nextRound() {
    if (round >= TOTAL_ROUNDS) {
      setTimeout(function () {
        BB.showWin({
          title: '颜色小画家！',
          text: '你认出了 ' + score + ' 种颜色！',
          stars: 3,
          onAgain: build
        });
      }, 400);
      return;
    }
    round++;
    target = COLORS[BB.randomInt(0, COLORS.length - 1)];
    targetEl.style.background = target.hex;
    targetNameEl.textContent = target.name;
    targetNameEl.style.color = target.hex;

    // 随机选 5 个颜色（必含目标），打乱
    var pool = BB.shuffle(COLORS).slice(0, 5);
    if (!pool.some(function (c) { return c.name === target.name; })) pool[0] = target;
    pool = BB.shuffle(pool);

    optionsEl.innerHTML = '';
    pool.forEach(function (c) {
      var btn = document.createElement('button');
      btn.className = 'color-balloon';
      btn.type = 'button';
      btn.setAttribute('aria-label', c.name + '气球');
      btn.innerHTML = '<div class="balloon-body" style="background:radial-gradient(circle at 30% 25%, rgba(255,255,255,.7), transparent 45%), ' + c.hex + '"></div>' +
        '<div class="balloon-knot" style="border-top-color:' + c.hex + '"></div><div class="balloon-string"></div>';
      btn.addEventListener('click', function () { choose(btn, c); });
      optionsEl.appendChild(btn);
    });
  }

  function choose(btn, color) {
    if (color.name === target.name) {
      BB.Sound.correct();
      score++;
      scoreEl.textContent = score;
      btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 400 });
      setTimeout(nextRound, 450);
    } else {
      BB.Sound.wrong();
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
    }
  }

  global.ColorsGame = { build: build };
})(window);
