/* 宝宝巴士乐园 - 页面导航 */
(function (global) {
  'use strict';
  var BB = global.BB;
  var screens = ['home', 'game-memory', 'game-numbers', 'game-colors', 'game-shapes'];
  var builders = {
    memory: global.MemoryGame,
    numbers: global.NumbersGame,
    colors: global.ColorsGame,
    shapes: global.ShapesGame
  };

  function showScreen(id) {
    screens.forEach(function (s) {
      var el = BB.byId(s);
      if (el) el.classList.toggle('active', s === id);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goHome() {
    BB.hideWin();
    showScreen('home');
  }

  function showGame(name) {
    showScreen('game-' + name);
    if (builders[name]) builders[name].build();
    BB.Sound.tap();
  }

  document.addEventListener('DOMContentLoaded', function () {
    BB.updateStarDisplay();

    // 首页游戏卡片
    var cards = document.querySelectorAll('.game-card');
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        card.addEventListener('click', function () { showGame(card.dataset.game); });
      })(cards[i]);
    }

    // 顶部 Logo 返回首页
    BB.byId('homeBtn').addEventListener('click', goHome);

    // 返回按钮
    var backs = document.querySelectorAll('[data-back]');
    for (var j = 0; j < backs.length; j++) backs[j].addEventListener('click', goHome);

    // 重新开始按钮
    BB.byId('memoryRestart').addEventListener('click', function () { global.MemoryGame.build(); });
    BB.byId('shapeRestart').addEventListener('click', function () { global.ShapesGame.build(); });

    // Esc 返回首页
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') goHome();
    });
  });

  global.App = { goHome: goHome, showGame: showGame };
})(window);
