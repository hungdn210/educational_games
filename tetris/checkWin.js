function checkWin() {
  checked = 0;
  var winPlace = [];
  for(let i = 525; i >= 0; i -= 25) {
    win = 1;
    for(let j = 0; j <= 300; j += 25) {
      if(place[j][i] == 0) win = 0;
    }
    if(win  == 1) {
      checked = 1;
      winPlace.push(i);
    }
  }
  if(winPlace.length > 0) {
    for(let temp = winPlace.length; temp >= 0; temp--) {
      for(let i = winPlace[temp]; i >= 25; i -= 25) {
        for(let j = 0; j <= 300; j += 25) {
          place[j][i] = place[j][i - 25];
          colorCube[j][i] = colorCube[j][i - 25];
        }
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for(let i = 0; i <= 525; i += 25) {
        for(let j = 0; j <= 300; j += 25) {
          if(place[j][i] == 1) {
            ctx.fillStyle = colorCube[j][i];
            ctx.fillRect(j, i, size, size);
          }
        }
      }
    }
  }
}