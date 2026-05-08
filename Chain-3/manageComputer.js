function ManageComputer() {

  this.update = () => {
    manageBooms.checkWin();
    if(currentUser) {
      this.checkPossibleSquare();
      currentUser = 0;
    }
  }

  this.score = () => {
    let score_1 = 0;
    let score_2 = 0;
    for(let i = 0; i < horizontalSquares; i++) {
      for(let j = 0; j < verticalSquares; j++) {
        if(square[i][j].color == color[0]) {
          score_1 += square[i][j].booms + 1;
          if(square[i][j].booms >= square[i][j].limit) score_1 += 4;
        }
        else if(square[i][j].color == color[1]) {
          score_2 += square[i][j].booms + 1;
          if(square[i][j].booms >= square[i][j].limit) score_2 += 4;
        }
      }
    }
    //console.log(x, y, score_1, score_2);
    return Math.random()/2+score_1-score_2;
  }

  this.duplicate = (caseCheck) => { 
    if(!caseCheck) {
      lastSquare = [];
      for(let i = 0; i < horizontalSquares; i++) {
        lastSquare[i] = [];
        for(let j = 0; j < verticalSquares; j++) {
          var oldValue = square[i][j];
          var newValue = {
            x: oldValue.x,
            y: oldValue.y,
            booms: oldValue.booms,
            limit: oldValue.limit,
            color: oldValue.color
          }
          lastSquare[i][j] = newValue;
        }
      }
    }
    else {
      square = [];
      for(let i = 0; i < horizontalSquares; i++) {
        square[i] = [];
        for(let j = 0; j < verticalSquares; j++) {
          var oldValue = lastSquare[i][j];
          var newValue = {
            x: oldValue.x,
            y: oldValue.y,
            booms: oldValue.booms,
            limit: oldValue.limit,
            color: oldValue.color
          }
          square[i][j] = newValue;
        }
      }
    }
  }
  this.checkPossibleSquare = () => {
    var maxValue_player2 = Infinity;
    var max_Location = {};
    this.duplicate(0);
    for(let i = 0; i < horizontalSquares; i++) {
      for(let j = 0; j < verticalSquares; j++) {
        if(square[i][j].color == color[currentUser] || square[i][j].color == "") {
          //temp value
          var lastAmountUser1 = amountUser1;
          square[i][j].booms++;
          square[i][j].color = color[currentUser];
          amountUser2++;
          if(square[i][j].booms > square[i][j].limit) {
            console.log("hhi", i, j);
            manageBooms.checkPlace(i, j);
          }
          var tempScore = this.score(i, j);
          console.log(tempScore);
          if(tempScore < maxValue_player2) {
            maxValue_player2 = tempScore;
            max_Location = {x: i, y: j};
          }
          this.duplicate(1);
          amountUser2--;
          amountUser1 = lastAmountUser1;
        }
      }
    }
    console.log("result", maxValue_player2, max_Location);  
    amountUser2++;
    square[max_Location.x][max_Location.y].booms++;
    square[max_Location.x][max_Location.y].color = color[currentUser];
    if(square[max_Location.x][max_Location.y].booms > square[max_Location.x][max_Location.y].limit)
      manageBooms.checkPlace(max_Location.x, max_Location.y);
    console.log(amountUser1, amountUser2);
    manageBooms.checkWin();
    //console.log(amountUser1, amountUser2);
    //console.log("new", square[0][0].booms);
  }
}
// last 0
// new 0
// last 1
// new 1