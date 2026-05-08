var hope2X = 0, hope2Y = 0, stop2 = 0, radian2 = 0, type2 = 0, sign = 0, hopeRadian2 = 0, current2X = 0, current2Y = 0;
var nextPlace2 = {}, color2 = "";
function Character2() {
  current2X = Math.floor(Math.random() * 29);
  current2Y = Math.floor(Math.random() * 16);
  while(1) {  
    var temp = 0;
    current2X = Math.floor(Math.random() * 29);
    current2Y = Math.floor(Math.random() * 16);
    for(let i = 0; i <= amountBlock; i++)  
      if(current2X == block[i].ordinalX && current2Y == block[i].ordinalY) temp = 1;
    if(current2X == currentX && current2Y == currentY) temp = 1;
    if(temp == 0) break;
  }
  this.x = bg[current2X][current2Y].x;
  this.y = bg[current2X][current2Y].y;
  nextPlace2.x = this.x;
  nextPlace2.y = this.y;
  this.draw = () => { 
    ctx.save(); 
    ctx.beginPath();
    ctx.fillStyle = color2;
    ctx.strokeStyle = color2;
    ctx.translate(this.x, this.y);
    ctx.rotate(radian2 * Math.PI / 180);               //change the radian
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
    color2 = "#4A5660";
    this.draw();
  }
  this.update = () => {
    if(stop2 == 0) {
      this.clear();
      createPlace();
      character.draw();
      if(Math.floor(this.x * 1000) != Math.floor(nextPlace2.x * 1000)) {
        this.x += arrow[type2].pushX;
        this.y += arrow[type2].pushY;
      }
      else checkPlace2();
      color2 = "cyan";
      this.draw();
    }
    else if(stop2 > 0) stop2--;
  } 
}