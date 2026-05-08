function Dinosaur() {
  this.x = 0;
  this.y = 0;

  this.checkPlace = () => {
    for(let i = dino[typeDino][0].x; i <= dino[typeDino][dino[typeDino].length - 1].x + size; i += 5) {
      for(let j = dino[typeDino][dino[typeDino].length - 1].y + lp - size; j <= dino[typeDino][0].y + lp + size; j += 5) {
        for(ii = 0; ii <= 2; ii++) {
          if(i >= placeCactus[ii].minX  && i <= placeCactus[ii].maxX && j >= placeCactus[ii].maxY && j <= placeCactus[ii].minY) {
            check = 1;
          }
        }
      }
    }
  }

  this.draw = (changeX, changeY) => {
    for(let i = 0; i < dino[typeDino].length; i++) {
      ctx.fillStyle = "green";
      ctx.fillRect(dino[typeDino][i].x + changeX, dino[typeDino][i].y + changeY, size, size); 
    }
    this.x = dino[typeDino][0].x + changeX;
    this.y = dino[typeDino][0].y + changeY;
    lp = changeY;
  }

  this.clear = (changeX, changeY) => {
    for(let i = 0; i < dino[typeDino].length; i++) {
      ctx.clearRect(dino[typeDino][i].x + changeX, dino[typeDino][i].y + changeY, size, size); 
    }
  }

  this.down = () => {
    this.clear(currentDino.x, currentDino.y);
    typeDino = 1;
    this.draw(currentDino.x, currentDino.y);
  }

  this.update = () => {
    time++;
    if(time % 10 == 0) myScore++;
    updateScore();
    if(checkClick['s'] || checkClick['ArrowDown']) {
      if(currentDino.y >= 0) this.down();
      // if(currentDino.y < 0) {
      //   if(currentDino.y + 20 > sky.height) dinoUp = sky.height - currentDino.y;
      //   else dinoUp = 15;
      // }
    }
    else {
      this.clear(currentDino.x, currentDino.y);
      typeDino = 0;
    }
    if(checkClick['w'] || checkClick['ArrowUp']) {
      typeDino = 0;
      if(currentDino.y == 0) {
        dinoUp = -5; maxHigh = -110; timeStop = 0;
      }
      else if(maxHigh >= -150) maxHigh -= 5;
    }
    //Up
    this.clear(currentDino.x, currentDino.y);
    if(currentDino.y + dinoUp >= 0) {
      dinoUp = 0; 
      currentDino.y = 0;
    }
    else currentDino.y += dinoUp;
    this.draw(currentDino.x, currentDino.y);
    this.checkPlace();
    if(currentDino.y <= maxHigh && currentDino.y != 0) {
      //  if(timeStop <= 5) {timeStop++; dinoUp = 0;}
      //  else dinoUp = 6;
      dinoUp = 5;
    }
  }
}