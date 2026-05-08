  var needCheck = [], seen = [], differentDirection = 0, cnt = [], changeDirection = [], differentDirection = 0;
  function Square() {
  
    // this clicked place is right or wrong
    this.checkPlace = (tempX, tempY, change, changeSecond) => {
      if(tempX >= change && tempY >= change && tempX <= amountSquareX + changeSecond && tempY <= amountSquareY + changeSecond) return 1;
      else return 0; 
    }

    //use bfs to check the way 
    this.compareResult = () => {
      for(let i = 0 ; i <= amountSquareY + 1; i++) {
        seen[i] = [];
        cnt[i] = [];
        changeDirection[i] = [];
        for(let j = 0; j <= amountSquareX + 1; j++) {
          seen[i][j] = 0;
          cnt[i][j] = 0;
          changeDirection[i][j] = [];
        }
      }
      var l = 0, r = 0;
      needCheck[0] = {x: lastClick.x, y: lastClick.y};

      while(l <= r) {
        seen[needCheck[l].y][needCheck[l].x] = 1;
        // Check 4 directions of a square
        for(let i = 0; i < direction.length; i++) {
          var tempX = needCheck[l].x + direction[i].x;
          var tempY = needCheck[l].y + direction[i].y;
          if(this.checkPlace(tempX, tempY, 0, 1)) {
            // check if the direction between last place and new place are different.
            differentDirection = 1;
            for(let j = 0; j < changeDirection[needCheck[l].y][needCheck[l].x].length; j++) 
              if(direction[i].type == changeDirection[needCheck[l].y][needCheck[l].x][j]) differentDirection = 0;

            //if current square checked
            if(seen[tempY][tempX] && cnt[tempY][tempX] >= cnt[needCheck[l].y][needCheck[l].x] + differentDirection) {
              if(cnt[tempY][tempX] > cnt[needCheck[l].y][needCheck[l].x] + differentDirection) {
                cnt[tempY][tempX] = cnt[needCheck[l].y][needCheck[l].x] + differentDirection;
                needCheck[++r] = { 
                  x: tempX, 
                  y: tempY
                }
                //delete all last direction that we don't need to care and push a new direction
                while(changeDirection[tempY][tempX].length) {
                  changeDirection[tempY][tempX].pop();
                }
              }
              changeDirection[tempY][tempX].push(direction[i].type);
            }
            //if current square didn't check
            if(!seen[tempY][tempX] && !listSquare[tempY][tempX].needDraw) {
              seen[tempY][tempX] = 1;
              changeDirection[tempY][tempX].push(direction[i].type); 
              needCheck[++r] = { 
                x: tempX, 
                y: tempY
              }
              cnt[tempY][tempX] = cnt[needCheck[l].y][needCheck[l].x] + differentDirection;
            }
            //check the newClick
            if(tempX == newClick.x && tempY == newClick.y) {
              seen[tempY][tempX] = 1;
              if(cnt[tempY][tempX] > cnt[needCheck[l].y][needCheck[l].x] + differentDirection || !cnt[tempY][tempX])
                cnt[tempY][tempX] = cnt[needCheck[l].y][needCheck[l].x] + differentDirection;
            }
          }
        }
        l++;
      }
      console.log("way:", cnt[newClick.y][newClick.x]);
      //check the way from lastClick to NewClick
      if(cnt[newClick.y][newClick.x] <= maxChangeDirection && cnt[newClick.y][newClick.x]) {
        listSquare[lastClick.y][lastClick.x].needDraw = 0;
        listSquare[newClick.y][newClick.x].needDraw = 0;
        deletedSquare += 2;
      }
      lastClick = {x: -1, y: -1};
      newClick = {x: -1, y: -1};
    }

    this.update = (tempX, tempY) => { 
  
      // change the coordinate to the number of square
      tempX = Math.floor(tempX / size) + 1;
      tempY = Math.floor(tempY / size) + 1;
      if(this.checkPlace(tempX, tempY, 1, 0) && listSquare[tempY][tempX].needDraw) {
        //if user didn't click on any square
        if(lastClick.x == -1) {
          lastClick.x = tempX; 
          lastClick.y = tempY;
        }
        //if user clicked on a square
        else { 
          newClick.x = tempX;
          newClick.y = tempY;
          console.log(lastClick.x, lastClick.y, newClick.x, newClick.y);
          if(listSquare[lastClick.y][lastClick.x].color == listSquare[newClick.y][newClick.x].color
            && (lastClick.x != newClick.x || lastClick.y != newClick.y) ) this.compareResult();
          else {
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
          if(listSquare[i][j].needDraw) 
            roundRect(ctx, listSquare[i][j].x, listSquare[i][j].y, size, size, 10, 5, listSquare[i][j].color);
        }
      }
      if(deletedSquare == totalSquare) {
        deletedSquare = 0;
        alert("you won!!!");
        document.getElementById("startGame").style.opacity = 1;
      }
    }
  }