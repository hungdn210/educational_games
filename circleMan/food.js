function Food() {
  for(let i = 0; i < amountFood; i++) {
    listFood[i] = {  
      x: random(width),
      y: random(height),
      color: colorFood[random(colorFood.length)]
    }
  }

  this.draw = () => {
    for(let i = 0; i < amountFood; i++) {
      ctx.beginPath();
      ctx.strokeStyle = listFood[i].color;
      ctx.fillStyle = listFood[i].color;
      ctx.arc(listFood[i].x, listFood[i].y, 10, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
    }
  }
  this.foodCheck = () => {
    //console.log(Math.sqrt(currentFoodX * currentFoodX + currentFoodX * currentFoodY));
    for(let i = 0 ; i < amountFood; i++) {
      var currentFoodX = Math.abs(character.x - listFood[i].x);
      var currentFoodY = Math.abs(character.y - listFood[i].y);
      while(Math.sqrt(currentFoodX * currentFoodX + currentFoodY * currentFoodY) <= character.radius) {
        userScore += 5;
        character.radius += 0.5;
        character.speed -= 0.1;
        listFood[i] = {
          x: random(width),
          y: random(height),
          color: colorFood[random(colorFood.length)]
        }
        currentFoodX = Math.abs(character.x - listFood[i].x);
        currentFoodY = Math.abs(character.t - listFood[i].y);
      }
    }
  }
}