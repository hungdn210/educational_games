var arrowGun = 0;
function Gun() {
  this.x = current2X;
  this.y = current2Y;
  console.log("gun", arrowGun);

  this.clear = () => {
    ctx.fillStyle = "#4A5660";
    ctx.strokeStyle = "#4A5660";
    ctx.arc(this.x, this.y, 5, 0, 2 * Math.PI);
  } 
 
  this.draw = () => {
    ctx.beginPath();
    ctx.fillStyle = "lime";
    ctx.strokeStyle = "lime";
    ctx.arc(this.x, this.y, 5, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fill();
  }

  this.update = () => {
    if(typeGun == 1) {
      this.clear();
      this.x += arrow[arrowGun].pushX;
      this.y += arrow[arrowGun].pushY;
      this.draw();
    }
  }
}