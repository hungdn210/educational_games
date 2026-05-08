function checkUser() {
  if(place[1] + place[2] + place[3] == 2) {
    if(place[1] == 0) {
      getValue[1].style.opacity = 1;
      place[1] = 10;
      arrInput.push(1);
    }
    if(place[2] == 0) {
      getValue[2].style.opacity = 1;
      place[2] = 10;
      arrInput.push(2);
    }
    if(place[3] == 0) {
      getValue[3].style.opacity = 1;
      place[3] = 10;
      arrInput.push(3);
    }
    autoTurn = 1;
  }
  else if(place[4] + place[5] + place[6] == 2) {
    if(place[4] == 0) {
      getValue[4].style.opacity = 1;
      place[4] = 10;
      arrInput.push(4);
    }
    if(place[5] == 0) {
      getValue[5].style.opacity = 1;
      place[5] = 10;
      arrInput.push(5);
    }
    if(place[6] == 0) {
      getValue[6].style.opacity = 1;
      place[6] = 10;
      arrInput.push(6);
    }
    autoTurn = 1;
  }
  
  else if(place[7] + place[8] + place[9] == 2) {
    if(place[7] == 0) {
      getValue[7].style.opacity = 1;
      place[7] = 10;
      arrInput.push(7);
    }
    if(place[8] == 0) {
      getValue[8].style.opacity = 1;
      place[8] = 10;
      arrInput.push(8);
    }
    if(place[9] == 0) {
      getValue[9].style.opacity = 1;
      place[9] = 10;
      arrInput.push(9);
    }
    autoTurn = 1;
  }
  else if(place[1] + place[4] + place[7] == 2) {
    if(place[1] == 0) {
      getValue[1].style.opacity = 1;
      place[1] = 10;
      arrInput.push(1);
    }
    if(place[4] == 0) {
      getValue[4].style.opacity = 1;
      place[4] = 10;
      arrInput.push(4);
    }
    if(place[7] == 0) {
      getValue[7].style.opacity = 1;
      place[7] = 10;
      arrInput.push(7);
    }
    autoTurn = 1;
  }
  else if(place[2] + place[5] + place[8] == 2) {
    if(place[2] == 0) {
      getValue[2].style.opacity = 1;
      place[2] = 10;
      arrInput.push(2);
    }
    if(place[5] == 0) {
      getValue[5].style.opacity = 1;
      place[5] = 10;
      arrInput.push(5);
    }
    if(place[8] == 0) {
      getValue[8].style.opacity = 1;
      place[8] = 10;
      arrInput.push(8);
    }
    autoTurn = 1;
  }
  else if(place[3] + place[6] + place[9] == 2) {
    if(place[3] == 0) {
      getValue[3].style.opacity = 1;
      place[3] = 10;
      arrInput.push(3);
    }
    if(place[6] == 0) {
      getValue[6].style.opacity = 1;
      place[6] = 10;
      arrInput.push(6);
    }
    if(place[9] == 0) {
      getValue[9].style.opacity = 1;
      place[9] = 10;
      arrInput.push(9);
    }
    autoTurn = 1;
  }
  else if(place[1] + place[5] + place[9] == 2) {
    if(place[1] == 0) {
      getValue[1].style.opacity = 1;
      place[1] = 10;
      arrInput.push(1);
    }
    if(place[5] == 0) {
      getValue[5].style.opacity = 1;
      place[5] = 10;
      arrInput.push(5);
    }
    if(place[9] == 0) {
      getValue[9].style.opacity = 1;
      place[9] = 10;
      arrInput.push(9);
    }
    autoTurn = 1;
  }
  else if(place[3] + place[5] + place[7] == 2) {
    if(place[3] == 0) {
      getValue[3].style.opacity = 1;
      place[3] = 10;
      arrInput.push(3);
    }
    if(place[5] == 0) {
      getValue[5].style.opacity = 1;
      place[5] = 10;
      arrInput.push(5);
    }
    if(place[7] == 0) {
      getValue[9].style.opacity = 1;
      place[7] = 10;
      arrInput.push(7);
    }
    autoTurn = 1;
  }
}