function checkPlace(hopeX, hopeY) {
  for(let i = 0; i <= 3; ++i) {
    if(listCube[typeCube][typeMember]["y" + i] > 0) console.log(typeCube, typeMember);
  }
  for(let i = 0; i <= 3; ++i) {
    if(listCube[typeCube][typeMember]["x" +  i] + hopeX >= canvas.width || listCube[typeCube][typeMember]["x" +  i] + hopeX < 0
    || mark[listCube[typeCube][typeMember]["x" + i] + hopeX][listCube[typeCube][typeMember]["y" + i] + hopeY]) return 0;
  }
  return 1;
}
function checkPlace2(hopeX, hopeY, member) {
  for(let i = 0; i <= 3; ++i) {
    if(listCube[typeCube][member]["x" + i] + hopeX < 0) return 0;
    if(mark[listCube[typeCube][member]["x" + i] + hopeX][listCube[typeCube][member]["y" + i] + hopeY]) return 0;
    if(listCube[typeCube][member]["y" + i] + hopeY >= canvas.height) return 0;
  }
  return 1;
}