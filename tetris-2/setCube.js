function createAnotherCube(type) {
  for(let i = 1; i < listCube[type].length; ++i) {
    listCube[type][i] = new Object();
    listCube[type][i].color = listCube[type][i - 1].color;
    listCube[type][i].sizeCube = listCube[type][i - 1].sizeCube;
    for(let j = 0; j <= 3; ++j) {
        listCube[type][i]["x" + j] = -listCube[type][i - 1]["y" + j];
        listCube[type][i]["y" + j] = listCube[type][i - 1]["x" + j] - listCube[type][i].sizeCube;
     }
  }
}

function createCube() {
  listCube = new Array();
  listCube[0] = new Array(0);
  listCube[1] = new Array(0,0,0,0);
  listCube[2] = new Array(0,0,0,0);
  listCube[3] = new Array(0,0,0,0);
  listCube[4] = new Array(0,0,0,0);
  listCube[5] = new Array(0,0,0,0);
  listCube[6] = new Array(0,0,0,0);

  //O
  listCube[0][0] = {
    "sizeCube": 50,
    "x0" : 0, "y0": 0, "x1" : 25, "y1": 0, "x2" : 0, "y2": -25, "x3" : 25, "y3": -25, 
    "color": "#EBFA0C",   
    "distance": 2
  }
  //I
  listCube[1][0] = {
    "sizeCube": 75,
    "x0" : 0, "y0": -50, "x1": 25, "y1": -50, "x2": 50, "y2": -50, "x3": 75, "y3": -50,
    "color": "#21FBFB",   
    "distance": 2
  }
  createAnotherCube(1);
  //T
  listCube[2][0] = {
    "sizeCube": 50,
    "x0" : 0, "y0": -25, "x1": 25, "y1": -25, "x2": 50, "y2": -25, "x3": 25, "y3": -50,
    "color": "#F710F7",   
    "distance": 2
  }
  createAnotherCube(2);
  //L
  listCube[3][0] = {
    "sizeCube": 50,
    "x0" : 0, "y0": -25, "x1": 25, "y1": -25, "x2": 50, "y2": -25, "x3": 50, "y3": -50,
    "color": "orange",   
    "distance": 2
  }
  createAnotherCube(3);
  //J
  listCube[4][0] = {
    "sizeCube": 50,
    "x0" : 0, "y0": -25, "x1": 25, "y1": -25, "x2": 50, "y2": -25, "x3": 0, "y3": -50,
    "color": "#092DEF",   
    "distance": 2
  }
  createAnotherCube(4);
  //S
  listCube[5][0] = {
    "sizeCube": 50,
    "x0" : 0, "y0": -25, "x1": 25, "y1": -25, "x2": 25, "y2": -50, "x3": 50, "y3": -50,
    "color": "#0CEF13",   
    "distance": 2
  }
  createAnotherCube(5);
  //Z
  listCube[6][0] = {
    "sizeCube": 50,
    "x0" : 0, "y0": -50, "x1": 25, "y1": -50, "x2": 25, "y2": -25, "x3": 50, "y3": -25,
    "color": "#FB2513 ",   
    "distance": 2
  }
  createAnotherCube(6);
}