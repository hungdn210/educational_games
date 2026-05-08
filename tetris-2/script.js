const canvas = document.querySelector(".myCanvas");
const ctx = canvas.getContext("2d");
const size = 25;

var animation = 0, click = "", listCube = [], cube, lastTime  = 0, typeCube = 0;
var score = 20, typeMember = 0, mark = [], hopeMember = 0, colorCube = [], hopeTime = 0, stopGame = 0;

function updateScore () {
  document.getElementById("myScore").textContent = score;
}

function createPlace() {
  for(let i = 0 ; i <= canvas.width + size; ++i) {
    mark[i] = [];
    for(let j = 0; j <= canvas.height + size; ++j) {
      mark[i][j] = 0;
    }
  }
  for(let i = 0 ; i <= canvas.width + size; ++i) {
    colorCube[i] = [];
    for(let j = 0; j <= canvas.height + size; ++j) {
      colorCube[i][j] = "";
    }
  }
}

function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
  if (typeof stroke === 'undefined') {
    stroke = true;
  }
  if (typeof radius === 'undefined') {
    radius = 5;
  }
  if (typeof radius === 'number') {
    radius = {tl: radius, tr: radius, br: radius, bl: radius};
  } else {
    var defaultRadius = {tl: 0, tr: 0, br: 0, bl: 0};
    for (var side in defaultRadius) {
      radius[side] = radius[side] || defaultRadius[side];
    }
  }
  ctx.beginPath();
  ctx.moveTo(x + radius.tl, y);
  ctx.lineTo(x + width - radius.tr, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius.tr);
  ctx.lineTo(x + width, y + height - radius.br);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius.br, y + height);
  ctx.lineTo(x + radius.bl, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius.bl);
  ctx.lineTo(x, y + radius.tl);
  ctx.quadraticCurveTo(x, y, x + radius.tl, y);
  ctx.closePath();
  if (fill) {
    ctx.fill();
  }
  if (stroke) {
    ctx.stroke();
  }
}
function start() {
  stopGame = 0;
  score = 0;
  updateScore();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  createCube();
  createPlace();
  window.cancelAnimationFrame(animation);
  click = "ArrowDown";
  currentX = Math.floor(Math.random() * (canvas.width / size - 4));
  currentX *= 25;
  currentY = 0;
  score = 0;
  typeCube = Math.floor(Math.random() * 7);
  typeMember = Math.floor(Math.random() * listCube[typeCube].length);
  cube = new Cube();
  time = 0;
  lastTime = time;
  hopeTime = 500;
  animation  = requestAnimationFrame(runGame); 
}

function runGame (time = 0 ) {
  time /= hopeTime;
  if(time >= lastTime + 1) {
    lastTime = time;
    cube.update();
  }
  if(!stopGame)requestAnimationFrame(runGame);
}

window.addEventListener('keydown', e => {
  switch(e.key) {
    case "ArrowUp":
    case "w":
        hopeMember = typeMember + 1;
        if(hopeMember >= listCube[typeCube].length) hopeMember = 0;
        if(checkPlace2(currentX, currentY, hopeMember)) {
          cube.clear();
          typeMember = hopeMember;
          cube.draw();
        }
      break;
    case "ArrowRight":
    case "d":
      if(checkPlace(currentX + size, currentY)) {
        cube.clear();
        currentX += size;
        cube.draw();
      }
      break;
    case "ArrowLeft":
    case "a":
      if(checkPlace(currentX - size, currentY)) {
        cube.clear();
        currentX -= size;
        cube.draw();
      }
      break;
    case "ArrowDown":
    case "s":
      cube.clear();
      for(let i = currentY + size; i <= canvas.height + size; i += size) {
        if(checkPlace2(currentX, i, typeMember)) currentY += 25;
        else break;
      }
      cube.draw();
      if(currentY == 0) {
        ctx.fillStyle = "#aaa";
        for(let i = 0; i <= canvas.width; i += size) {
          for(let j = 0; j <= canvas.height; j += size) {
            if(mark[i][j]) {
              ctx.fillRect(i, j, size , size);
            }
          }
        }
        stopGame = 1;
      }
      for(let i = 0 ; i <= 3; i++) {
        mark[listCube[typeCube][typeMember]["x" + i] + currentX][listCube[typeCube][typeMember]["y" + i] + currentY] = 1;
        colorCube[listCube[typeCube][typeMember]["x" + i] + currentX][listCube[typeCube][typeMember]["y" + i] + currentY]
        = listCube[typeCube][typeMember].color;
      }
      checkWin();
      typeCube = Math.floor(Math.random() * 7);
      typeMember = Math.floor(Math.random() * listCube[typeCube].length);
      currentX = Math.floor(Math.random() * (canvas.width / size - 4));
      currentX *= 25;
      currentY = 0;
  }
})