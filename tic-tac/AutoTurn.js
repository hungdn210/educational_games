function turnOfAuto() {
  for(let i = 0; i < check1.length; i++) {
    if(place[check1[i]] + place[check2[i]] + place[check3[i]] == 10) {
      if(place[check1[i]] == 0) {
        setTimeout(() => {getValue[check1[i]].style.opacity = 1;},400);
        arrInput.push(check1[i]);
        place[check1[i]] = 10;
        autoTurn = 1;
      }
      else if(place[check3[i]] == 0){
        setTimeout(() => {getValue[check3[i]].style.opacity = 1;},400);
        arrInput.push(check3[i]);
        place[check3[i]] = 10;
        autoTurn = 1;
      }
      break;
    }
  }
  if(autoTurn == 0) {
    place[0] = 1;
    let tmp = 1; var checkRest = 0;
    for(let i = 1; i <= 9 ; i++) {
      if(place[i] == 0) checkRest = 1;
    }
    if(checkRest == 1) {
      while(place[tmp] > 0) {
        tmp = Math.floor(Math.random()* 9 + 1);
      }
      for(let i = 1; i <= 9; i++) {
        if(tmp == i) {
          setTimeout(() => {getValue[tmp].style.opacity = 1;},400);
          break;
        }
      }
      place[0] = 0;
      arrInput.push(tmp);
      place[tmp] = 10;
    }
  }
}