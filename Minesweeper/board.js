function Board() {
  this.x = 0; 
  this.y = 0;
  this.draw_boom = (x, y) => {
    ctx.beginPath();
    ctx.fillStyle = "black";
    ctx.strokeStyle = "black";
    ctx.arc(x, y, 10, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fill();
  }

  this.draw_number = (x, y, amountBooms) => {
    if(!amountBooms) {
      ctx.beginPath();
      ctx.fillStyle = "#ccc";
      ctx.fillRect(x - size_grid / 2 + 2, y - size_grid / 2 + 2, size_grid - 5, size_grid - 5);
    }
    else {
      ctx.beginPath();
      amountBooms == 1 ? ctx.fillStyle = "blue" : 0;
      amountBooms == 2 ? ctx.fillStyle = "green" : 0;
      amountBooms == 3 ? ctx.fillStyle = "red" : 0;
      amountBooms == 4 ? ctx.fillStyle = "purple" : 0;
      amountBooms == 5 ? ctx.fillStyle = "pink" : 0;
      ctx.font = "20px Arial";
      ctx.fillText(amountBooms, x - 5, y + 7);
    }
  }
  
  this.checkAround = (tempX, tempY) => { 
    console.log(tempX, tempY);
    var l = 0, r = 0, seen = [], needCheck = []; 
    for(let i = 0 ; i < horiSqCnt; i++) {
      seen[i] = [];
      for(let j = 0; j < vertSqCnt; j++) {
        seen[i][j] = 0;
      }
    }
    seen[tempX][tempY] = 1;
    needCheck[l] = {
      x: tempX,
      y: tempY
    }
    while(l <= r) {
      var curX = needCheck[l].x, curY = needCheck[l].y;
      l++;
      for(let i = curX - 1; i <= curX + 1; i++) {
        for(let j = curY - 1; j <= curY + 1; j++) {
          if(i >= 0 && j >= 0 && i < horiSqCnt && j < vertSqCnt && !seen[i][j]) {
            seen[i][j] = 1;
            console.log(i, j);
            this.draw_number(grid[i][j].x, grid[i][j].y, grid[i][j].status);
            if(grid[i][j].status == 0) {
              needCheck[++r] = {
                x: i,
                y: j
              }
            }
          }
        }
      }
    }
  }

  this.update = (tempX, tempY) => {
    tempX = Math.floor(tempX / size_grid);
    tempY = Math.floor(tempY / size_grid);
    //console.log(tempX, tempY);
    if(tempX >= 0 && tempY >= 0 && tempX < horiSqCnt && tempY < vertSqCnt && !grid[tempX][tempY].seen) {
      var curSq = grid[tempX][tempY];
      if(curSq.status == "booms") {
        curSq.seen = 1;
        for(let i = 0; i < horiSqCnt; i++) {
          for(let j = 0; j < vertSqCnt; j++) {
            grid[i][j].status == "booms" ? this.draw_boom(grid[i][j].x, grid[i][j].y) : 0;
          }
        }
        endGame = 1;
      }
      else {
        this.draw_number(curSq.x, curSq.y, curSq.status);
        curSq.seen = 1;
        if(curSq.status == 0) this.checkAround(tempX, tempY);
      }
    }

  }
}