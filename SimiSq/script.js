const cvl = document.getElementById("canvasLeft");
const cvr = document.getElementById("canvasRight");
const ctx = cvl.getContext("2d");
const ctx1 = cvr.getContext("2d");
const sizeSq = 30;
const horiSqCnt = cvl.width / sizeSq;
const vertSqCnt = cvl.height / sizeSq;

var boardL, boardR;
var sqLeft = [], sqRight = [];

function setUpValue() {
  for(let i = 0; i < horiSqCnt; i++) {
    sqLeft[i] = [];
    sqRight[i] = [];
    for(let j = 0; j < vertSqCnt; j++) {
      sqLeft[i][j] = {
        x: i * sizeSq + sizeSq / 2,
        y: j * sizeSq + sizeSq / 2,
        diff: 0
      }
      sqRight[i][j] = {
        x: i * sizeSq + sizeSq / 2,
        y: j * sizeSq + sizeSq / 2,
        diff: 0
      }
    }
  }

}

function drawBg() {

}

function startGame() {
  setUpValue();
  drawBg();
}
