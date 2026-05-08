var wid = 0, hei = 0, xSpeed = 0, ySpeed = 0;
  var snakeLengthX = [];
  var snakeLengthY = [];
  var lastSnakeX = 0, lastSnakeY = 0;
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
  }

  this.update = function() {
    lastSnakeX = snakeLengthX[snakeLengthX.length - 1];
    lastSnakeY = snakeLengthY[snakeLengthY.length - 1];

    for(let i = snakeLengthX.length - 1; i >= 1; i--) {
      snakeLengthX[i] = snakeLengthX[i-1];
      snakeLengthY[i] = snakeLengthY[i-1];
    }

    snakeLengthX[0] += xSpeed;
    snakeLengthY[0] += ySpeed;

    for(let i = 1; i < snakeLengthX.length; i++) {
      if(snakeLengthX[0] == snakeLengthX[i] && snakeLengthY[0] == snakeLengthY[i]) {
        clearInterval(uo);
      }
    }

    if(snakeLengthX[0] > 480) snakeLengthX[0] = 0;
    if(snakeLengthX[0] < 0) snakeLengthX[0] = 480;
    if(snakeLengthY[0] > 480) snakeLengthY[0] = 0;
    if(snakeLengthY[0] < 0) snakeLengthY[0] = 480;

    for(let i = 1; i < snakeLengthX.length; i++) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(snakeLengthX[i], snakeLengthY[i], size, size);
    }

    ctx.fillStyle = "#00FF00";
    ctx.fillRect(snakeLengthX[0], snakeLengthY[0], size, size);
  }

  this.change = function(xChange, yChange) {
    xSpeed = xChange;
    ySpeed = yChange;
  }
}