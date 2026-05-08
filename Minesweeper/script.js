const canvas = document.getElementById("canvasMain");
const ctx = canvas.getContext("2d");
const canvasMana = document.getElementById("canvasManage");
const ctx1 = canvasMana.getContext("2d");
const horiSqCnt = 25;
const vertSqCnt = 15;
const widthMain = canvas.width;
const heightMain = canvas.height;
const size_grid = canvas.width / horiSqCnt;
const boomsCnt = 50;
const distanceBgX = 300;
const distanceBgY = 200;

var board;
var grid = [], booms = [], endGame = 0;

function random(temp) {
  return(Math.floor(Math.random()*temp));
}

function drawBg () {
  ctx.beginPath();
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, widthMain, heightMain);
  ctx.strokeStyle = "blue";
  ctx.fillStyle ="blue";
  for(let i = 0; i < horiSqCnt; i++) {
    for(let j = 0; j < vertSqCnt; j++) {
      ctx.moveTo(size_grid * i, 0);
      ctx.lineTo(size_grid * i, heightMain);
      ctx.moveTo(0, size_grid * j);
      ctx.lineTo(widthMain, size_grid * j);
      ctx.stroke();
  }
  }
}

function setUpValue() {
  endGame = 0;
    //set up value of grid 
    tempX = size_grid / 2;
    tempY = size_grid / 2;
    for(let i = 0; i < horiSqCnt; i++) {
        grid[i] = [];
        for(let j = 0; j < vertSqCnt; j++) {
            grid[i][j] = {
                x: tempX,
                y: tempY,
                status: "",
                seen: 0
            }
            tempY += size_grid;
        }
        tempX += size_grid;
        tempY = size_grid / 2;
    }
    //set up location of booms
    for(let i = 0; i < boomsCnt; i++) {
      var tempX = random(horiSqCnt), tempY = random(vertSqCnt);
      while(grid[tempX][tempY].status != "") {
        tempX = random(horiSqCnt), tempY = random(vertSqCnt);
      }
      grid[tempX][tempY].status = "booms";
    }
    //set up number of each square that doesn't boom
    for(let i = 0; i < horiSqCnt; i++) {
      for(let j = 0; j < vertSqCnt; j++) {
        if(grid[i][j].status == "") {
          var countBooms = 0;
          for(let tempX = i - 1; tempX <= i + 1; tempX++) {
            for(let tempY = j - 1; tempY <= j + 1; tempY++) {
              if(tempX > -1 && tempY > -1 && tempX < horiSqCnt && tempY < vertSqCnt) {
                if(grid[tempX][tempY].status == "booms") countBooms++;
              }
            }
          }
          grid[i][j].status = countBooms;
        }
      }
    }
}

function start() {
  document.getElementById("startButton").left= 200;
  drawBg();
  setUpValue();
  board = new Board();
  animation = requestAnimationFrame(runGame);
}

function runGame() {
  if(endGame) alert("You Lose");
  if(!endGame) animation = requestAnimationFrame(runGame);
  //board.update();
}

canvas.addEventListener('contextmenu', function(e) { 
  e.preventDefault();
  console.log("right", e);
});
canvasMana.addEventListener('click', printMousePos = (event) => {
  alert("hello");
});
canvas.addEventListener('click', printMousePos = (event) => {
  console.log(event);
  event.preventDefault();
  event.clientX -= distanceBgX;
  event.clientY -= distanceBgY;
  var rect = canvas.getBoundingClientRect();
  var tempX = event.clientX - rect.left;
  var tempY = event.clientY - rect.top;
  board.update(tempX, tempY);
  tempX = 0; tempY = 0;
});