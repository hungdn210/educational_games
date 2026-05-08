var check = 0, typeCube = 0, typeMember = 0, currentCube = 0, locationX = 0, locationY = 0, currentX = 0, currentY = 0, tmp = 0;
var checkChange = 0, run = 0;
function runCube() {
  
  typeCube = Math.floor(Math.random() * 7);
  typeMember = Math.floor(Math.random() * listCube[typeCube].length);

  locationX = Math.floor(Math.random() * (14 - listCube[typeCube][typeMember].distance));
  locationX *= size;
  locationY = 0;
  currentX = locationX;
  currentY = locationY;
  if(timeClick >= 2) clearInterval(run);
  run = setInterval(() => {
    if(locationY >= canvas.height) locationY = 0;
    clear(currentX, currentY);
    drawCube();
    checkChange = 0;
    locationY += size;
    checkPlace(0, 0);
    if(locationY == canvas.height || check == 1) {
      for(let i = 1; i <= 4; i++) {
        place[listCube[typeCube][typeMember]["x"+i] + locationX][listCube[typeCube][typeMember]["y"+i] + locationY - size] = 1;
        colorCube[listCube[typeCube][typeMember]["x"+i] + locationX][listCube[typeCube][typeMember]["y"+i] + locationY - size] = listCube[typeCube][typeMember].color;
      }
      if(locationY - size == 0) {
        clearInterval(run);
        endGame = 1;
        end();
      }
      checkWin();
      typeCube = Math.floor(Math.random() * 7);
      typeMember = Math.floor(Math.random() * listCube[typeCube].length);
      check = 0;
      locationX = Math.floor(Math.random() * ((canvas.width - size) / 25 - listCube[typeCube][typeMember].distance));
      locationX *= 25;
      locationY = 0;
      checkChange = 1;
    }
  }, timeRun);
}