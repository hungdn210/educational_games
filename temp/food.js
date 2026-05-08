function Food () {
  this.x = 0;
  this.y = 0;
  this.change = function() {
    this.x = Math.floor(Math.random() * (canvas.height/20 -1));
    this.y = Math.floor(Math.random() * (canvas.width/20 - 1));
    this.x *= 20;
    this.y *=20;
  }

  this.draw = function() {
    ctx.fillStyle = "#FF0000";
    ctx.fillRect(this.x, this.y, size, size);
  }
}