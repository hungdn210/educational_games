const canvas = document.querySelector(".myCanvas");
const ctx = canvas.getContext("2d");
const size = 40;
const width = canvas.width;
const height = canvas.height; 
const bush_radius = 25;
const bush_size = bush_radius * 1.5;
const character_base_radius = 30;
const character_base_speed = 8;
const totalTime = 30 * 60;

var bush, animation, food, myCharacter, enemy, characterSkills, setTime = 1, tmp = 0, lastTime = 0, timeRemain = 0, needChangeTime = 0;
var timeRun = 0;
var amountFood = 20, listFood = [], character = {}, ClickX = 0, ClickY = 0, userScore = 0, speedSkill = {}, flashSkill = {};

var colorFood = [
  "red", "pink", "#C7D24F", "orange", "#C4D97E", "#92D983", "#DD99F6", "#F4AED0"
];
var colorCharacter = [
  "blue", "red", "green", "black", "gray", "brown"
]

function random(value) {
  return Math.floor(Math.random() * value);
}
function cos(value) {
  return Math.cos(value / 180 * Math.PI);
}
function sin(value) {
  return Math.sin(value / 180 * Math.PI);
}

function createLines() {
  ctx.beginPath();
  ctx.strokeStyle = "#D0D780";
  for(let i = 0; i <= width; i += size) {
    ctx.moveTo(i, 0);
    ctx.lineTo(i, height);
    ctx.stroke();
  }
  for(let i = 0; i <= height; i += size) {
    ctx.moveTo(0, i);
    ctx.lineTo(width, i);
    ctx.stroke();
  }
}

function setUpValueAgain() {
  character.radius = character_base_radius;
  character.speed = character_base_speed;
  userScore = 0;
  timeRun = 0;
}

function writeOnCanvas(time) {
  // if(needChangeTime) {
  //   timeRemain = ((setTime - 1) * totalTime - time) / 1000;
  //   needChangeTime = 0;
  //   console.log(timeRemain);
  // }
  ctx.strokeStyle = "red";
  ctx.font = "20px Georgia";
  ctx.strokeText("Your Score: " + userScore, size, size - 5);
  ctx.strokeStyle = "blue";
  ctx.font = "20px Georgia";
  ctx.strokeText("Time remaining: " + Math.floor((totalTime - timeRun) / 60), width - 200, size - 5);

  //write skills
  ctx.strokeStyle = "black";
  ctx.font = "15px Tahoma";
  ctx.strokeText("Speed", speedSkill.x - 20, speedSkill.y - 40);
  
  ctx.strokeStyle = "black";
  ctx.font = "15px Tahoma";
  ctx.strokeText("Flash", flashSkill.x - 20, flashSkill.y - 40);
}

function start() { 
  createLines();
  food = new Food();
  myCharacter = new MyCharacter(); 
  bush = new Bush();
  enemy = new Enemy();
  characterSkills = new CharacterSkills();
  food.draw();
  myCharacter.draw();
  animation = requestAnimationFrame(runGame);
}


function runGame(time = 0) {
  timeRun++;
  animation = requestAnimationFrame(runGame);
  myCharacter.update();  
  bush.update();
  bush.draw();
  enemy.draw();
  characterSkills.draw(); 
  writeOnCanvas(totalTime - timeRun);
  if(timeRun >= totalTime) {
    //console.log(time, setTime * totalTime);
    if(userScore >= 0) {
      alert("Victory!!!");
    }
    else alert("Defeat!!!");
    setUpValueAgain();
  }
}

function checkAngle() {
    
  character.angle = Math.atan2(ClickY - rect.top - character.y, ClickX - rect.left - character.x);

}

window.addEventListener("mousemove", function(event) {         
  ClickX = event.clientX;
  ClickY = event.clientY;
  checkAngle();
}) 