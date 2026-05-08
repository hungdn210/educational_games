function ManageTime() {
  this.firstX_1 = 80;
  this.firstY_1 = 50;
  this.firstX_2 = 850;
  this.firstY_2 = 50;
  this.distanceX = 30;
  this.distanceY = 500;
  timeUser1 = 500; 
  timeUser2 = 500; 

  this.update = () => {
    //if(currentUser == 0) timeUser1 -= 0.05;
    //else timeUser2 -= 0.05;
    this.draw();
    manageBooms.checkWin();
  }
  this.draw = () => {
    //draw left borders of time
    ctx.beginPath();
    ctx.strokeStyle = "red";
    ctx.lineWidth = 3;
    ctx.strokeRect(this.firstX_1, this.firstY_1, this.distanceX, this.distanceY);
    
    //draw the rest of left time
    ctx.beginPath();
    ctx.fillStyle = "orange";
    ctx.fillRect(this.firstX_1 + 2, this.firstY_1 + this.distanceY - timeUser1 + 2,
      this.distanceX - 4, timeUser1 - 4);
  }
}