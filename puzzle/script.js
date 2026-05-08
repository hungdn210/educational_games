const canvas = document.querySelector(".myCanvas");
const ctx = canvas.getContext("2d");
const size = 60;
const distanceBackgroundX = 200;
const distanceBackgroundY = 100;
 
var listSquare = [], square, animation, amountSquareX = 0, amountSquareY = 0, maxChangeDirection = 3;

var direction = [
  {x: 0, y: -1, type: "up"},               //up
  {x: 0, y: 1, type: "down"},              //down
  {x: -1, y: 0, type: "right"},            //right
  {x: 1, y: 0, type: "left"}               //left
];
var  lastClick = {x: -1, y: -1};
var newClick = {x:- 1, y: -1}; 


var listColor = [
  {color: "red", total: 10}, // canvas.width / size * canvas.height / size / amountSquareX = 10
  {color: "cyan", total: 10}, 
  {color: "blue", total: 10}, 
  {color: "yellow", total: 10}, 
  {color: "white", total: 10}, 
  {color: "pink", total: 10}, 
  {color: "green", total: 10}, 
  {color: "lime", total: 10}, 
  {color: "orange", total: 10}, 
  {color: "gray", total: 10}, 
  {color: "brown", total: 10}, 
  {color: "purple", total: 10}, 
  {color: "#778899", total: 10}, 
  {color: "#B5B38A", total: 10}
]

function checkColor(needColor) {
  while(1) {
    var tempX = Math.floor(Math.random() * amountSquareX) + 1;
    var tempY = Math.floor(Math.random() * amountSquareY) + 1;
    //console.log(tempX, tempY);
    if(listSquare[tempY][tempX].color == "") {
      listSquare[tempY][tempX].color = needColor;
      break;
    }
  }
}
function createSquare() {
  var tempX = 0, tempY = -size;
  //amount of squares in every single line
  amountSquareX = canvas.width / size;
  amountSquareY = canvas.height / size;

  //create location for every single square
  for(let i = 0; i <= canvas.height / size + 1; i++) {     //1->10
    listSquare[i] = [];
    tempX = -size;
    for(let j = 0; j <= canvas.width / size + 1; j++) {     //1->14
      listSquare[i][j] = {
        x: tempX,
        y: tempY,
        color: "",
        needDraw: 1
      };
      if(!i || !j || i == amountSquareY + 1 || j == amountSquareX + 1) listSquare[i][j].needDraw = 0;
      tempX += size;
    }
    tempY += size;
  }
 
  //create color for square
  for(let i = 0; i < listColor.length; i++) {
    while(listColor[i].total) {
      checkColor(listColor[i].color);
      listColor[i].total--;
    }
  }
  for(let i = 1; i <= amountSquareY; i++) {
    for(let j = 1; j <= amountSquareX; j++) {
      ctx.fillStyle = listSquare[i][j].color;
      ctx.fillRect(listSquare[i][j].x, listSquare[i][j].y, size - 1, size - 1);
    }
  }
}
 
function start() { 
  createSquare();
  square = new Square();
  animation = requestAnimationFrame(runGame);
}
function runGame() {
  animation = requestAnimationFrame(runGame);
  Square();
  square.draw();
}
 
document.addEventListener("click", printMousePos = (event) => {
  event.clientX -= distanceBackgroundX;
  event.clientY -= distanceBackgroundY;
  var tempX = event.clientX - distanceBackgroundX - 8;
  var tempY = event.clientY - distanceBackgroundY - 8;
  //console.log("clientX: " + tempX , " - clientY: " + tempY);
  square.update(tempX, tempY);
  tempX = 0; tempY = 0;
});
