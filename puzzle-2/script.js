const canvas = document.querySelector(".myCanvas");
const ctx = canvas.getContext("2d");
const size = 60;
const distanceBackgroundX = 200;
const distanceBackgroundY = 100;
 
var listSquare = [], square, animation, amountSquareX = 0, amountSquareY = 0, maxChangeDirection = 3, totalSquare = 0, deletedSquare = 0;

var direction = [
  {x: 0, y: -1, type: "up"},               //up
  {x: 0, y: 1, type: "down"},              //down 
  {x: 1, y: 0, type: "right"},             //right
  {x: -1, y: 0, type: "left"}              //left
];
var  lastClick = {x: -1, y: -1};
var newClick = {x:- 1, y: -1}; 

function roundRect(ctx, x, y, width, height, radius, fill, color) {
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
  ctx.fillStyle = color;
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

function setValueColor() {
  listColor = [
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
    {color: "#D6E9A8", total: 10}, 
    {color: "#ED07F5", total: 10}
  ]
}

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
  totalSquare = amountSquareX * amountSquareY;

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
      if(listSquare[i][j].needDraw) 
        roundRect(ctx, listSquare[i][j].x, listSquare[i][j].y, size, size, 10, 5, listSquare[i][j].color);
    }
  }
}
 
function start() { 
  setValueColor();
  document.getElementById("startGame").style.opacity = 0;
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
  var rect = canvas.getBoundingClientRect();
  var tempX = event.clientX - rect.left;
  var tempY = event.clientY - rect.top;
  //console.log("clientX: " + tempX , " - clientY: " + tempY);
  square.update(tempX, tempY);
  tempX = 0; tempY = 0;
});