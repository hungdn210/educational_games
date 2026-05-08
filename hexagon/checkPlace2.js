function checkSomething2() {
  for(let i = 0; i <= amountBlock; i++) {
    if(hope2X == block[i].ordinalX && hope2Y == block[i].ordinalY) return 0;
  }
  if(hope2Y >= 0  && hope2X <= 28 && hope2Y <= 15 && hope2X >= 0 && hope2Y >= 0) return 1;
}

function checkPlace2() {
  if(type2 != hopeType2) {
    console.log(userClick2);
    character2.clear();
    if(userClick2 == "d") radian2 += 60;
    else if(userClick2 == "a") radian2 -= 60;
    if(radian2 == -360) radian2 = 0;
    if(radian2 == 360) radian2 = 0;
    type2 = hopeType2;
    color2 = "cyan";
    character2.draw();
  }
  hope2X = current2X;
  hope2Y = current2Y;
  switch (type2) {
    case 0: 
      hope2X++;
      break;
    case 1:
      if(current2Y % 2 != 0) hope2X++;
      hope2Y--;
      break;
    case 2:
      if(current2Y % 2 == 0) hope2X--;
      hope2Y--;
      break;
    case 3:
      hope2X--;
      break;
    case 4:
      if(current2Y % 2 == 0) hope2X--;
      hope2Y++;
      break;
    case 5:
      if(current2Y % 2 != 0) hope2X++;
      hope2Y++;
      break;
  }
  food.check("user2", current2X, current2Y);
  if(checkSomething2() && userClick2 != "s") {
    if(Math.floor(nextPlace2.x + arrow[type2].x) >= Math.floor(bg[0][hope2Y].x) 
    && Math.floor(nextPlace2.x + arrow[type2].x) <= Math.floor(bg[28][hope2Y].x)) {
      current2X = hope2X;
      current2Y = hope2Y;
      if(current2X <= 28 && current2Y <= 15 && current2X >= 0 && current2Y >= 0) {
        nextPlace2.x += arrow[type2].x;
        nextPlace2.y += arrow[type2].y;
        stop2 = 10;
      }
    }
  }
}