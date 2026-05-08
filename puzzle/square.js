var needCheck = [], seen = [], differentDirection = 0, cnt = [];
function Square() {
 
  // this clicked place is right or wrong
  this.checkPlace = (tempX, tempY, change, changeSecond) => {
    if(tempX >= change && tempY >= change && tempX <= amountSquareX + changeSecond && tempY <= amountSquareY + changeSecond) 
      return 1;
    else return 0;
  }

  //use bfs to check the way 
  this.compareResult = () => {
    var l = 0, r = 0;
    for(let i = 0 ; i <= amountSquareY + 1; i++) {
      seen[i] = [];
      cnt[i] = [];
      for(let j = 0; j <= amountSquareX + 1; j++) {
        seen[i][j] = 0;
        cnt[i][j] = 0;
      }
    }
    needCheck[l] = {x: lastClick.x, y: lastClick.y, lastDirection: ""};
    seen[needCheck[l].y][needCheck[l].x] = 1;
    while(l <= r) {
      seen[needCheck[l].y][needCheck[l].x] = 1;
      for(let i = 0 ; i < direction.length; i++) {
        var tempX = needCheck[l].x + direction[i].x;
        var tempY = needCheck[l].y + direction[i].y;
        differentDirection = 0;
        if(needCheck[l].lastDirection != direction[i].type) differentDirection = 1;
        if((tempX == newClick.x && tempY == newClick.y) || 
        (this.checkPlace(tempX, tempY, 0, 1) && !listSquare[tempY][tempX].needDraw && !seen[tempY][tempX])) {
          seen[tempY][tempX] = 1; 
          needCheck[++r] = {
            x: tempX, 
            y: tempY, 
            lastDirection: direction[i].type
          }
          cnt[tempY][tempX] = cnt[needCheck[l].y][needCheck[l].x] + differentDirection;
        } 
        // if(this.checkPlace(tempX, tempY, 0, 1))
        // if(this.checkPlace(tempX, tempY, 0, 1) && cnt[tempY][tempX] > cnt[needCheck[l].y][needCheck[l].x] + differentDirection) {
        //   cnt[tempY][tempX] = cnt[needCheck[l].y][needCheck[l].x] + differentDirection;
        // }
      }
      l++;
    }
    if(cnt[newClick.y][newClick.x] <= maxChangeDirection && cnt[newClick.y][newClick.x]) {
      listSquare[lastClick.y][lastClick.x].needDraw = 0;
      listSquare[newClick.y][newClick.x].needDraw = 0;
    }
  }

  this.update = (tempX, tempY) => {
 
    // change the coordinate to the number of square
    tempX = Math.floor(tempX / size) + 1;
    tempY = Math.floor(tempY / size) + 1;
    if(this.checkPlace(tempX, tempY, 1, 0) && listSquare[tempY][tempX].needDraw) {
      if(lastClick.x == -1) {
        lastClick.x = tempX; 
        lastClick.y = tempY;
      }
      else { 
        newClick.x = tempX;
        newClick.y = tempY;
        console.log(lastClick.x, lastClick.y, newClick.x, newClick.y);
        if(listSquare[lastClick.y][lastClick.x].color == listSquare[newClick.y][newClick.x].color
          && (lastClick.x != newClick.x || lastClick.y != newClick.y) ) {
          this.compareResult();
          if(listSquare[lastClick.y][lastClick.x].needDraw) {
            direction = [
              {x: -1, y: 0, type: "right"},            //right
              {x: 1, y: 0, type: "left"},               //left
              {x: 0, y: -1, type: "up"},               //up
              {x: 0, y: 1, type: "down"}                //down
              
            ];
            this.compareResult();
          }
          lastClick = {x: -1, y: -1};
          newClick = {x: -1, y: -1};
        }
        else {
          direction = [
            {x: 0, y: -1, type: "up"},               //up
            {x: 0, y: 1, type: "down"},              //down
            {x: -1, y: 0, type: "right"},            //right
            {x: 1, y: 0, type: "left"}               //left
          ];
          lastClick = {x: -1, y: -1};
          newClick = {x: -1, y: -1};
        }
      }
    }
  }
  this.clear = () => {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  this.draw = () => {
    this.clear();
    for(let i = 1; i <= amountSquareY; i++) {
      for(let j = 1; j <= amountSquareX; j++) {
        if(listSquare[i][j].needDraw) {
          ctx.fillStyle = listSquare[i][j].color;
          ctx.fillRect(listSquare[i][j].x, listSquare[i][j].y, size - 1, size - 1);
        }
      }
    }
  }
}
 
 
