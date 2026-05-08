function checkPlace(changeX, changeY) {
  check = 0;
  for(let i = 1; i <= 4; i++) {
    if(place[listCube[typeCube][typeMember]["x"+i] + locationX + changeX]
      [listCube[typeCube][typeMember]["y"+i] + locationY + changeY] == 1) {
      check = 1;
      break;
    }
    if(listCube[typeCube][typeMember]["x"+i] + locationX + changeX < 0 
    || listCube[typeCube][typeMember]["x"+i] + locationX + changeX >= canvas.width) check = 1;
  }
}