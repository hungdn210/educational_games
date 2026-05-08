var amountFood = 5;
function Food() {
  this.changePlace = (i) => {
    while(1) {
      var temp = 0;
      listFood[i].x = Math.floor(Math.random() * 29);
      listFood[i].y = Math.floor(Math.random() * 16);
      if(listFood[i].x == 28 && listFood[i].y % 2 == 1) listFood[i].x--; // block a bug (x= 28 y = 1)
      for(let j = 0; j <= amountBlock; j++) {
        if(listFood[i].x == block[j].ordinalX && listFood[i].y == block[j].ordinalY) temp = 1;
      }
      for(let j = 0; j <= i - 1; j++) {
        if(i == j) continue;
        if(listFood[i].x == listFood[j].x && listFood[i].y == listFood[j].y) temp = 1;
      } 
      if(listFood[i].x == currentX && listFood[i].y == currentY) temp = 1;
      if(listFood[i].x == current2X && listFood[i].y == current2Y) temp = 1;
      if(temp == 0) break;
    }
  }
  this.changeAllPlaceFood = () => {
    for(let i = 0; i <= amountFood; i++) {
      listFood[i] = new Object();
      this.changePlace(i);
    }
  }
  this.changeAllPlaceFood();
  this.clear = () => {

  }
  this.draw = () => {
    for(let i = 0; i <= amountFood; i++) {
      ctx.beginPath();
      ctx.fillStyle = "lime";
      ctx.strokeStyle = "lime";
      ctx.moveTo(bg[listFood[i].x][listFood[i].y].x - 1.5, bg[listFood[i].x][listFood[i].y].y);
      ctx.lineTo(bg[listFood[i].x][listFood[i].y].x - 1.5, bg[listFood[i].x][listFood[i].y].y - 10);
      ctx.lineTo(bg[listFood[i].x][listFood[i].y].x + 1.5, bg[listFood[i].x][listFood[i].y].y - 10);
      ctx.lineTo(bg[listFood[i].x][listFood[i].y].x + 1.5, bg[listFood[i].x][listFood[i].y].y - 7);
      ctx.lineTo(bg[listFood[i].x][listFood[i].y].x + 7.5, bg[listFood[i].x][listFood[i].y].y - 10);
      ctx.lineTo(bg[listFood[i].x][listFood[i].y].x + 12  , bg[listFood[i].x][listFood[i].y].y - 7);
      ctx.lineTo(bg[listFood[i].x][listFood[i].y].x + 7.5, bg[listFood[i].x][listFood[i].y].y - 5);
      ctx.lineTo(bg[listFood[i].x][listFood[i].y].x + 1.5, bg[listFood[i].x][listFood[i].y].y - 6.5);
      ctx.lineTo(bg[listFood[i].x][listFood[i].y].x, bg[listFood[i].x][listFood[i].y].y);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.fillStyle = "red";
      ctx.strokeStyle = "red";
      ctx.arc(bg[listFood[i].x][listFood[i].y].x, bg[listFood[i].x][listFood[i].y].y + 4, 8, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
    }
  }
  this.check = (who, placeX, placeY) => {
    for(let i = 0 ; i <= amountFood; i++) {
      if(listFood[i].x == placeX && listFood[i].y == placeY) {
        if(who == "user1") {
          user1Score++;
          console.log("food", listFood[i].x, listFood[i].y, computerFood.x, computerFood.y)
          if(listFood[i].x == computerFood.x && listFood[i].y == computerFood.y) {
            console.log("hihi");
            this.changePlace(i);
            updateLine();
          }
          else this.changePlace(i);
        }
        else {
          user2Score++;
          this.changePlace(i);
          updateLine();
        }
        updateScore(); 
      }
    }
  }
}