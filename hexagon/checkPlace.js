function checkSomething() {
  for(let i = 0; i <= amountBlock; i++) {
    if(hopeX == block[i].ordinalX && hopeY == block[i].ordinalY) return 0;
  }
  if(hopeY >= 0  && hopeX <= 28 && hopeY <= 15 && hopeX >= 0 && hopeY >= 0) return 1;
}

function checkPlace() {
  if(type != hopeType) {
    console.log(userClick); 
    character.clear();
    createPlace();
    if(userClick == "ArrowRight") radian += 60;
    else if(userClick == "ArrowLeft") radian -= 60;
    if(radian == -360) radian = 0;
    if(radian == 360) radian = 0;
    type = hopeType;
    color1 = "pink";
    character.draw();
  }
  hopeX = currentX;
  hopeY = currentY;
  switch (type) {
    case 0: 
      hopeX++;
      break;
    case 1:
      if(currentY % 2 != 0) hopeX++;
      hopeY--;
      break;
    case 2:
      if(currentY % 2 == 0) hopeX--;
      hopeY--;
      break;
    case 3:
      hopeX--;
      break;
    case 4:
      if(currentY % 2 == 0) hopeX--;
      hopeY++;
      break;
    case 5:
      if(currentY % 2 != 0) hopeX++;
      hopeY++;
      break;
  }
  food.check("user1", currentX, currentY);
  if(checkSomething() && userClick != "ArrowDown") {
    if(Math.floor(nextPlace.x + arrow[type].x) >= Math.floor(bg[0][hopeY].x) 
    && Math.floor(nextPlace.x + arrow[type].x) <= Math.floor(bg[28][hopeY].x)) {
      currentX = hopeX;
      currentY = hopeY;
      if(currentX <= 28 && currentY <= 15 && currentX >= 0 && currentY >= 0) {
        nextPlace.x += arrow[type].x;
        nextPlace.y += arrow[type].y;
        stop = 10;
      }
    }
  }
} 