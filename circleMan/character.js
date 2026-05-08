var step = 0, moveX = 0, moveY = 0, nextX = 0, nextY = 0;
function MyCharacter() {
  character = {
    angle: 0,
    radius: 30, 
    speed: 8,
    x: random(width),
    y: random(height),
    color: colorCharacter[random(colorCharacter.length)]
  }

  this.checkPosition = () => {
    var rect = canvas.getBoundingClientRect();
    if(character.x > ClickX - rect.left - 5 && character.x < ClickX - rect.left + 5
    && character.y > ClickY - rect.top - 5 && character.y < ClickY - rect.top + 5) return 1;
    nextX = character.x + Math.cos(character.angle) * character.speed;
    nextY = character.y + Math.sin(character.angle) * character.speed;
    //console.log(Math.floor(nextX), Math.floor(ClickX - rect.left), Math.floor(nextY), Math.floor(ClickY - rect.top));
    if(nextX < ClickX - rect.left - 5 || nextY > ClickX - rect.left + 5) return 0;
    if(nextY < ClickY - rect.top - 5 || nextY > ClickY - rect.top + 5) return 0;
    return 1;
  }

  this.update = () => {
    checkAngle();
    if(!this.checkPosition()) {
      if(nextX >= 0 && nextX <= width)
        character.x = nextX;
      if(nextY >= 0 && nextY <= height)
        character.y = nextY;
    }
    food.foodCheck();
    this.clear();
    this.draw();
  }

  this.clear = () => {
    ctx.fillStyle = "#EEF1D1";
    ctx.fillRect(0, 0, width, height);
  }

  this.draw = () => { 
    createLines();
    food.draw();
    ctx.beginPath();
    ctx.fillStyle = character.color;
    ctx.strokeStyle = character.color;
    ctx.arc(character.x, character.y, character.radius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
  }
}