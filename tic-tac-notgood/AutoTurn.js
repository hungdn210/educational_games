function turnOfAuto() {

  if(place[1] + place[2] + place[3] == 10) {
    if(place[1] == 0) {
      getValue[1].style.opacity = 1;
      arrInput.push(1);
      place[1] = 10;
      autoTurn = 1;
    }
    else if(place[3] == 0) {
      getValue[3].style.opacity = 1;
      arrInput.push(3);
      place[3] = 10;
      autoTurn = 1;
    }
  }
  else if(place[4] + place[5] + place[6] == 10) {
    if(place[4] == 0) {
      getValue[4].style.opacity = 1;
      arrInput.push(4);
      place[4] = 10;
      autoTurn = 1;
    }
    else if(place[6] == 0) {
      getValue[6].style.opacity = 1;
      arrInput.push(6);
      place[6] = 10;
      autoTurn = 1;
    }
  }
  
  else if(place[7] + place[8] + place[9] == 10) {
    if(place[7] == 0) {
      getValue[7].style.opacity = 1;
      arrInput.push(7);
      place[7] = 10;
      autoTurn = 1;
    }
    else if(place[9] == 0) {
      getValue[9].style.opacity = 1;
      arrInput.push(9);
      place[9] = 10;
      autoTurn = 1;
    }
  }
  else if(place[1] + place[4] + place[7] == 10) {
    if(place[1] == 0) {
      getValue[1].style.opacity = 1;
      arrInput.push(1);
      place[1] = 10;
      autoTurn = 1;
    }
    else if(place[7] == 0) {
      getValue[7].style.opacity = 1;
      arrInput.push(7);
      place[7] = 10;
      autoTurn = 1;
    }
  }
  else if(place[2] + place[5] + place[8] == 10) {
    if(place[2] == 0) {
      getValue[2].style.opacity = 1;
      arrInput.push(2);
      place[2] = 10;
      autoTurn = 1;
    }
    else if(place[8] == 0) {
      getValue[8].style.opacity = 1;
      arrInput.push(8);
      place[8] = 10;
      autoTurn = 1;
    }
  }
  else if(place[3] + place[6] + place[9] == 10) {
    if(place[3] == 0) {
      getValue[3].style.opacity = 1;
      arrInput.push(3);
      place[3] = 10;
      autoTurn = 1;
    }
    else if(place[9] == 0) {
      getValue[9].style.opacity = 1;
      arrInput.push(9);
      place[9] = 10;
      autoTurn = 1;
    }
  }
  else if(place[1] + place[5] + place[9] == 10) {
    if(place[1] == 0) {
      getValue[1].style.opacity = 1;
      arrInput.push(1);
      place[1] = 10;
      autoTurn = 1;
    }
    else if(place[9] == 0) {
      getValue[9].style.opacity = 1;
      arrInput.push(9);
      place[9] = 10;
      autoTurn = 1;
    }
  }
  else if(place[3] + place[5] + place[7] == 10) {
    if(place[3] == 0) {
      getValue[3].style.opacity = 1;
      arrInput.push(3);
      place[3] = 10;
      autoTurn = 1;
    }
    else if(place[7] == 0) {
      getValue[7].style.opacity = 1;
      arrInput.push(7);
      place[7] = 10;
      autoTurn = 1;
    }
  }
  if(autoTurn == 0) {
    place[0] = 1; let tmp = 1; var checkRest = 0;
    for(let i = 1; i <= 9 ; i++) {
      if(place[i] == 0) checkRest = 1;
    }
    if(checkRest == 1) {
      while(place[tmp] > 0) {
        tmp = Math.floor(Math.random()* 9 + 1);
      }
      if(tmp == 1) getValue[1].style.opacity = 1;
      else if(tmp == 2) getValue[2].style.opacity = 1;
      else if(tmp == 3) getValue[3].style.opacity = 1;
      else if(tmp == 4) getValue[4].style.opacity = 1;
      else if(tmp == 5) getValue[5].style.opacity = 1;
      else if(tmp == 6) getValue[6].style.opacity = 1;
      else if(tmp == 7) getValue[7].style.opacity = 1;
      else if(tmp == 8) getValue[8].style.opacity = 1;
      else if(tmp == 9) getValue[9].style.opacity = 1;
      place[0] = 0;
      arrInput.push(tmp);
      place[tmp] = 10;
    }
  }
}