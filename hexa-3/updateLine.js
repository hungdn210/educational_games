var typeCheck = [], needCheck = [], seen = [], l =0, r= 0, check = 0, way = [], computerFood = {}, ok = 0;

 
function createLine() {
  //if computer is in an even line
  typeCheck[0] = new Array();
  typeCheck[0][0] = new Object();
  typeCheck[0][0].x = -1; typeCheck[0][0].y = -1;
  typeCheck[0][1] = new Object();
  typeCheck[0][1].x = 0; typeCheck[0][1].y = -1;
  typeCheck[0][2] = new Object();
  typeCheck[0][2].x = +1; typeCheck[0][2].y = 0;
  typeCheck[0][3] = new Object(); 
  typeCheck[0][3].x = -1; typeCheck[0][3].y = 0;
  typeCheck[0][4] = new Object();
  typeCheck[0][4].x = -1; typeCheck[0][4].y = 1;
  typeCheck[0][5] = new Object();
  typeCheck[0][5].x = 0; typeCheck[0][5].y = 1;
  //if computer is in an odd line
  typeCheck[1] = new Array();
  typeCheck[1][0] = new Object();
  typeCheck[1][0].x = 0; typeCheck[1][0].y = -1;
  typeCheck[1][1] = new Object();
  typeCheck[1][1].x = 1; typeCheck[1][1].y = -1;
  typeCheck[1][2] = new Object();
  typeCheck[1][2].x = 1; typeCheck[1][2].y = 0;
  typeCheck[1][3] = new Object();
  typeCheck[1][3].x = -1; typeCheck[1][3].y = 0;
  typeCheck[1][4] = new Object();
  typeCheck[1][4].x = 0; typeCheck[1][4].y = 1;
  typeCheck[1][5] = new Object();
  typeCheck[1][5].x = 1; typeCheck[1][5].y = 1;

  needCheck[0] = new Object();
  for(let i = 0 ; i <= 30; i++) {
    seen[i] = new Array();
    way[i] = new Array();
    for(let j = 0 ; j <= 15; j++) {
      seen[i][j] = 0;
      way[i][j] = new Array();
    }
  }
}
function updateLine() {
  createLine();
  // set the first place for computer
  needCheck[0].x = current2X; needCheck[0].y = current2Y; computerFood = {}, ok = 0, placeNeedCheck = 0;
  seen[needCheck[0].x][needCheck[0].y] = 1;
  way[needCheck[0].x][needCheck[0].y].push(needCheck[0].x);
  way[needCheck[0].x][needCheck[0].y].push(needCheck[0].y);

  // start to check all possible lines
  l = 0; r = 0;
  while(l <= r) {
    //if computer is in an odd line
    var type = 0;
    if(needCheck[l].y % 2 != 0) type = 1;
    //need to check 6 neighbour of computer
    for(let i = 0 ; i <= 5; i++) {
      tempX = needCheck[l].x + typeCheck[type][i].x;
      tempY = needCheck[l].y + typeCheck[type][i].y;
      //check block
      check = 0;
      if(tempX >= 0 && tempY >= 0 && checkBlock[tempX][tempY]) check = 1;
      if(tempX >= 0 && tempX <= 28 && tempY >= 0 && tempY <= 15 && seen[tempX][tempY] == 0 && check == 0) {
        r++;
        needCheck[r] = new Object();
        needCheck[r].x = tempX;
        needCheck[r].y = tempY;
        seen[tempX][tempY] = 1;

        //create and add the new place
        var tmp = -1; 
        for(let j = 0; j < way[needCheck[l].x][needCheck[l].y].length; j++) {
          way[tempX][tempY][++tmp] = way[needCheck[l].x][needCheck[l].y][j];
        }
        way[tempX][tempY][++tmp] = tempX;
        way[tempX][tempY][++tmp] = tempY;
      }
      for(let j = 0; j <= amountFood; j++) { 
        if(tempX == listFood[j].x && tempY == listFood[j].y) {
          computerFood.x = tempX;
          computerFood.y = tempY;
          ok = 1;
          break;
        }
      }
    }
    if(ok) break;
    l++;
  }
}
function drawLineComputer() {
  ctx.beginPath();
  ctx.strokeStyle = "red";
  ctx.moveTo(bg[way[computerFood.x][computerFood.y][0]][way[computerFood.x][computerFood.y][1]].x,
    bg[way[computerFood.x][computerFood.y][0]][way[computerFood.x][computerFood.y][1]].y);
  for(let i = 2; i < way[computerFood.x][computerFood.y].length; i+=2) {
    tempX = way[computerFood.x][computerFood.y][i];
    tempY = way[computerFood.x][computerFood.y][i + 1];
    ctx.lineTo(bg[tempX][tempY].x, bg[tempX][tempY].y);
  }
  ctx.stroke();
}