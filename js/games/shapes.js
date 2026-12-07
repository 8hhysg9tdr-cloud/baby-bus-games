/* 游戏4：形状分类 */
(function (global) {
  'use strict';
  var BB = global.BB;
  var SHAPES = [
    { key: 'circle', name: '圆形', color: '#ff7ba9', svg: '<circle cx="33" cy="33" r="27" fill="#ff7ba9"/>' },
    { key: 'square', name: '正方形', color: '#4fc3f7', svg: '<rect x="8" y="8" width="50" height="50" rx="6" fill="#4fc3f7"/>' },
    { key: 'triangle', name: '三角形', color: '#66d19e', svg: '<polygon points="33,6 62,58 4,58" fill="#66d19e"/>' },
    { key: 'star', name: '星星', color: '#ffc107', svg: '<polygon points="33,4 41,25 63,25 45,39 52,60 33,47 14,60 21,39 3,25 25,25" fill="#ffc107"/>' }
  ];
  var shapesEl, housesEl, scoreEl;
  var placed = 0, selected = null;
  var ITEMS = [
    SHAPES[0], SHAPES[1], SHAPES[2], SHAPES[3], SHAPES[0], SHAPES[1]
  ];

  function build() {
    shapesEl = BB.byId('shapeShapes');
    housesEl = BB.byId('shapeHouses');
    scoreEl = BB.byId('shapeScore');
    placed = 0; selected = null;
    scoreEl.textContent = '0';
    BB.updateStarDisplay();

    shapesEl.innerHTML = '';
    BB.shuffle(ITEMS).forEach(function (shape) {
      var btn = document.createElement('button');
      btn.className = 'shape-item';
      btn.type = 'button';
      btn.draggable = true;
      btn.setAttribute('aria-label', shape.name);
      btn.innerHTML = '<svg viewBox="0 0 66 66">' + shape.svg + '</svg>';
      btn.addEventListener('click', function () { select(btn, shape); });
      btn.addEventListener('dragstart', function (e) {
        e.dataTransfer.setData('text/plain', shape.key);
        e.dataTransfer.effectAllowed = 'move';
        select(btn, shape);
      });
      shapesEl.appendChild(btn);
    });

    housesEl.innerHTML = '';
    SHAPES.forEach(function (shape) {
      var house = document.createElement('div');
      house.className = 'shape-house';
      house.dataset.shape = shape.key;
      house.innerHTML = '<div class="house-shape"><svg viewBox="0 0 66 66">' + shape.svg + '</svg></div><div class="house-name">' + shape.name + '的家</div>';
      house.addEventListener('click', function () { drop(house, shape.key); });
      house.addEventListener('dragover', function (e) { e.preventDefault(); });
      house.addEventListener('drop', function (e) {
        e.preventDefault();
        drop(house, e.dataTransfer.getData('text/plain'));
      });
      housesEl.appendChild(house);
    });
  }

  function select(btn, shape) {
    if (btn.classList.contains('placed')) return;
    BB.Sound.tap();
    var all = shapesEl.querySelectorAll('.shape-item');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('selected');
    btn.classList.add('selected');
    selected = { btn: btn, key: shape.key };
  }

  function drop(house, key) {
    if (!selected && !key) return;
    var item = selected;
    if (!item || item.key !== key) {
      BB.Sound.wrong();
      house.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 });
      return;
    }
    BB.Sound.correct();
    item.btn.classList.add('placed');
    item.btn.classList.remove('selected');
    house.classList.add('correct');
    selected = null;
    placed++;
    scoreEl.textContent = placed;
    if (placed === ITEMS.length) {
      setTimeout(function () {
        BB.showWin({
          title: '分类小能手！',
          text: '你把 ' + placed + ' 个形状宝宝都送回家啦！',
          stars: 3,
          onAgain: build
        });
      }, 500);
    }
  }

  global.ShapesGame = { build: build };
})(window);
