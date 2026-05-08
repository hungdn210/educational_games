var arrInput = [];
var place = []
var check = 0, checkOfUser = 0, checkOfAuto = 0, autoTurn = 0, play = 0, temp = 0;
var getValue = [], userScore = 0, autoScore = 0;

for(let i = 1; i <= 9; i++) 
  getValue[i] = document.getElementById("o-" + i);
const hello = document.getElementById("startGame");

function start() {
  while(place.length > 0) place.pop();
  while(arrInput.length > 0) arrInput.pop();
  for(let i = 1; i <= 9; i++) getValue[i].style.opacity = 0;
  checkOfUser = 0; checkOfAuto = 0; autoTurn = 0;
  for(let i = 0; i <= 10; i++) place.push(0);
  var styleStart="left: 3000px;";
  document.getElementById('scoreUser').textContent = userScore;
  document.getElementById('scoreAuto').textContent = autoScore;
  const hello = document.getElementById("startGame");
  for(let i = 1; i <= 9; i++) 
    document.getElementById("x1Appear-"+ i).style.opacity = 0;
  hello.setAttribute("style",styleStart);
  play = 0;
}
function input (userPlace) {
  if(play == 0) { 
    check = 0;
    autoTurn = 0;
    for(let i = 0; i < arrInput.length; i++) {
      if(userPlace === arrInput[i]) {
        check = 1;
      }
    }
    if(check == 0) {
      arrInput.push(userPlace);
      place[userPlace] = 1;
      for(let i = 1; i <= 9; i++) {
        if(userPlace == i) {
          setTimeout(() => {document.getElementById("x1Appear-"+ i).style.opacity = 1;},200); 
        }
      }
      if(arrInput.length == 1) {
        firstplace();
      }
      if(arrInput.length > 2) { 
        checkWinUser();
        if(checkOfUser == 0) checkWinAuto();
        if(checkOfUser == 0 && checkOfAuto == 0) checkUser();
        if(checkOfUser == 0 && checkOfAuto == 0 && autoTurn == 0) turnOfAuto();
      }
    }
    var checkRest = 0;
    for(let i = 1; i <= 9; i++) {
      if(place[i] == 0) checkRest = 1;
    }
    if(checkRest == 0 || checkOfUser == 1 || checkOfAuto == 1) {
      setTimeout(() => {
        var styleStart ="right: 3000px";
        const hello = document.getElementById("startGame");
        hello.setAttribute("style",styleStart);
        play = 1;
        if(checkOfUser == 1) userScore++;
        if(checkOfAuto == 1) autoScore++;
        document.getElementById('scoreUser').textContent = userScore;
        document.getElementById('scoreAuto').textContent = autoScore;
      },500);
    } 
  }
}