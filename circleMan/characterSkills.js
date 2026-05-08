function CharacterSkills() {
  this.radius = 30;
  speedSkill = {
    x: width - 50,
    y: height - 150
  }
  flashSkill = {
    x: width - 50,
    y: height - 50
  }
  this.draw = () => {
    ctx.beginPath();
    ctx.strokeStyle = "blue";
    ctx.fillStyle = "blue";
    ctx.arc(speedSkill.x, speedSkill.y, this.radius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(flashSkill.x, flashSkill.y, this.radius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
  }
}