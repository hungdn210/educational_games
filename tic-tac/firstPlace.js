function firstplace () {
  if(arrInput[0] % 2 == 0) {
    temp = Math.floor(Math.random() * 2);
    switch (arrInput[0]) {
      case 2: 
        if(temp == 0) {
          arrInput.push(7);
          place[7] = 10;
          setTimeout(() => {getValue[7].style.opacity = 1;},400);
        } 
        else {
          arrInput.push(9);
          place[9] = 10;
          setTimeout(() => {getValue[9].style.opacity = 1;},400);
        }
      break;
      case 4: 
        if(temp == 0) {
          arrInput.push(3);
          place[3] = 10;
          setTimeout(() => {getValue[3].style.opacity = 1;},400);
        } 
        else {
          arrInput.push(9);
          place[9] = 10;
          setTimeout(() => {getValue[9].style.opacity = 1;},400);
        }
      break;
      case 6: 
        if(temp == 0) {
          arrInput.push(1);
          place[1] = 10;
          setTimeout(() => {getValue[1].style.opacity = 1;},400);
        } 
        else {
          arrInput.push(7);
          place[7] = 10;
          setTimeout(() => {getValue[7].style.opacity = 1;},400);
        }
      break;
      case 8: 
        if(temp == 0) {
          arrInput.push(1);
          place[1] = 10;
          setTimeout(() => {getValue[1].style.opacity = 1;},400);
        } 
        else {
          arrInput.push(3);
          place[3] = 10;
          setTimeout(() => {getValue[3].style.opacity = 1;},400);
        }
    }
  }
  else if(arrInput[0] % 2 == 1 && arrInput[0] != 5) {
    let tmp = 5;
    while(tmp == 5) {
      tmp = Math.floor(Math.random() * 9 + 1);
      if(place[tmp] > 0) tmp = 5;
    }
    place[tmp] = 10;
    arrInput.push(tmp);
    for(let i = 1; i <= 9; i++) {
      if(tmp == i) {
        setTimeout(() => {getValue[tmp].style.opacity = 1;},400);
        break;
      }
    }
  } 
  else { 
    let tmp = Math.floor(Math.random() * 4 + 1);
    tmp *= 2;
    place[tmp] = 10;
    arrInput.push(tmp);
    if(tmp == 2) setTimeout(() => {getValue[tmp].style.opacity = 1;},400);
    else if(tmp == 4) setTimeout(() => {getValue[tmp].style.opacity = 1;},400);
    else if(tmp == 6) setTimeout(() => {getValue[tmp].style.opacity = 1;},400);
    else if(tmp == 8) setTimeout(() => {getValue[tmp].style.opacity = 1;},400);
  }
}