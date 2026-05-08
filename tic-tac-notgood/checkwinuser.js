var temp = 0;

function checkWinUser() {
  if(place[1] == place[2] && place[2] == place[3] && place[3] > 0) checkOfUser = 1;
  else if(place[4] == place[5] && place[5] == place[6] && place[6] > 0) checkOfUser = 1;
  else if(place[7] == place[8] && place[8] == place[9] && place[9] > 0) checkOfUser = 1;
  else if(place[1] == place[4] && place[4] == place[7] && place[7] > 0) checkOfUser = 1;
  else if(place[2] == place[5] && place[5] == place[8] && place[8] > 0) checkOfUser = 1;
  else if(place[3] == place[6] && place[6] == place[9] && place[9] > 0) checkOfUser = 1;
  else if(place[1] == place[5] && place[5] == place[9] && place[9] > 0) checkOfUser = 1;
  else if(place[3] == place[5] && place[5] == place[7] && place[7] > 0) checkOfUser = 1;
}