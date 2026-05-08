const canvas = document.querySelector(".canvas");
const ctx = canvas.getContext("2d");
const size = 20;
ctx.globalCompositeOperation = "source-over";
ctx.lineWidth = 2;
ctx.strokeStyle="#ccc";

var dino = [], sky = 0, i = 0, justTemp = 0, hi = 0, count = 0, up, typeDino = 0, maxHigh = 0;
var dinoUp = 0, stop = 0, check = 0, checkClick = [], currentDino = {}, cac = [], cactus, myScore = 0, time = 0; 
var checkPlace = [], runCactus = 5, timeStop = 0, animation = 0, highScore = 0, listCactus = [], count = 0;
var cactusX = [], cactusY = [], arrCloud = [];

function updateScore() {
  if(highScore < myScore) highScore = myScore;
  document.getElementById("myScore").textContent = myScore;
  document.getElementById("highScore").textContent = highScore;
}

function createPlace() {
  for(let i = 0 ; i <= 1250; i++) {
    checkPlace[i] = [];
  }
  dino.draw(0 , 0);  
  maxHigh = canvas.height - size * 3;
  typeCactus[0] = Math.floor(Math.random() * 3);
  typeCactus[1] = Math.floor(Math.random() * 3);
  typeCactus[2] = Math.floor(Math.random() * 3); 
  for(let i = 0; i <= 2; i++) {
    cactusX[i] = 0;
    cactusY[i] = 0;
    cactusY[i] = Math.floor(Math.random() * 6);
    cactusY[i] = -cactusY[i] * 10;  
    placeCactus[i] = {
      minX: 0, maxX : 0, minY : 0, maxY: 0
    }
  }
}

function start(speedCactus) {
  cancelAnimationFrame(animation);
  dino = [], sky = 0, i = 0, justTemp = 0, hi = 0, count = 0, up, typeDino = 0, maxHigh = 0;
  dinoUp = 0, stop = 0, check = 0, checkClick = [], currentDino = {}, cac = [], cactus, myScore = 0, time = 0; 
  checkPlace = [], runCactus = speedCactus, timeStop = 0, animation = 0, op = 0, lp = 0;
  typeCactus = [], cactusX = [], cactusY = [], placeCactus = [], lastScore = 0, count = 0;

  document.getElementById("h1Start").style.opacity = 0;
  document.getElementById("buttonStart").style.opacity = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  updateScore();
  sky = {height: canvas.height - canvas.height / 5, width: 0};
  for(let i = 0; i <= canvas.width - size / 5; i+= size / 5) {
    ctx.fillStyle = "#2F253E";
    ctx.fillRect(i, canvas.height - canvas.height / 5, size / 5, size / 5);
  } 
  currentDino = {x: 0, y: 0};
  cloud = new Cloud();
  dino = new Dinosaur();
  cactus = new Cactus();
  typeDino = 0;
  createAll();
  createPlace();
  animation  = requestAnimationFrame(runGame);
}

window.addEventListener('keydown', (e) => {
  checkClick[e.key] = true;
})
window.addEventListener('keyup', (e) => {
  checkClick[e.key] = false;
})

function runGame() {
  if(check == 1) {
    document.getElementById("h1Start").style.opacity = 1;
    document.getElementById("buttonStart").style.opacity = 1;
    cancelAnimationFrame(animation);
  }
  else requestAnimationFrame(runGame);  
  cloud.update();
  cactus.update();
  dino.update();
}
