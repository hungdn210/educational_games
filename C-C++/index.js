var score = 0;
var i,levels =0, cnt;
var arrSound=[]; 
var temp = 0, randomNumber;
document.write("<B> HELLO WORLD! </B>");

function outputScore(){
    document.getElementById('temp').innerHTML = levels;
}

function runGame(){
    if(arrSound[cnt-1] == 4) {
        document.getElementById('sound4').play();
        console.log(arrSound[cnt-1] + " " + cnt);
    }
    else if(arrSound[cnt-1] == 3) {
        document.getElementById('sound3').play();
        console.log(arrSound[cnt-1] + " " + cnt);
    }
    else if(arrSound[cnt-1] == 2) {
        document.getElementById('sound2').play();
        console.log(arrSound[cnt-1] + " " + cnt);
    }
    else if(arrSound[cnt-1] == 1) {
        document.getElementById('sound1').play();
        console.log(arrSound[cnt-1] + " " + cnt);
    }


    cnt++;
    if(cnt <= arrSound.length) setTimeout("runGame()",1000);
    return;
}

function start(){
    cnt = 1;
    runGame();
}

function getInputValue(){
    randomNumber = Math.floor(Math.random()*(4)) + 1;
    arrSound.push(randomNumber);
    levels++;
    outputScore();
    start();
}
