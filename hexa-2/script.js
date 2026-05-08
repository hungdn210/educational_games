const canvas = document.querySelector(".myCanvas");
const ctx = canvas.getContext("2d");
const size = 20;

var bush, character, character2, food,sinBackground = 0, arrow = [], hopeType = 0, bg = [], lastTime = 0, listFood = [], amountBlock = 150;
var hopeColor = "", block = [], ordinalPlace = [], call = 0, hopeType2 = 0, cosBackground = 0, direction = 0, userClick = "", userClick2 = ""; 
var amountBush = 50, listBush = [], changePlaceFood = 0, user1Score = 0, user2Score = 0, checkBlock = [];

function sin(radian) { 
  return Math.sin(radian * Math.PI / 180);
}

function cos(radian) {
  return Math.cos(radian * Math.PI / 180);
}
 
function updateScore() {
  document.getElementById("scoreUser2").textContent = user2Score;
  document.getElementById("scoreUser1").textContent = user1Score;
}

function drawBackground(x, y) {
  canvas.style.backgroundColor = "black";
  ctx.beginPath();
  ctx.fillStyle = hopeColor;
  ctx.strokeStyle = "black";
  sinBackground = sin(60) * size;
  cosBackground = cos(60) * size;
  ctx.moveTo(x, y + cosBackground);
  ctx.lineTo(sinBackground + x, y);
  ctx.lineTo(2 * sinBackground + x, y + cosBackground);
  ctx.lineTo(2 * sinBackground + x, y + cosBackground + size);
  ctx.lineTo(sinBackground + x, y + 2 * cosBackground + size);
  ctx.lineTo(x, y + cosBackground + size);
  ctx.lineTo(x, y + cosBackground);
  ctx.fill(); 
  ctx.stroke(); 
}

function createPlace() {
  call++;
  let tmp = -1, tempX = 0, tempY = 0;
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  hopeColor = "#4A5660";
  for(let i = 5; i <= canvas.width - 2 * sinBackground; i += 2 * sinBackground) {                            //long line
    for(let j = 5; j <= canvas.height - (2 * cosBackground + size); j += 2 * cosBackground + 2 * size) {
      ordinalPlace[++tmp] = new Object();
      ordinalPlace[tmp].x = i;
      ordinalPlace[tmp].y = j;
      ordinalPlace[tmp].ordinalX = tempX;
      ordinalPlace[tmp].ordinalY = tempY;
      drawBackground(i, j);
      tempY += 2;
    }
    tempX++;
    tempY = 0;
  }
  tempX = 0; tempY = 1;
  for(let i = 5 + sinBackground; i <= canvas.width - 2 * sinBackground; i += 2 * sinBackground) {            // short line
    for(let j = 5 + cosBackground + size; j <= canvas.height - (2 * cosBackground + size); j += 2 * cosBackground + 2 * size) {
      ordinalPlace[++tmp] = new Object();
      ordinalPlace[tmp].x = i;
      ordinalPlace[tmp].y = j;
      ordinalPlace[tmp].ordinalX = tempX;
      ordinalPlace[tmp].ordinalY = tempY;
      drawBackground(i, j);
      tempY += 2;
    }
    tempX++;
    tempY = 1;
  }
  hopeColor = "black";
  if(call == 1) {
    for(let i = 0; i <= 30; i++) 
      checkBlock[i] = new Array();
    for(let i = 0; i <= amountBlock; i++) {
      block[i] = new Object();
      var temp = Math.floor(Math.random() * ordinalPlace.length);
      block[i] = ordinalPlace[temp];
      checkBlock[block[i].ordinalX][block[i].ordinalY] = 1;
      if(block[i].ordinalX == 27 && block[i].ordinalY % 2 == 1) checkBlock[28][block[i].ordinalY] = 1;
      if(block[i].ordinalX == 28 && block[i].ordinalY % 2 == 1) checkBlock[27][block[i].ordinalY] = 1;
    }
    if(call == 1) {
      var count = 0; 
      while(count <= amountBush) {
        var temp = 0; 
        listBush[count] = new Object();
        listBush[count] = ordinalPlace[Math.floor(Math.random() * ordinalPlace.length)];
        for(let i = 0; i <= amountBlock; i++) {
          if(listBush[count].ordinalX == block[i].ordinalX && listBush[count].ordinalY == block[i].ordinalY) temp = 1;
        }
        if(temp == 0) count++;
      } 
    }
  }
  else {
    for(let i = 0; i <= amountBlock; i++) {
      drawBackground(block[i].x, block[i].y);
    }
  }
}

