const canvas = document.querySelector(".canvas");
const ctx = canvas.getContext("2d");
const size = 25;

var listCube = [], clickTime = 0, tmp = 0, arrType = [], place = [], shadowY = 0, checkShadow = 0, changeX = 0, changeY = 0, range = 0;
var changePlaceX = 0, changePlaceY = 0, checked = 0, currentMember = 0, win = 0, colorCube = [], hihi = 0, timeRun = 0, endGame = 0, timeClick = 0;

setValue();

function setUpTypeCube() {
  for(let i = 1; i <= 1000; i++) {
    tmp = Math.floor(Math.random() * 7);
    arrType.push(tmp);
  }
}

function setUpPlace() {
  for(let i = 0; i <= canvas.width + 1; i++) {
    place[i] = [];
    for(let j = 0; j <= canvas.height + 1; j++) {
      place[i][j] = 0; 
    }
  }
}
function setUpColor() {
  for(let i = 0; i <= canvas.width + 1; i++) {
    colorCube[i] = [];
    for(let j = 0; j <= canvas.height + 1; j++) {
      colorCube[i][j] = ""; 
    }
  }
}

function startGame() {
  endGame = 0;
  timeClick++;
  timeRun = 500;
  ctx.fillStyle = "black";
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  setUpColor();
  setUpPlace();
  runCube();
}

window.addEventListener('keydown', e => {
  switch(e.key) {
    case "ArrowUp":
      if(endGame == 0) {
        range = 0;
        checked = 0;
        currentMember = typeMember;
        typeMember++; if(typeMember == listCube[typeCube].length) typeMember = 0;
        checkPlace(0, 0);
        if(check == 0) {
          typeMember--; if(typeMember < 0) typeMember = listCube[typeCube].length - 1;
          clear(currentX, currentY);
          typeMember++; if(typeMember == listCube[typeCube].length) typeMember = 0;
          drawCube();
          checked = 1;
        }
        else {
          if(listCube[typeCube][currentMember].distance < listCube[typeCube][typeMember].distance) 
            range = listCube[typeCube][typeMember].distance - listCube[typeCube][currentMember].distance;
            range *= 25;
          if(locationX >= 25 ) {
            checkPlace(-range, 0);
            if(check == 0) {
              typeMember--; if(typeMember < 0) typeMember = listCube[typeCube].length - 1;
              clear(currentX, currentY);
              locationX -= range;
              typeMember++; if(typeMember == listCube[typeCube].length) typeMember = 0;
              if(typeMember == listCube[typeCube].length) typeMember = 0;
              drawCube();
              checked = 1;
            }
          }
        }
        if(checked == 0) typeMember--; if(typeMember < 0) typeMember = listCube[typeCube].length - 1;
      }
      break;
    case "ArrowLeft":
      if(endGame == 0){
        if(locationX >= 25) {
          checkPlace(-25, 0);
          if(check == 0) locationX -= 25;
        }
        check = 0;
        clear(currentX, currentY);
        drawCube();
      }
      break;
    case "ArrowRight":
      if(endGame == 0) {
        checkPlace(25, 0);
        if(check == 0) locationX += 25;
        check = 0;
        if(locationX <= canvas.width - 25 - listCube[typeCube][typeMember].distance * 25) {
          clear(currentX, currentY);
          drawCube();
        }
      }
      break;
    case "ArrowDown":
      if(endGame == 0) {
        check = 0;
        shadowY = 0;
        while(check == 0) {
          checkPlace(0, shadowY);
          if(check == 0) shadowY += 25;
          else {shadowY -= 25;check = 1; break;}
          if(locationY + shadowY == 550) {shadowY -= 25; break;}
        }
        clear(currentX, currentY);
        locationY += shadowY;
        drawCube();
        for(let i = 1; i <= 4; i++) {
          place[listCube[typeCube][typeMember]["x"+i] + locationX][listCube[typeCube][typeMember]["y"+i] + locationY] = 1;
          colorCube[listCube[typeCube][typeMember]["x"+i] + locationX][listCube[typeCube][typeMember]["y"+i] + locationY] 
          = listCube[typeCube][typeMember].color;
        }
        typeCube = Math.floor(Math.random() * 7);
        typeMember = Math.floor(Math.random() * listCube[typeCube].length);
        check = 0;
        locationX = Math.floor(Math.random() * ((canvas.width - size) / 25 - listCube[typeCube][typeMember].distance));
        locationX *= 25;
        locationY = 0;
        checkChange = 1;
        checkWin();
      }
  }
})