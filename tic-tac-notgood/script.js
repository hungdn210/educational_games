var arrInput = [];
var place = []
var check = 0, checkOfUser = 0, checkOfAuto = 0, autoTurn = 0, play = 0;
var getValue = [], userScore = 0, autoScore = 0;

getValue[1] = document.getElementById("o-1");
getValue[2] = document.getElementById("o-2");
getValue[3] = document.getElementById("o-3");
getValue[4] = document.getElementById("o-4");
getValue[5] = document.getElementById("o-5");
getValue[6] = document.getElementById("o-6");
getValue[7] = document.getElementById("o-7");
getValue[8] = document.getElementById("o-8");
getValue[9] = document.getElementById("o-9");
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
  document.getElementById("x1Appear-1").style.opacity = 0;
  document.getElementById("x1Appear-2").style.opacity = 0;
  document.getElementById("x1Appear-3").style.opacity = 0;
  document.getElementById("x1Appear-4").style.opacity = 0;
  document.getElementById("x1Appear-5").style.opacity = 0;
  document.getElementById("x1Appear-6").style.opacity = 0;
  document.getElementById("x1Appear-7").style.opacity = 0;
  document.getElementById("x1Appear-8").style.opacity = 0;
  document.getElementById("x1Appear-9").style.opacity = 0;
  //document.getElementById("startGame").style.left = 500 + 'px';
  hello.setAttribute("style",styleStart);
  play = 0;
}
function input (userPlace) {
  if(play == 0) { 
    check = 0;
    autoTurn = 0;
    for(let i = 0; i < arrInput.length; i++) {
      if(userPlace === arrInput[i]) {
        console.log("haizz");
        check = 1;
        break;
      }
    }
    console.log("so-1");
    if(check == 0) {
      console.log("haizze");
      arrInput.push(userPlace);
      place[userPlace] = 1;
      switch(userPlace) {
        case 1:
          document.getElementById("x1Appear-1").style.opacity = 1;
          break;
        case 2:
          document.getElementById("x1Appear-2").style.opacity = 1;
          break;
        case 3:
          document.getElementById("x1Appear-3").style.opacity = 1;
          break;
        case 4:
          document.getElementById("x1Appear-4").style.opacity = 1;
          break;
        case 5:
          document.getElementById("x1Appear-5").style.opacity = 1;
          break;
        case 6:
          document.getElementById("x1Appear-6").style.opacity = 1;
          break;
        case 7:
          document.getElementById("x1Appear-7").style.opacity = 1;
          break;
        case 8:
          document.getElementById("x1Appear-8").style.opacity = 1;
          break;
        case 9:
          document.getElementById("x1Appear-9").style.opacity = 1;
      }
      console.log("so-2");
        if(arrInput.length == 1) {
          firstplace();
        }
        if(arrInput.length > 2) { 
          checkWinUser();
          console.log("so-3");
          if(checkOfUser == 0) checkWinAuto();
          console.log("so-4");
          if(checkOfUser == 0 && checkOfAuto == 0) checkUser();
          console.log("so-5");
          if(checkOfUser == 0 && checkOfAuto == 0 && autoTurn == 0) turnOfAuto();
        }
        console.log("so-6");
        console.log(place[1],place[2],place[3],place[4],place[5],place[6],place[7],place[8],place[9]);
    }
    var checkRest = 0;
    for(let i = 1; i <= 9; i++) {
      if(place[i] == 0) checkRest = 1;
    }
    if(checkRest == 0 || checkOfUser == 1 || checkOfAuto == 1) {
      var styleStart ="right: 3000px";
      const hello = document.getElementById("startGame");
      hello.setAttribute("style",styleStart);
      play = 1;
      if(checkOfUser == 1) userScore++;
      if(checkOfAuto == 1) autoScore++;
      document.getElementById('scoreUser').textContent = userScore;
      document.getElementById('scoreAuto').textContent = autoScore;
    } 
  }
}