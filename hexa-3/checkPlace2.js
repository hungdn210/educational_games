var placeNeedCheck = 0, stopNow = 0;
function checkSomething2() {
  for(let i = 0; i <= amountBlock; i++) {
    if(hope2X == block[i].ordinalX && hope2Y == block[i].ordinalY) return 0;
  }
  if(hope2Y >= 0  && hope2X <= 28 && hope2Y <= 15 && hope2X >= 0 && hope2Y >= 0) return 1;
} 

function checkType() {
  placeNeedCheck += 2;
  var tp1X = way[computerFood.x][computerFood.y][placeNeedCheck - 2]; 
  var tp1Y = way[computerFood.x][computerFood.y][placeNeedCheck - 1];
  var tp2X = way[computerFood.x][computerFood.y][placeNeedCheck];
  var tp2Y = way[computerFood.x][computerFood.y][placeNeedCheck + 1];
  //console.log(placeNeedCheck, way[computerFood.x][computerFood.y].length - 1, hope2X, hope2Y, tp1X, tp1Y, tp2X, tp2Y);
  if(tp1Y % 2 == 0) {
    if(tp1X == tp2X - 1 && tp1Y == tp2Y) type2 = 0;
    else if(tp1X == tp2X && tp1Y == tp2Y + 1) type2 = 1;
    else if(tp1X == tp2X + 1 && tp1Y == tp2Y + 1) type2 = 2;
    else if(tp1X == tp2X + 1 && tp1Y == tp2Y) type2 = 3;
    else if(tp1X == tp2X + 1 && tp1Y == tp2Y - 1) type2 = 4;
    else if(tp1X == tp2X && tp1Y == tp2Y - 1) type2 = 5;
  }
  else {
    if(tp1X == tp2X - 1 && tp1Y == tp2Y) type2 = 0;
    else if(tp1X == tp2X - 1 && tp1Y == tp2Y + 1) type2 = 1;
    else if(tp1X == tp2X && tp1Y == tp2Y + 1) type2 = 2;
    else if(tp1X == tp2X + 1 && tp1Y == tp2Y) type2 = 3;
    else if(tp1X == tp2X && tp1Y == tp2Y - 1) type2 = 4;
    else if(tp1X == tp2X - 1 && tp1Y == tp2Y - 1) type2 = 5;
  }
  if(placeNeedCheck > way[computerFood.x][computerFood.y].length - 1) stopNow = 1;
}

function checkPlace2() {
  // if(type2 != hopeType2) {
  //   character2.clear();
  //   if(userClick2 == "d") radian2 += 60;
  //   else if(userClick2 == "a") radian2 -= 60;
  //   if(radian2 == -360) radian2 = 0;
  //   if(radian2 == 360) radian2 = 0;
  //   type2 = hopeType2;
  //   color2 = "cyan";
  //   character2.draw();
  // }
  hope2X = current2X;
  hope2Y = current2Y;
  checkType();
  if(stopNow == 0) {
    //console.log("no chay kia", hope2X, hope2Y);
    switch (type2) {
      case 0: 
        radian2 = 0; 
        hope2X++;
        break;
      case 1:
        radian2 = 300;
        if(current2Y % 2 != 0) hope2X++;
        hope2Y--;
        break;
      case 2:
        radian2 = 240;
        if(current2Y % 2 == 0) hope2X--;
        hope2Y--;
        break;
      case 3:
        radian2 = 180;
        hope2X--;
        break;
      case 4:
        radian2 = 120;
        if(current2Y % 2 == 0) hope2X--;
        hope2Y++;
        break;
      case 5:
        radian2 = 60;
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
  else food.check("user2", current2X, current2Y);
  stopNow = 0;
}