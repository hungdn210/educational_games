function ManangeBooms() {
  //style of booms
  this.createBooms = (x, y, color) => {
    ctx.beginPath();
    //face
    ctx.lineWidth = 3;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.arc(x, y, radiusBooms, 0, 2 * Math.PI);

    //ears 
    ctx.moveTo(x - 9, y - 9);
    ctx.lineTo(x - 9, y - 12);
    ctx.lineTo(x - 4, y - 9);
    ctx.lineTo(x - 9, y - 9);

    ctx.moveTo(x + 9, y - 9);
    ctx.lineTo(x + 9, y - 12);
    ctx.lineTo(x + 4, y - 9);
    ctx.lineTo(x + 9, y - 9);
    ctx.stroke();
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = "black";
    ctx.fillStyle = "black";
    ctx.lineWidth = 1;

    //eyes
    ctx.moveTo(x - 3, y - 2);
    ctx.lineTo(x - 5, y - 2);
    ctx.lineTo(x - 6, y - 5);
    ctx.lineTo(x - 4, y - 5);
    ctx.lineTo(x - 3, y - 2);

    ctx.moveTo(x + 3, y - 2);
    ctx.lineTo(x + 5, y - 2);
    ctx.lineTo(x + 6, y - 5);
    ctx.lineTo(x + 4, y - 5);
    ctx.lineTo(x + 3, y - 2);
    ctx.fill();

    //tough
    ctx.moveTo(x - 5, y + 4);
    ctx.lineTo(x - 3, y + 2);
    ctx.lineTo(x , y + 4);
    ctx.lineTo(x + 3, y + 2);
    ctx.lineTo(x + 5, y + 4);
    ctx.stroke();

  }
  //drawing by the characteristics of a boom
  this.drawBooms = () => {
    for(let i = 0; i < horizontalSquares; i++) {
      for(let j = 0; j < verticalSquares; j++) {
        let x = square[i][j].x;
        let y = square[i][j].y;
        switch(square[i][j].booms) {
          case 1:
            this.createBooms(x, y, square[i][j].color);
          break;
          case 2:
            this.createBooms(x - 20, y - 10, square[i][j].color);
            this.createBooms(x + 20, y + 10, square[i][j].color);
          break;

          case 3:
            this.createBooms(x, y - 20, square[i][j].color);
            this.createBooms(x + 20, y + 15, square[i][j].color);
            this.createBooms(x - 20, y + 15, square[i][j].color);
          break;
          
          case 4:
            this.createBooms(x - 20, y - 20, square[i][j].color);
            this.createBooms(x + 20, y - 20, square[i][j].color);
            this.createBooms(x - 20, y + 20, square[i][j].color);
            this.createBooms(x + 20, y + 20, square[i][j].color);
          break;

          case 5:
            this.createBooms(x, y, square[i][j].color);
            this.createBooms(x - 20, y - 20, square[i][j].color);
            this.createBooms(x + 20, y - 20, square[i][j].color);
            this.createBooms(x - 20, y + 20, square[i][j].color);
            this.createBooms(x + 20, y + 20, square[i][j].color);
          break;
        }
      }
    }
  }
  
  this.checkAmountOfBooms = (currentSquare, nextSquare) => {
    //if the booms of next square is of the enemy 
    if(currentSquare.color != nextSquare.color) {
      if(currentSquare.color == color[0]) {
        amountUser1 += nextSquare.booms;
        amountUser2 -= nextSquare.booms;
      }
      else {
        amountUser1 -= nextSquare.booms;
        amountUser2 += nextSquare.booms;
      }
    }
  }
  //bfs to manage the new amount of every single square
  this.checkPlace = (tempX, tempY) => { 
    var l = 0, r = 0;
    needCheck[0] = {
      x: tempX,
      y: tempY
    }
    while(l <= r) {
      //just check the square whose booms are higher than its limit
      if(square[needCheck[l].x][needCheck[l].y].booms > square[needCheck[l].x][needCheck[l].y].limit) {
        let currentValue = square[needCheck[l].x][needCheck[l].y].booms;

        //check top of square
        if(needCheck[l].y - 1 >= 0) {
          currentValue--;
          this.checkAmountOfBooms(square[needCheck[l].x][needCheck[l].y], square[needCheck[l].x][needCheck[l].y - 1]);
          //the amount of booms of next square will be increase
          square[needCheck[l].x][needCheck[l].y - 1].booms++;
          square[needCheck[l].x][needCheck[l].y - 1].color = square[needCheck[l].x][needCheck[l].y].color;
          needCheck[++r] = {
            x: needCheck[l].x,
            y: needCheck[l].y - 1
          }
        }  

        //check bottom of square
        if(needCheck[l].y + 1 < verticalSquares) {
          currentValue--;
          this.checkAmountOfBooms(square[needCheck[l].x][needCheck[l].y], square[needCheck[l].x][needCheck[l].y + 1]);
          square[needCheck[l].x][needCheck[l].y + 1].booms++;
          square[needCheck[l].x][needCheck[l].y + 1].color = square[needCheck[l].x][needCheck[l].y].color;
          needCheck[++r] = {
            x: needCheck[l].x,
            y: needCheck[l].y + 1
          }
        }

        //check left of square 
        if(needCheck[l].x - 1 >= 0) {
          currentValue--;
          this.checkAmountOfBooms(square[needCheck[l].x][needCheck[l].y], square[needCheck[l].x - 1][needCheck[l].y]);
          square[needCheck[l].x - 1][needCheck[l].y].booms++;
          square[needCheck[l].x - 1][needCheck[l].y].color = square[needCheck[l].x][needCheck[l].y].color;
          needCheck[++r] = {
            x: needCheck[l].x - 1,
            y: needCheck[l].y
          }
        }

        //check right of square
        if(needCheck[l].x + 1 < horizontalSquares) {
          currentValue--;
          this.checkAmountOfBooms(square[needCheck[l].x][needCheck[l].y], square[needCheck[l].x + 1][needCheck[l].y]);
          square[needCheck[l].x + 1][needCheck[l].y].booms++;
          square[needCheck[l].x + 1][needCheck[l].y].color = square[needCheck[l].x][needCheck[l].y].color;
          needCheck[++r] = {
            x: needCheck[l].x + 1,
            y: needCheck[l].y
          }
        }
        square[needCheck[l].x][needCheck[l].y].booms = currentValue;
        if(!square[needCheck[l].x][needCheck[l].y].booms) square[needCheck[l].x][needCheck[l].y].color = "";
      }
      l++;
      if(amountUser2 <= 0 || amountUser1 <= 0) break;
    }
  }
  this.checkWin = () => { 

    //check Win or Lose 
    if((amountUser1 > 1 && amountUser2 <= 0) || timeUser2 <= 0) {
      document.getElementById("startButton").style.opacity = 1;
      amountUser1 = 0;
      if(timeUser2 <= 0 || timeUser1 <= 0) {
        if(amountUser1 < amountUser2) score_2++;
        else if(amountUser1 > amountUser2) score_1++;
        else {score_1 += 0.5; score_2 += 0.5;}
      }
      else score_1++;
      writeOnCanvas();
      stopGame = 1;
      allowRun = 0;
      document.getElementById("startButton").setAttribute("style", "position: relative; right: 300px;");
    } 

    else if((amountUser1 <= 0 && amountUser2 > 1) || timeUser1 <= 0) {
      document.getElementById("startButton").style.opacity = 1;
      amountUser2 = 0;
      score_2++;
      writeOnCanvas();
      stopGame = 1;
      allowRun = 0;
      document.getElementById("startButton").setAttribute("style", "position: relative; right: 300px;");
    }
    else allowRun = 1;
  }

  this.update = () => { 
    this.checkWin();
  }
}