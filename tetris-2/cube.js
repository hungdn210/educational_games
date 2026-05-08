var currentX = 0, currentY = 0, maxY = -100;
function Cube() {
  this.x = 0;
  this.y = 0;
  this.draw = () => {
    for(let i = 0; i <= 3; ++i) {
      ctx.fillStyle = listCube[typeCube][typeMember].color;
      //ctx.fillRect(listCube[typeCube][typeMember]["x" + i] + currentX, listCube[typeCube][typeMember]["y" + i] + currentY, size, size);
      roundRect(ctx, listCube[typeCube][typeMember]["x" + i] + currentX, listCube[typeCube][typeMember]["y" + i] + currentY, 
      size, size, 5);
    }
  }
  this.clear = () => {
    for(let i = 0; i <= 3; ++i) {
      ctx.clearRect(listCube[typeCube][typeMember]["x" + i] + currentX, listCube[typeCube][typeMember]["y" + i] + currentY, size, size);
    }
  }
  this.update = () => {
    if(checkPlace2(currentX, currentY + size, typeMember)) {
      this.clear();
      currentY += size;
      this.draw();
    }
    maxY = -100;
    for(let i = 0 ; i <= 3; i++) {
      maxY  = Math.max(listCube[typeCube][typeMember]["y" + i], maxY);
    }
    if(currentY + maxY >= canvas.height - size || checkPlace2(currentX, currentY + size, typeMember) == 0) {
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
  }
}