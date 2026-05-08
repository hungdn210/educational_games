function drawCube() {
  while(canvas.width - locationX < listCube[typeCube][typeMember].distance * 25) {
    locationX -= 25;
  }
  currentX = locationX;
  currentY = locationY;
  for(let i = 1; i <= 4; i++) {
    ctx.fillStyle = listCube[typeCube][typeMember].color;
    ctx.fillRect(listCube[typeCube][typeMember]["x"+i] + locationX, 
    listCube[typeCube][typeMember]["y"+i] + locationY, size, size);
  }
}