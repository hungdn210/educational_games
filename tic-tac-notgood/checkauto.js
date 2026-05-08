function checkWinAuto() {
  if(place[1] + place[2] + place[3] == 20) {
    if(place[1] == 0) getValue[1].style.opacity = 1;
    if(place[2] == 0) getValue[2].style.opacity = 1;
    if(place[3] == 0) getValue[3].style.opacity = 1;
    checkOfAuto = 1;
    autoTurn = 1;
  }
  else if(place[4] + place[5] + place[6] == 20) {
    if(place[4] == 0) getValue[4].style.opacity = 1;
    if(place[5] == 0) getValue[5].style.opacity = 1;
    if(place[6] == 0) getValue[6].style.opacity = 1;
    checkOfAuto = 1;
    autoTurn = 1;
  }
  
  else if(place[7] + place[8] + place[9] == 20) {
    if(place[7] == 0) getValue[7].style.opacity = 1;
    if(place[8] == 0) getValue[8].style.opacity = 1;
    if(place[9] == 0) getValue[9].style.opacity = 1;
    checkOfAuto = 1;
    autoTurn = 1;
  }
  else if(place[1] + place[4] + place[7] == 20) {
    if(place[1] == 0) getValue[1].style.opacity = 1;
    if(place[4] == 0) getValue[4].style.opacity = 1;
    if(place[7] == 0) getValue[7].style.opacity = 1;
    checkOfAuto = 1;
    autoTurn = 1;
  }
  else if(place[2] + place[5] + place[8] == 20) {
    if(place[2] == 0) getValue[2].style.opacity = 1;
    if(place[5] == 0) getValue[5].style.opacity = 1;
    if(place[8] == 0) getValue[8].style.opacity = 1;
    checkOfAuto = 1;
    autoTurn = 1;
  }
  else if(place[3] + place[6] + place[9] == 20) {
    if(place[3] == 0) getValue[3].style.opacity = 1;
    if(place[6] == 0) getValue[6].style.opacity = 1;
    if(place[9] == 0) getValue[9].style.opacity = 1;
    checkOfAuto = 1;
    autoTurn = 1;
  }
  else if(place[1] + place[5] + place[9] == 20) {
    if(place[1] == 0) getValue[1].style.opacity = 1;
    if(place[5] == 0) getValue[5].style.opacity = 1;
    if(place[9] == 0) getValue[9].style.opacity = 1;
    checkOfAuto = 1;
    autoTurn = 1;
  }
  else if(place[3] + place[5] + place[7] == 20) {
    if(place[3] == 0) getValue[3].style.opacity = 1;
    if(place[5] == 0) getValue[5].style.opacity = 1;
    if(place[7] == 0) getValue[7].style.opacity = 1;
    checkOfAuto = 1;
    autoTurn = 1;
  }
}