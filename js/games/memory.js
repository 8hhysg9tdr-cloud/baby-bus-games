/* 游戏1：记忆翻牌 */
(function (global) {
  'use strict';
  var BB = global.BB;
  var board, movesEl, moves = 0, first = null, second = null, lock = false, matched = 0;
  var EMOJIS = ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🐨', '🐯'];

  function build() {
    board = BB.byId('memoryBoard');
    movesEl = BB.byId('memoryMoves');
    moves = 0; first = null; second = null; lock = false; matched = 0;
    movesEl.textContent = '0';
    board.innerHTML = '';
    var cards = BB.shuffle(EMOJIS.concat(EMOJIS));
    cards.forEach(function (emoji) {
      var card = document.createElement('button');
      card.className = 'mem-card';
      card.type = 'button';
      card.setAttribute('aria-label', '翻开卡片');
      card.innerHTML = '<div class="mem-inner"><div class="mem-face mem-front"></div><div class="mem-face mem-back">' + emoji + '</div></div>';
      card.addEventListener('click', function () { flip(card, emoji); });
      board.appendChild(card);
    });
    BB.updateStarDisplay();
  }

  function flip(card, emoji) {
    if (lock || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    BB.Sound.flip();
    card.classList.add('flipped');
    if (!first) { first = { card: card, emoji: emoji }; return; }
    second = { card: card, emoji: emoji };
    moves++;
    movesEl.textContent = moves;

    if (first.emoji === second.emoji) {
      first.card.classList.add('matched');
      second.card.classList.add('matched');
      matched++;
      BB.Sound.correct();
      first = null; second = null;
      if (matched === EMOJIS.length) {
        setTimeout(function () {
          BB.showWin({
            title: '记忆小达人！',
            text: '你只用了 ' + moves + ' 步就找到了所有伙伴！',
            stars: moves <= 12 ? 3 : moves <= 18 ? 2 : 1,
            onAgain: build
          });
        }, 600);
      }
    } else {
      lock = true;
      BB.Sound.wrong();
      setTimeout(function () {
        first.card.classList.remove('flipped');
        second.card.classList.remove('flipped');
        first = null; second = null; lock = false;
      }, 850);
    }
  }

  global.MemoryGame = { build: build };
})(window);
