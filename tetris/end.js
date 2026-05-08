function end() {
  for(let i = 0; i <= 525; i++) {
    for(let j = 0; j <= 300; j++) {
      if(place[j][i] == 1) {
        ctx.fillStyle = "gray";
        ctx.fillRect(j, i, size, size);
      }
    }
  }
}