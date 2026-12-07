/* 游戏2：数字泡泡 */
(function (global) {
  'use strict';
  var BB = global.BB;
  var area, targetEl, scoreEl, progressEl;
  var score = 0, target = 0, round = 0;
  var TOTAL_ROUNDS = 10;
  var COLORS = ['#4fc3f7', '#ff7ba9', '#66d19e', '#a78bfa', '#ffb74d'];

  function build() {
    area = BB.byId('bubbleArea');
    targetEl = BB.byId('targetNumber');
    scoreEl = BB.byId('numberScore');
    progressEl = BB.byId('numberProgress');
    score = 0; round = 0;
    scoreEl.textContent = '0';
    BB.updateStarDisplay();
    nextRound();
  }

  function nextRound() {
    if (round >= TOTAL_ROUNDS) {
      setTimeout(function () {
        BB.showWin({
          title: '数字小能手！',
          text: '你一共答对了 ' + score + ' 次！',
          stars: 3,
          onAgain: build
        });
      }, 400);
      return;
    }
    round++;
    progressEl.style.width = ((round - 1) / TOTAL_ROUNDS * 100) + '%';
    area.innerHTML = '';
    target = BB.randomInt(1, 9);
    targetEl.textContent = target;

    // 生成 1~9 的数字（含目标），打乱后放入 9 个泡泡
    var nums = BB.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    nums.forEach(function (num) {
      var b = document.createElement('button');
      b.className = 'bubble';
      b.type = 'button';
      b.textContent = num;
      b.style.left = (5 + Math.random() * 76) + '%';
      b.style.top = (6 + Math.random() * 68) + '%';
      var size = 56 + Math.random() * 18;
      b.style.width = size + 'px';
      b.style.height = size + 'px';
      var color = COLORS[BB.randomInt(0, COLORS.length - 1)];
      b.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,255,255,.9), rgba(255,255,255,.2) 45%), radial-gradient(circle at 50% 50%, ' + color + ', ' + color + 'dd)';
      b.style.animationDelay = (Math.random() * 1.5) + 's';
      b.addEventListener('click', function () { pop(b, num); });
      area.appendChild(b);
    });
  }

  function pop(bubble, num) {
    if (bubble.classList.contains('pop')) return;
    if (num === target) {
      BB.Sound.pop();
      bubble.classList.add('pop');
      score++;
      scoreEl.textContent = score;
      progressEl.style.width = (round / TOTAL_ROUNDS * 100) + '%';
      setTimeout(nextRound, 420);
    } else {
      BB.Sound.wrong();
      bubble.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }],
        { duration: 300 }
      );
    }
  }

  global.NumbersGame = { build: build };
})(window);
