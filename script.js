var runStart = 0;

function start(event) {

    //Enter Key
    if (event.which == 13) {
        if (runWorkerId == 0) {
            runWorkerId = setInterval(run, 100);
            runSound.play();
            runStart = 1;
            backgroundWorkerId = setInterval(moveBackground, 100);
            scoreWorkerId = setInterval(updateScore, 100);
            blockWorkerId = setInterval(createBlock, 100);
            moveBlockWorkerId = setInterval(moveBlocks, 100);
        }
    }

    //Space Key
    if (event.which == 32) {
        if(runStart == 1){
            if (jumpWorkerId == 0) {
                clearInterval(runWorkerId);
                runSound.pause();
                runWorkerId = -1;
                jumpWorkerId = setInterval(jump, 100);
                jumpSound.play();
            }
        }
    }
}

// Run 

var player = document.getElementById("player");
var runImageNumber = 1;
var runWorkerId = 0;

var runSound = new Audio("run.mp3");
runSound.loop = true;

function run() {
    runImageNumber++;
    if (runImageNumber == 9) {
        runImageNumber = 1;
    }
    player.src = "Run (" + runImageNumber + ").png";
}

// Jump 

var jumpImageNumber = 1;
var jumpWorkerId = 0;
var playerMarginTop = 260;

var jumpSound = new Audio("jump.mp3");

function jump() {
    jumpImageNumber++;

    // jump up
    if (jumpImageNumber <= 6) {
        playerMarginTop = playerMarginTop - 25;
        player.style.marginTop = playerMarginTop + "px";
    }

    // jump down
    if (jumpImageNumber >= 7) {
        playerMarginTop = playerMarginTop + 25;
        player.style.marginTop = playerMarginTop + "px";
    }

    if (jumpImageNumber == 11) {
        jumpImageNumber = 1;
        clearInterval(jumpWorkerId);
        jumpWorkerId = 0;

        runWorkerId = setInterval(run, 100);
        runSound.play();
    }
    player.src = "Jump (" + jumpImageNumber + ").png";
}

// Background Move 

var background = document.getElementById("background");
var backgroundX = 0;
var backgroundWorkerId = 0;

function moveBackground() {
    backgroundX = backgroundX - 20;
    background.style.backgroundPositionX = backgroundX + "px";
}

// Score Update 

var score = document.getElementById("score");
var scoreValue = 0;
var scoreWorkerId = 0;

function updateScore() {
    scoreValue = scoreValue + 5;
    score.innerHTML = scoreValue;
    if(scoreValue>=500){
        
    }
}

// Create Obstacle

var blockWorkerId = 0;
var blockMarginLeft = 600;
var blockId = 1;

function createBlock() {
    var block = document.createElement("div");
    block.className = "block";

    block.id = "block" + blockId;
    blockId++;

    var gap = Math.random() * (1000 - 400) + 400;
    blockMarginLeft = blockMarginLeft + gap;
    block.style.marginLeft = blockMarginLeft + "px";

    background.appendChild(block);
}

// Move Obstacles

var moveBlockWorkerId = 0;

function moveBlocks() {
    for (var i = 1; i <= blockId; i++) {
        var currentBlock = document.getElementById("block" + i);
        var currentMarginLeft = currentBlock.style.marginLeft;
        var newMarginLeft = parseInt(currentMarginLeft) - 20;
        currentBlock.style.marginLeft = newMarginLeft + "px";
        if(newMarginLeft<=164){
            if(newMarginLeft>24){
                if(playerMarginTop>=260){
                    if(playerMarginTop<310){
                        clearInterval(runWorkerId);
                        runSound.pause();
                        clearInterval(jumpWorkerId);
                        jumpWorkerId = -1;
                        clearInterval(backgroundWorkerId);
                        clearInterval(scoreWorkerId);
                        clearInterval(blockWorkerId);
                        clearInterval(moveBlockWorkerId);
                        
                        deadWorkerId = setInterval(dead, 100);
                        deadSound.play();
                    }
                }
            }
        }
    }
}

// Dead 

var deadImageNumber = 1;
var deadWorkerId = 0;

var deadSound = new Audio("dead.mp3");

function dead(){
    deadImageNumber++;
    if(deadImageNumber == 11){
        deadImageNumber = 10;
        player.style.marginTop = "260px";

        document.getElementById("last").style.visibility = "visible";
        document.getElementById("endScore").innerHTML = scoreValue;

    }
    player.src = "Dead ("+deadImageNumber+").png";
}

function re(){
    location.reload();
}

function first(){
    var starts = document.getElementById("firstpg");
    starts.remove();
    second.style.visibility = "visible";
}

var second = document.getElementById("secondpg");

function ok(){
    second.remove();
    background.style.visibility = "visible";
}



