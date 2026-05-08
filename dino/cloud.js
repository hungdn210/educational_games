function Cloud() {
  this.x = 0;
  this.y = 0;
  this.draw = (changeX, changeY) => {
    for(let i = 0; i <  arrCloud.length; i++) {
      ctx.fillStyle = "blue";
      ctx.fillRect(arrCloud[i].x + changeX, arrCloud[i].y + changeY, size * 2 ,size * 1.5);
    }
  }
  this.clear = (changeX, changeY) => {
    for(let i = 0; i <  arrCloud.length; i++) {
      ctx.clearRect(arrCloud[i].x + changeX, arrCloud[i].y + changeY, size * 2 ,size * 1.5);
    }
  }
  this.update = () => {
    this.clear(this.x, this.y);
    this.x -= 2;
    this.draw(this.x, this.y);
    if(this.x + arrCloud[arrCloud.length - 1].x <= 0) {
      this.clear(this.x, this.y);
      this.x = 0;
    }
  }
}