function checkWinAuto() {
  for(let i = 0; i < check1.length; i++){
    if(place[check1[i]] + place[check2[i]] + place[check3[i]] == 20) {
      if(place[check1[i]] == 0) setTimeout(() => {getValue[check1[i]].style.opacity = 1;},400);
      if(place[check2[i]] == 0) setTimeout(() => {getValue[check2[i]].style.opacity = 1;},400);
      if(place[check3[i]] == 0) setTimeout(() => {getValue[check3[i]].style.opacity = 1;},400);
      checkOfAuto = 1;
      autoTurn = 1;
      break;
    }
  }
}