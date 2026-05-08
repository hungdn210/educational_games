var win = 0;

function won(y) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for(let j = y; j >= 0; j -= size){
    for(let i = 0; i <= canvas.width - size; i += size) {
      mark[i][j] = mark[i][j - size];
      colorCube[i][j] = colorCube[i][j - size];
    }
  }
  for(let i = 0; i <= canvas.width - size; i++) {
    for(let j = 0; j <= canvas.height - size; j++) {
      if(mark[i][j]) {
        ctx.fillStyle = colorCube[i][j];
        roundRect(ctx, i, j, size, size, 5, 5);
      }
    }
  }
}

function checkWin() {
  let j = canvas.height;
  while(j >= 0) {
    win = 1;
    for(let i = 0; i <= canvas.width - size; i += size) {
      if(!mark[i][j]) {
        win = 0;
        break;
      }
    }
    if(win == 0) j -= size;
    else {
      if(hopeTime > 200) hopeTime -= 50;
      score++;
      updateScore();
      won(j); 
    }
  }
}