function run () {
  const run = setInterval(() => {
    if(locationY >= canvas.height) locationY = 0;
    clear(currentX, currentY);
    drawCube();
    checkChange = 0;
    locationY += size;
    checkPlace(0, 0);
    timeRun -= 50;
    if(locationY == canvas.height || check == 1) {
      for(let i = 1; i <= 4; i++) {
        place[listCube[typeCube][typeMember]["x"+i] + locationX][listCube[typeCube][typeMember]["y"+i] + locationY - size] = 1;
        colorCube[listCube[typeCube][typeMember]["x"+i] + locationX][listCube[typeCube][typeMember]["y"+i] + locationY] = listCube[typeCube][typeMember].color;
      }
      checkWin();
      typeCube = arrType[++currentCube];
      typeMember = Math.floor(Math.random() * listCube[typeCube].length);
      check = 0;
      locationX = Math.floor(Math.random() * ((canvas.width - size) / 25 - listCube[typeCube][typeMember].distance));
      locationX *= 25;
      locationY = 0;
      checkChange = 1;
    }
  }, timeRun);
}