const canvas = document.querySelector(".canvas");
const ctx = canvas.getContext("2d");
const size = 20;

var snake, food, lastClick ="", uo, valueScore = 0, foodSecond;

function runSnake() {

  snake = new Snake();
  food = new Food(); 
  foodSecond = new Food();

  hei = 0; xSpeed = 0; ySpeed = 0; lastClick = ""; valueScore = 0;
  clearInterval(uo);
  snakeLengthX = [];
  snakeLengthY = [];
  lastSnakeX = 0, lastSnakeY = 0;
  pushX = [], pushY = [], op, lp, amount = 0, changeTime = 0

  document.getElementById("score").textContent = valueScore;
  var firstSnakeX = Math.floor(Math.random() * (canvas.width/20 - 1));
  var firstSnakeY = Math.floor(Math.random() * (canvas.height/20 -1));
  firstSnakeX *= 20;
  firstSnakeY *= 20;
  snake.add(firstSnakeX, firstSnakeY);
  ctx.fillStyle = "#00FF00";
  ctx.fillRect(snakeLengthX[snakeLengthX.length - 1], snakeLengthY[snakeLengthX.length - 1], size, size);
  food.change();
  foodSecond.change();
  while(snakeLengthX[0] === food.x && snakeLengthY[0] === food.y) food.change();
  while(snakeLengthX[0] === foodSecond.x && snakeLengthY[0] === foodSecond.y) foodSecond.change();

  uo = setInterval( () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    while(foodSecond.x == food.x && foodSecond.y == food.y) {
      foodSecond.change();
    }
    foodSecond.draw();
    food.draw();
    snake.update();
    if(snakeLengthX[0] === food.x && snakeLengthY[0] === food.y) {
      valueScore++;
      document.getElementById("score").textContent = valueScore;
      food.change();
      var i = 0;
      while(i < snakeLengthX.length) {
        if(snakeLengthX[i] == food.x && snakeLengthY[i] == food.y) {
          food.change();
          i = 0;
        }
        else i++;
      }
      snakeLengthX.unshift(snakeLengthX[0]);
      snakeLengthY.unshift(snakeLengthY[0]);
    }
    else if(snakeLengthX[0] === foodSecond.x && snakeLengthY[0] === foodSecond.y){
      valueScore++;
      document.getElementById("score").textContent = valueScore;
      foodSecond.change();
      var i = 0;
      while(i < snakeLengthX.length) {
        if(snakeLengthX[i] == foodSecond.x && snakeLengthY[i] == foodSecond.y) {
          foodSecond.change();
          i = 0;
        }
        else i++;
      }
      snakeLengthX.unshift(snakeLengthX[0]);
      snakeLengthY.unshift(snakeLengthY[0]);
    }
  },150);

}
function keydown(e) {
  
  var temp = e.key;
  if(temp == "ArrowUp" && lastClick != "ArrowDown") {
    snake.change(0, -20);
    lastClick = temp;
  }
  else if(temp == "ArrowDown" && lastClick != "ArrowUp") {
    snake.change(0, 20);
    lastClick = temp;
  }
  else if(temp == "ArrowRight" && lastClick != "ArrowLeft") {
    snake.change(20, 0);
    lastClick = temp;
  }
  else if(temp == "ArrowLeft" && lastClick != "ArrowRight") {
    snake.change(-20, 0);
    lastClick = temp;
  }

}

function init() {
  document.addEventListener('keydown', keydown);
}