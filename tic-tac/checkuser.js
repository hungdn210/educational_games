var check1 =[], check2 = [], check3 = [];
check1.push(1,4,7,1,2,3,1,3);
check2.push(2,5,8,4,5,6,5,5);
check3.push(3,6,9,7,8,9,9,7);
function checkUser() {
  for(let i = 0; i < check1.length; i++) {
    if(place[check1[i]] + place[check2[i]] + place[check3[i]] == 2){
      if(place[check1[i]] == 0) {
        setTimeout(() => {getValue[check1[i]].style.opacity = 1;},400);
        place[check1[i]] = 10;
        arrInput.push(check1[i]);
      }
      if(place[check2[i]] == 0) {
        setTimeout(() => {getValue[check2[i]].style.opacity = 1;},400);
        place[check2[i]] = 10;
        arrInput.push(check2[i]);
      }
      if(place[check3[i]] == 0) {
        setTimeout(() => {getValue[check3[i]].style.opacity = 1;},400);
        place[check3[i]] = 10;
        arrInput.push(check3[i]);
      }
      autoTurn = 1;
      break;
    }
  }
}