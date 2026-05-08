function setValueHiHi(place, valueColor) {
  for(let i = 2; i <= 6; i++) {
    for(let j = 1; j < listCube[i].length; j++) {
      if(listCube[i][j - 1]["x" + j - 1] == 0) {
        if(listCube[i][j - 1].y == 0) {
          listCube[i][j].x = 0;
          listCube[i][j].y = -50;
        }
        else if(listCube[i][j - 1].y == )
      }
    }
  }
}