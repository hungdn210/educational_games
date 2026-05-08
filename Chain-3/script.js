const canvas = document.querySelector(".myCanvas");
const ctx = canvas.getContext("2d");
const size = 80;
const sizeBoom = 20; 
const height = 640;
const width = 640;
const heightBG = 640;
const widthBG = 960;
const radiusBooms = 12; 
const limitBooms = 3; 
const distanceLeft = size * 2;
const distanceRight = size * 2;

var animation, manageSquare, manageBooms, manageTime, manageComputer;
var square = [], verticalSquares = 0, horizontalSquares = 0, mouseLocation = {}, needCheck = [], seen = [], currentUser = 0, color = [];
var amountUser1 = 0, amountUser2 = 0 , timeUser1 = 0, timeUser2 = 0, score_1 = 0, score_2 = 0, stopGame = 1, allowRun = 1;
var lastSquare = [];

function random(temp){
  return Math.floor(Math.random() * temp);
}

function createBackground() {
  //draw the background
  ctx.beginPath();
  ctx.lineWidth = 3;
  //delete the background
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, widthBG, heightBG);
  //draw the blue table
  ctx.fillStyle = "#104D83";
  ctx.fillRect(distanceLeft, 0, height, width);
  //draw the line
  ctx.strokeStyle = "black";
  for(let i = 0; i <= height; i += size) {
    ctx.moveTo(distanceLeft + i, 0);
    ctx.lineTo(distanceLeft + i, height);

    ctx.moveTo(distanceLeft, i);
    ctx.lineTo(distanceLeft + width, i);

    ctx.stroke();
  }
  //draw white border for player
  ctx.beginPath();
  ctx.strokeStyle = "white";
  ctx.lineWidth = 3;
  ctx.strokeRect(square[mouseLocation.x][mouseLocation.y].x - size / 2, 
    square[mouseLocation.x][mouseLocation.y].y - size / 2, size, size);
}

function createArray() {
  stopGame = 0;
  amountUser1 = 0;
  amountUser2 = 0;
  currentUser = 0;
  allowRun = 1;
  //calculate the number of square in x-axis and y-axis
  verticalSquares = height / size; 
  horizontalSquares = width / size; 
  //ramdom the location of mouse
  mouseLocation = {
    x: random(horizontalSquares),
    y: random(verticalSquares)
  }
  //set the value of each square
  for(let i = 0; i < horizontalSquares; i++) {
    square[i] = [];
    for(let j = 0; j < verticalSquares; j++) {
      square[i][j] = {
        x: distanceLeft + i * size + size / 2,
        y: j * size + size / 2,
        booms: 0,
        limit: limitBooms,
        color: ""
      }
      //calculate the limit of booms in each square
      if(i == horizontalSquares - 1) square[i][j].limit--;
      if(j == verticalSquares - 1) square[i][j].limit--;
      if(i == 0) square[i][j].limit--;
      if(j == 0) square[i][j].limit--;
    }
  } 
  color[0] = "red";
  color[1] = "yellow";
}

function writeOnCanvas() {
  ctx.beginPath();
  ctx.strokeStyle = "white";
  ctx.font = "30px Georgia";
  ctx.strokeText("R E D: " + score_1, 30, 600);
  ctx.strokeText("Y E L: " + score_2, 825, 600);
  ctx.stroke();
}

function start() {
  //change the location of Start button
  document.getElementById("startButton").setAttribute("style", "position: relative; left: 300px;");
  document.getElementById("startButton").style.opacity = 0;
  createArray();
  createBackground();
  manageComputer = new ManageComputer();
  manageBooms = new ManangeBooms();
  manageTime = new ManageTime();
  //manageComputer = new ManageComputer();
  animation = requestAnimationFrame(runGame);
}

function runGame() {
  if(!stopGame) animation = requestAnimationFrame(runGame);
  createBackground();
  manageBooms.update();
  manageTime.update();
  manageComputer.update();
  manageBooms.drawBooms();
  writeOnCanvas();
}
 
window.addEventListener('keydown', e => {
  e.preventDefault();
  switch(e.key) {
    case "Enter":

      //check a clicked square
      if(square[mouseLocation.x][mouseLocation.y].color == color[currentUser] 
        || square[mouseLocation.x][mouseLocation.y].color == "") {
          //the number of booms in this square will increase
          square[mouseLocation.x][mouseLocation.y].booms++;
          square[mouseLocation.x][mouseLocation.y].color = color[currentUser];
          //calculate the number of booms of each user and change the turn of user
          if(currentUser == 0) {
            amountUser1++;
            currentUser = 1;
          }
          else {
            amountUser2++;
            currentUser = 0;
          }
          //check if amount of booms on this square are higher than its limit
          if(square[mouseLocation.x][mouseLocation.y].booms > square[mouseLocation.x][mouseLocation.y].limit) 
            manageBooms.checkPlace(mouseLocation.x, mouseLocation.y);
        }
    break;
    case "w":
    case "ArrowUp":
      mouseLocation.y > 0 ? mouseLocation.y-- : mouseLocation.y = verticalSquares - 1;
    break;
    case "s":   
    case "ArrowDown":
      mouseLocation.y < verticalSquares - 1 ? mouseLocation.y++ : mouseLocation.y = 0;
    break;
    case "a":
    case "ArrowLeft":
      mouseLocation.x > 0 ? mouseLocation.x-- : mouseLocation.x = horizontalSquares - 1;
    break;
    case "d":
    case "ArrowRight":
      mouseLocation.x < horizontalSquares - 1 ? mouseLocation.x++ : mouseLocation.x = 0;
    break;
  }
});