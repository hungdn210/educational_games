function createAll() {
  let maxHei = 1, maxWid = 0.5, updateHei = 0.5, updateWid = 0.5;
  //create Dino
  dino[0] = [];
  var temp = -1;
  for(let i = 0; i <= 2; i++) {
    for(let j = 0.5; j <= 1.5; j++) {
      dino[0][++temp] = {x: j * size + size * 3, y: sky.height - i * size - size};
    }
  }
  dino[1] = [];
  var temp = -1;
  for(var i = 0; i <= 0.5; i += 0.5) {
    for(var j = 0; j <= 2; j++) {
      dino[1][++temp] = {x: j * size + size * 3, y: sky.height - i * size - size};
    }
  }
  //create Cactus
  for(let i = 0 ; i <= 2; i++) {
    temp = -1;
    cac[i] = [];
    for(let wid = 0; wid <= maxWid; wid += updateWid) {
      for(let hei  = 0 ; hei <= maxHei; hei += updateHei) {
        cac[i][++temp] = {x: canvas.width + wid * size, y: sky.height  - hei * size - size};
      }
    }
    maxHei += 0.5; maxWid += 0.5;
  }
  //create Cloud
  temp = -1;
  for(i = 0; i <= 2; i++ ){ 
    arrCloud[++temp] = {x: canvas.width + i * size, y: sky.height - 180}
  }
  arrCloud[++temp] = {x:canvas.width + 1 * size, y: sky.height - 180 - size};
  for(i = 30; i <= 32; i++) {
    arrCloud[++temp] = {x: canvas.width + i * size, y: sky.height - 180}
  }
  arrCloud[++temp] = {x:canvas.width + 31 * size, y: sky.height - 180 - size};
}