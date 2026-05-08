function setValue() {
  listCube= new Array();
  listCube[0]= new Array(0);
  listCube[1]= new Array(0,0);
  listCube[2]= new Array(0,0,0,0);
  listCube[3]= new Array(0,0,0,0);
  listCube[4]= new Array(0,0);
  listCube[5]= new Array(0,0);
  listCube[6]= new Array(0,0,0,0);
  listCube[0][0] = {
    "x1" : 0, "y1": 0, "x2" : 25, "y2": 0, "x3" : 0, "y3": -25, "x4" : 25, "y4": -25, 
    "color": "#F3F30D",   
    "distance": 2
  }
  listCube[1][0] = {
    "x1" : 0, "y1": 0, "x2" : 0, "y2": -25, "x3" : 0, "y3": -50, "x4" : 0, "y4": -75, 
    "color": "#1BE7E7",
    "distance": 1
  }
  listCube[1][1] = {
    "x1" : 0, "y1": 0, "x2" : 25, "y2": 0, "x3" : 50, "y3": 0, "x4" : 75, "y4": 0, 
    "color": "#1BE7E7",
    "distance": 4
  }
  listCube[2][0] = {
    "x1" : 0, "y1": 0, "x2" : 25, "y2": 0, "x3" : 50, "y3": 0, "x4" : 0, "y4": -25, 
    "color": "#0EABE9", 
    "distance": 3
  }
  listCube[2][1] = {
    "x1" : 0, "y1": 0, "x2" : 0, "y2": -25, "x3" : 0, "y3": -50, "x4" : 25, "y4": -50, 
    "color": "#0EABE9",
    "distance": 2
  }
  listCube[2][2] = {
    "x1" : 50, "y1": 0, "x2" : 50, "y2": -25, "x3" : 25, "y3": -25, "x4" : 0, "y4": -25, 
    "color": "#0EABE9",
    "distance": 3
  }
  listCube[2][3] = {
    "x1" : 0, "y1": 0, "x2" : 25, "y2": 0, "x3" : 25, "y3": -25, "x4" : 25, "y4": -50, 
    "color": "#0EABE9",
    "distance": 2
  }
  listCube[3][0] = {
    "x1" : 0, "y1": 0, "x2" : 25, "y2": 0, "x3" : 50, "y3": 0, "x4" : 50, "y4": -25, 
    "color": "#EDB215",
    "distance": 3
  }
  listCube[3][1] = {
    "x1" : 0, "y1": 0, "x2" : 0, "y2": -25, "x3" : 0, "y3": -50, "x4" : 25, "y4": 0, 
    "color": "#EDB215",
    "distance": 2
  }
  listCube[3][2] = {
    "x1" : 0, "y1": 0, "x2" : 0, "y2": -25, "x3" : 25, "y3": -25, "x4" : 50, "y4": -25, 
    "color": "#EDB215",
    "distance": 3
  }
  listCube[3][3] = {
    "x1" : 0, "y1": -50, "x2" : 25, "y2": -50, "x3" : 25, "y3": -25, "x4" : 25, "y4": 0, 
    "color": "#EDB215",
    "distance": 2
  }
  listCube[4][0] = {
    "x1" : 0, "y1": -25, "x2" : 25, "y2": -25, "x3" : 25, "y3": 0, "x4" : 50, "y4": 0, 
    "color": "#F33D0E",
    "distance": 3
  }
  listCube[4][1] = {
    "x1" : 0, "y1": 0, "x2" : 0, "y2": -25, "x3" : 25, "y3": -25, "x4" : 25, "y4": -50, 
    "color": "#F33D0E",
    "distance": 2
  }
  listCube[5][0] = {
    "x1" : 0, "y1": 0, "x2" : 25, "y2": 0, "x3" : 25, "y3": -25, "x4" : 50, "y4": -25, 
    "color": "#1EDA1E",
    "distance": 3
  }
  listCube[5][1] = {
    "x1" : 25, "y1": 0, "x2" : 0, "y2": -25, "x3" : 25, "y3": -25, "x4" : 0, "y4": -50, 
    "color": "#1EDA1E",
    "distance": 2
  }
  listCube[6][0] = {
    "x1" : 0, "y1": 0, "x2" : 25, "y2": 0,  "x3" : 50, "y3": 0, "x4" : 25, "y4": -25, 
    "color": "#DD21DD",
    "distance": 3
  }
  listCube[6][1] = {
    "x1" : 0, "y1": 0, "x2" : 0, "y2": -25, "x3" : 0, "y3": -50, "x4" : 25, "y4": -25, 
    "color": "#DD21DD",
    "distance": 2
  }
  listCube[6][2] = {
    "x1" : 0, "y1": -25, "x2" : 25, "y2": -25, "x3" : 50, "y3": -25, "x4" : 25, "y4": 0, 
    "color": "#DD21DD",
    "distance": 3
  }
  listCube[6][3] = {
    "x1" : 25, "y1": 0, "x2" : 0, "y2": -25, "x3" : 25, "y3": -25, "x4" : 25, "y4": -50, 
    "color": "#DD21DD",
    "distance": 2
  }
  setValueHiHi(1,1);
}