function Bush() {
  this.radius = bush_radius;
  this.size = bush_size;
  this.x = random(width);
  this.y = random(height);
  this.speed = 15;
  this.radian = -123;
  this.arrow = "leftUp"
  this.draw = () => {
    ctx.beginPath();
    ctx.strokeStyle = "lime";
    ctx.fillStyle = "lime";
    var smallEdge = this.radius * cos(60);
    var longEdge = this.radius * sin(60);
    ctx.arc(this.x, this.y, this. radius, 0, 2 * Math.PI);
    temp = 0;
    ctx.moveTo(this.x - smallEdge, this.y - longEdge);
    ctx.lineTo(this.x, this.y - 2 * longEdge);
    ctx.lineTo(this.x + smallEdge, this.y - longEdge); 
    ctx.lineTo(this.x + smallEdge + this.radius, this.y - longEdge);
    ctx.lineTo(this.x + this.radius, this.y);
    ctx.lineTo(this.x + smallEdge + this.radius, this.y + longEdge);
    ctx.lineTo(this.x + smallEdge, this.y + longEdge);
    ctx.lineTo(this.x, this.y + 2 * longEdge);
    ctx.lineTo(this.x - smallEdge, this.y + longEdge);
    ctx.lineTo(this.x - smallEdge - this.radius, this.y + longEdge);
    ctx.lineTo(this.x - this.radius, this.y);
    ctx.lineTo(this.x - smallEdge - this.radius, this.y - longEdge);
    ctx.lineTo(this.x - smallEdge, this.y - longEdge);
    ctx.fill();
    ctx.stroke();
  }

  this.checkArrow = () => {
    var tempX = this.x + cos(this.radian) * this.speed;
    var tempY = this.y + sin(this.radian) * this.speed;
    if(tempY <= 0) {
      if(this.arrow == "leftUp") {
        this.arrow = "leftDown";
        this.radian += 270; 
      }
      else {
        this.arrow = "rightDown";
        this.radian -= 270;
      }
    }
    else if (tempY >= height) {
      if(this.arrow == "rightDown") {
        this.arrow = "rightUp";
        this.radian -= 90;
      }
      else {
        this.arrow = "leftUp";
        this.radian += 90;
      }
    } 
    else if (tempX <= 0) {
      if(this.arrow == "leftUp") {
        this.arrow = "rightUp";
        this.radian += 90; 
      }
      else {
        this.arrow = "rightDown";
        this.radian -= 90;
      }
    }
    else if (tempX >= width) {
      if(this.arrow == "rightUp") {
        this.arrow = "leftUp";
        this.radian -= 90;
      }
      else {
        this.arrow = "leftDown";
        this.radian += 90;
      }
    }
  }

  this.checkPlace = () => {
    var d = Math.sqrt(Math.pow(character.x - this.x, 2) + Math.pow(character.y - this.y, 2));
    if(d <= this.size + character.radius) {
      character.x = random(width);
      character.y = random(height);
      character.radius -= 3;
      character.speed += 0.6;
      this.speed += 1;
      character.color = colorCharacter[random(colorCharacter.length)];
      userScore -= 30;
    }
    if(character.radius <= 0) {
      alert("defeat!");
      setUpValueAgain();
    }
  }

  this.update = () => {
    this.checkArrow();
    this.x += cos(this.radian) * this.speed;
    this.y += sin(this.radian) * this.speed;
    this.checkPlace();
  }
}