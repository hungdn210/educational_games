function clear(changePlaceX, changePlaceY) {
  if(checkChange == 0) {
    for(let i = 1; i <= 4; i++) 
      ctx.clearRect(listCube[typeCube][typeMember]["x"+i] + changePlaceX, 
      listCube[typeCube][typeMember]["y"+i] + changePlaceY, size, size);
  }
  else checkChange = 0;
}