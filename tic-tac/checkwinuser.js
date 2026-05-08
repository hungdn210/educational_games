function checkWinUser() {
  for(let i = 0 ; i < check1.length; i++) {
    if(place[check1[i]] == place[check2[i]] && place[check2[i]] == place[check3[i]] && place[check3[i]] > 0) {
      checkOfUser = 1;
      break;
    }
  }
}