function createArrow() {
  for(let i = 0; i <= 5; i++) {
    arrow[i] = new Object();
  }
  var temp = 12;
  arrow[0].x = 2 * size * sin(60); arrow[0].y = 0;                                      //left
  arrow[0].pushX = arrow[0].x / temp; arrow[0].pushY = 0;

  arrow[1].x = size * sin(60); arrow[1].y = -size - size / 2;                           //left up
  arrow[1].pushX = arrow[1].x / temp; arrow[1].pushY = arrow[1].y / temp;

  arrow[2].x = -size * sin(60); arrow[2].y = -size - size / 2;                          //right up
  arrow[2].pushX = arrow[2].x / temp; arrow[2].pushY = arrow[2].y / temp;

  arrow[3].x = -2 * size * sin(60); arrow[3].y = 0;                                     // right
  arrow[3].pushX = arrow[3].x / temp; arrow[3].pushY  = 0;

  arrow[4].x = -size * sin(60); arrow[4].y = size + size / 2;                           // right down
  arrow[4].pushX = arrow[4].x / temp; arrow[4].pushY = arrow[4].y / temp;

  arrow[5].x = size * sin(60); arrow[5].y = size + size / 2;                            // left down
  arrow[5].pushX = arrow[5].x / temp; arrow[5].pushY = arrow[5].y / temp;
}

function createArray() {
  for(let i = 0; i <= 29; i++) {
    bg[i] = new Array();
  }
  for(let i = 0; i <= 15; i++) {
    var runX = 0, runY = 0, valueX = 28; 
    if(i % 2 == 0) {
      runX = 5 + size * sin(60);
      runY = 5 + i * (size + size/ 2) + size;
      for(let j = 0; j <= 28; j++){
        bg[j][i] = new Object();
        bg[j][i].x = runX;
        bg[j][i].y = runY;
        runX += 2 * size * sin(60);
      }
    }
    else {
      runX = 5 + 2 * size * sin(60);
      runY = 5 + i * (size + size/ 2) + size;
      for(let j = 0; j <= 27; j++){
        bg[j][i] = new Object();
        bg[j][i].x = runX;
        bg[j][i].y = runY;
        runX += 2 * size * sin(60);
      }
      bg[28][i] = new Object();
      bg[28][i].x = bg[27][i].x;
      bg[28][i].y = bg[27][i].y;
    }
  }
  for(let i = 0; i <= 28; i++) {
    bg[i][16] = new Object();
    bg[i][16].x = 0;
    bg[i][16].y = 0;
  }
}

function start() {
  call = 0;
  updateScore();
  createPlace();
  createArrow();
  createArray();
  character = new Character(); 
  character2 = new Character2();
  food = new Food();
  bush = new Bush();
  updateLine();
  character.draw();
  time = 0; lastTime = 0;
  animation = requestAnimationFrame(runGame);
}


function runGame(time = 0) {
  animation = requestAnimationFrame(runGame);
  character.update();
  character2.update();
  bush.draw();
  food.draw();
  tempThoiNha();
}


window.addEventListener('keydown', e => {
  console.log(e.key);
  e.preventDefault();
  switch(e.key) {
    case "ArrowRight":  
      userClick = e.key;
      //change type of character
      hopeType = type - 1;                     
      if(hopeType < 0) hopeType = 5;
      break;
    case "ArrowLeft":
      userClick = e.key;
      //change type of character
      hopeType = type + 1;
      if(hopeType > 5) hopeType = 0;
      break;
    //   //stop character1
    // case "ArrowDown":
    //   if(userClick != e.key) userClick = e.key; 
    //   else userClick = "";
    //   break;
    
      case "a":  
      userClick2 = e.key;
      //change type of character2
      hopeType2 = type2 + 1;                     
      if(hopeType2 > 5) hopeType2 = 0;
      break;
    case "d":
      userClick2 = e.key;
      //change type of character2
      hopeType2 = type2 - 1;
      if(hopeType2 < 0) hopeType2 = 5;
      break;
    //   //stop character2
    // case "s":
    //   if(userClick2 != e.key) userClick2 = e.key; 
    //   else userClick2 = "";
    //   break;
  }
});
