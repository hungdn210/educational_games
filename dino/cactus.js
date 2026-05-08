var tmp = 0;
function Cactus() {
  this.draw = (type, changeX, changeY) => {
    for(let i = 0; i < cac[typeCactus[type]].length; i++) {
      ctx.fillStyle = "red";
      ctx.fillRect(cac[typeCactus[type]][i].x + changeX, cac[typeCactus[type]][i].y + changeY, size, size); 
      placeCactus[type] = {
      minX: cac[typeCactus[type]][0].x + changeX, maxX:cac[typeCactus[type]][cac[typeCactus[type]].length - 1].x + changeX,
      minY: cac[typeCactus[type]][0].y + changeY, maxY:cac[typeCactus[type]][cac[typeCactus[type]].length - 1].y + changeY
      };
    } 
  }
  this.clear = (type, changeX, changeY) => {
    for(let i = 0; i < cac[typeCactus[type]].length; i++) {
      ctx.clearRect(cac[typeCactus[type]][i].x + changeX, cac[typeCactus[type]][i].y + changeY, size, size); 
    }
  }
  this.update = () => { 
    count++;
    for(let i = 0; i <= 2; i++) {
      if(count >= i * 80) {
        this.clear(i, cactusX[i], cactusY[i]);
        cactusX[i] -= runCactus;
        this.draw(i, cactusX[i], cactusY[i]);
        if(cac[typeCactus[i]][cac[typeCactus[i]].length - 1].x + cactusX[i] <= 0) {
          this.clear(i, cactusX[i], cactusY[i])
          typeCactus[i] = Math.floor(Math.random() * 3);
          cactusX[i] = 0;
          cactusY[i] = Math.floor(Math.random() * 6);
          cactusY[i] = -cactusY[i] * 10;  
          if(cactusY[i] != 0) cactusY[i] -= 7;
        }
      }
    }
  }
}