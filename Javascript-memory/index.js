var score = 0;
var boolCheck = 0;
var inputVal;
var i,levels =0, cnt, highScore = 0;
var arrSound=[];
var arrUser=[]; 
var temp = 0, randomNumber;

function outputScore(){
    document.getElementById('temp').innerHTML = levels;
}

function outputHighScore(){
    if(highScore < levels) highScore = levels;
    document.getElementById('temp-1').innerHTML = highScore;
}

function outputInformation(){
    if(levels == highScore) {
        alert('Congratulations!!! You have gotten over yourself.\n Your score is: ' + levels+' \n \n     Do you want to play my game again?');
    }
    
}

function check(){
    boolCheck = 0;
    console.log(arrSound[0]);
    console.log(arrUser[0]);
    for(i = 0; i < arrSound.length; i++){
        if(arrSound[i] != arrUser[i]) {
            outputInformation();
            levels = 0;
            boolCheck = 1;
            arrUser.splice(0, arrUser.length);
            arrSound.splice(0, arrSound.length);
            console.log("lose", arrUser.length, arrSound.length);
            document.getElementById("myStart").style.opacity= 1;
            outputScore();  
            break;
        }
    }
    if(boolCheck == 0) {
        levels++;
        outputScore();
        outputHighScore();
        arrUser.splice(0, arrUser.length);
        console.log("win", arrUser.length, arrSound.length);
        setTimeout(getInputValue,1000);
    }
}

function sounds1(){
    if(cnt > arrSound.length && arrSound.length != 0) {
        arrUser.push(1);
        document.getElementById('sound1').play();
        console.log(1, arrUser.length);
        document.getElementById('box-1').style.opacity = 0.5;
        setTimeout(function(){document.getElementById('box-1').style.opacity = 1;},700);
    }
    if(arrUser.length == arrSound.length && arrUser.length != 0) {
        console.log("YEAHhh");
        check();
    }
}
function sounds2(){
    if(cnt > arrSound.length && arrSound.length != 0) {
        arrUser.push(2);
        document.getElementById('sound2').play();
        console.log(2, arrUser.length);
        document.getElementById('box-2').style.opacity = 0.5;
        setTimeout(function(){document.getElementById('box-2').style.opacity = 1;},700);
    }
    if(arrUser.length == arrSound.length && arrUser.length != 0) {
        console.log("YEAHhh");
        check();
    }
}
function sounds3(){
    if(cnt > arrSound.length && arrSound.length != 0) {
        arrUser.push(3);
        document.getElementById('sound3').play();
        console.log(3, arrUser.length);
        document.getElementById('box-3').style.opacity = 0.5;
        setTimeout(function(){document.getElementById('box-3').style.opacity = 1;},700);
    }
    if(arrUser.length == arrSound.length && arrUser.length != 0) {
        console.log("YEAHhh");
        check();
    }
}
function sounds4(){
    if(cnt > arrSound.length && arrSound.length != 0) {
        if(arrSound.length > 0)
        arrUser.push(4);
        document.getElementById('sound4').play();
        console.log(4, arrUser.length);
        document.getElementById('box-4').style.opacity = 0.5;
        setTimeout(function(){document.getElementById('box-4').style.opacity = 1;},700);
    }
    if(arrUser.length == arrSound.length && arrUser.length != 0) {
        console.log("YEAHhh");
        check();
    }
}

function runGame(){
    if(arrSound[cnt-1] == 1) {
        document.getElementById('sound1').play();
        console.log(arrSound[cnt-1] , cnt);
        document.getElementById('box-1').style.opacity = 0.5;
        setTimeout(function(){document.getElementById('box-1').style.opacity = 1;},700);
    }
    if(arrSound[cnt-1] == 2) {
        document.getElementById('sound2').play();
        console.log(arrSound[cnt-1]  , cnt);
        document.getElementById('box-2').style.opacity = 0.5;
        setTimeout(function(){document.getElementById('box-2').style.opacity = 1;},700);
    }
    if(arrSound[cnt-1] == 3) {
        document.getElementById('sound3').play();
        console.log(arrSound[cnt-1], cnt);
        document.getElementById('box-3').style.opacity = 0.5;
        setTimeout(function(){document.getElementById('box-3').style.opacity = 1;},700);
    }
    if(arrSound[cnt-1] == 4) {
        document.getElementById('sound4').play();
        console.log(arrSound[cnt-1], cnt);
        document.getElementById('box-4').style.opacity = 0.5;
        setTimeout(function(){document.getElementById('box-4').style.opacity = 1;},700);
    }

    cnt++;
    if(cnt<= arrSound.length) setTimeout(runGame,1000);
}

function start(){
    cnt = 1;
    runGame();
}

function getInputValue(){
    document.getElementById('myInput').style.opacity = 0;
    document.getElementById('myStart').style.opacity = 0;
    inputVal = document.getElementById("myInput").value;
    if(inputVal.length == 0) inputVal = "Your best score:"; 
    else document.getElementById('nameUser').innerHTML = inputVal +"'s best score: ";
    randomNumber = Math.floor(Math.random()*(4)) + 1;
    arrSound.push(randomNumber);
    setTimeout(start,1000);
}
