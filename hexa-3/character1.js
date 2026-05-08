var hopeX = 0, hopeY = 0, stop = 0, radian = 0, type = 0, sign = 0, hopeRadian = 0, currentX = 0, currentY = 0;
var nextPlace = {}, color1 = "";
function Character() {
  currentX = Math.floor(Math.random() * 29);
  currentY = Math.floor(Math.random() * 16); 
  while(1) {
    var temp = 0;
    currentX = Math.floor(Math.random() * 29); 
    currentY = Math.floor(Math.random() * 16);
    for(let i = 0; i <= amountBlock; i++) 
      if(currentX == block[i].ordinalX && currentY == block[i].ordinalY) temp = 1;
    if(temp == 0) break;
  }
  this.x = bg[currentX][currentY].x;
  this.y = bg[currentX][currentY].y;
  nextPlace.x = this.x;
  nextPlace.y = this.y;
  this.draw = () => {
    character2.draw();
    ctx.save(); 
    ctx.beginPath();
    ctx.fillStyle = color1;
    ctx.strokeStyle = color1;
    ctx.translate(this.x, this.y);
    ctx.rotate(radian * Math.PI / 180);               //change the radian
    ctx.translate(-this.x, -this.y);
    ctx.moveTo(this.x - size / 2, this.y - size / 2);
    ctx.lineTo(this.x + size / 2, this.y);
    ctx.lineTo(this.x - size / 2, this.y + size / 2);
    ctx.lineTo(this.x - size / 6, this.y);
    ctx.lineTo(this.x - size / 2, this.y - size / 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  this.clear = () => {
    color1 = "#4A5660";
    this.draw();
  }
  this.update = () => {
    if(stop == 0) {
      this.clear();
      createPlace();
      if(Math.floor(this.x * 1000) != Math.floor(nextPlace.x * 1000)) {
        this.x += arrow[type].pushX;
        this.y += arrow[type].pushY;
      }
      else checkPlace();
      color1 = "pink";
      this.draw();
    }
    else if(stop > 0) {stop--;}
  }
}
