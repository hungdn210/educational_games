function ManageComputer() {
  this.update = () => {
    if(currentUser) {
      this.findPossibleSquare();
      currentUser = 0;
    }
  } 
  this.findPossibleSquare = () => { 
    while(amountUser2 > 0 || amountUser1 == 1) {
      mouseLocation.x = random(horizontalSquares);
      mouseLocation.y = random(verticalSquares);
      if(square[mouseLocation.x][mouseLocation.y].color == color[currentUser] 
        || square[mouseLocation.x][mouseLocation.y].color == "") {
          //the number of booms in this square will increase
          square[mouseLocation.x][mouseLocation.y].booms++;
          square[mouseLocation.x][mouseLocation.y].color = color[currentUser];
            amountUser2++;
          //check if amount of booms on this square are higher than its limit
          if(square[mouseLocation.x][mouseLocation.y].booms > square[mouseLocation.x][mouseLocation.y].limit) 
            manageBooms.checkPlace(mouseLocation.x, mouseLocation.y);
        break;
      }
    }
  }
}