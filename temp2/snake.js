var wid = 0, hei = 0, xSpeed = 0, ySpeed = 0;
  var snakeLengthX = [];
  var snakeLengthY = [];
  var lastSnakeX = 0, lastSnakeY = 0;
  var pushX = [], pushY = [], op = 0, lp = 0, amount = 0, changeTime = 0;
function Snake() {
  this.x = 0;
  this.y = 0;
  xSpeed = 0;
  ySpeed = 0;
  snakeLengthX = [];
  snakeLengthY = [];

  this.add = function(tempX, tempY) {
    snakeLengthX.push(tempX);
    snakeLengthY.push(tempY);
    console.log(snakeLengthX[0]);
  }

  this.update = function() {

    if(op == 0){
    pushX.push(xSpeed);
    pushY.push(ySpeed);
    }
    else op = 0;
    for(let i = 0; i < snakeLengthX.length - 1; i++) {
      snakeLengthX[i] = snakeLengthX[i + 1];
      snakeLengthY[i] = snakeLengthY[i + 1];
    }
    console.log(snakeLengthX[0]);
    if(changeTime > 0){
    snakeLengthX[snakeLengthX.length - 1] += pushX[amount-1];
    snakeLengthY[snakeLengthY.length - 1] += pushY[amount-1];
    amount++;
    }
    if(snakeLengthX[snakeLengthX.length - 1] > 480) snakeLengthX[snakeLengthX.length - 1] = 0;
    if(snakeLengthX[snakeLengthX.length - 1] < 0) snakeLengthX[snakeLengthX.length - 1] = 480;
    if(snakeLengthY[snakeLengthX.length - 1] > 480) snakeLengthY[snakeLengthX.length - 1] = 0;
    if(snakeLengthY[snakeLengthX.length - 1] < 0) snakeLengthY[snakeLengthX.length - 1] = 480;

    for(let i = 1; i < snakeLengthX.length; i++) {
      if(snakeLengthX[0] == snakeLengthX[i] && snakeLengthY[0] == snakeLengthY[i]) {
        clearInterval(uo);
      }
    }

    for(let i = 0; i < snakeLengthX.length - 1; i++) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(snakeLengthX[i], snakeLengthY[i], size, size);
    }
    
    ctx.fillStyle = "#00FF00";
    ctx.fillRect(snakeLengthX[snakeLengthX.length - 1], snakeLengthY[snakeLengthX.length - 1], size, size); 
  }

  this.change = function(xChange, yChange) {
    xSpeed = xChange;
    ySpeed = yChange;
    pushX.push(xSpeed);
    pushY.push(ySpeed);
    op = 1;
    changeTime++;
    while(amount < pushX.length - 1) amount++;
  }
}