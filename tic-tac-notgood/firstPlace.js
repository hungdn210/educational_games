function firstplace () {
  if(arrInput[0] % 2 == 0) {
    switch (arrInput[0]) {
      case 2: 
        temp = Math.floor(Math.random() * 2);
        if(temp == 0) {
          arrInput.push(7);
          place[7] = 10;
          getValue[7].style.opacity = 1;
        } 
        else {
          arrInput.push(9);
          place[9] = 10;
          getValue[9].style.opacity = 1;
        }
      break;
      
      case 4: 
        temp = Math.floor(Math.random() * 2);
        if(temp == 0) {
          arrInput.push(3);
          place[3] = 10;
          getValue[3].style.opacity = 1;
        } 
        else {
          arrInput.push(9);
          place[9] = 10;
          getValue[9].style.opacity = 1;
        }
      break;

      case 6: 
        temp = Math.floor(Math.random() * 2);
        if(temp == 0) {
          arrInput.push(1);
          place[1] = 10;
          getValue[1].style.opacity = 1;
        } 
        else {
          arrInput.push(7);
          place[7] = 10;
          getValue[7].style.opacity = 1;
        }
      break;

      case 8: 
        temp = Math.floor(Math.random() * 2);
        if(temp == 0) {
          arrInput.push(1);
          place[1] = 10;
          getValue[1].style.opacity = 1;
        } 
        else {
          arrInput.push(3);
          place[3] = 10;
          getValue[3].style.opacity = 1;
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
    if(tmp == 1) getValue[1].style.opacity = 1;
    else if(tmp == 2) getValue[2].style.opacity = 1;
    else if(tmp == 3) getValue[3].style.opacity = 1;
    else if(tmp == 4) getValue[4].style.opacity = 1;
    else if(tmp == 5) getValue[5].style.opacity = 1;
    else if(tmp == 6) getValue[6].style.opacity = 1;
    else if(tmp == 7) getValue[7].style.opacity = 1;
    else if(tmp == 8) getValue[8].style.opacity = 1;
    else if(tmp == 9) getValue[9].style.opacity = 1;
  } 
  else { 
    let tmp = Math.floor(Math.random() * 4 + 1);
    tmp *= 2;
    place[tmp] = 10;
    arrInput.push(tmp);
    if(tmp == 2) getValue[2].style.opacity = 1;
    else if(tmp == 4) getValue[4].style.opacity = 1;
    else if(tmp == 6) getValue[6].style.opacity = 1;
    else if(tmp == 8) getValue[8].style.opacity = 1;
  }
}