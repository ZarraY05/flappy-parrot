
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const cubeImg = new Image(); cubeImg.src = "parrot.png";
const gameMusic = new Audio("flappy-parrot.mp3");

    gameMusic.loop = true
    gameMusic.volume = 0.6

let gameRunning = false;

let cube = {
    x: 50,
    y: 250,
    size: 25,
    velocity: 0,
    gravity: 0.4,
    jumpForce: -7
};

let pipes = [];
let pipeWidth = 60;
let pipeGap = 150;

let score = 0;
let bestScore = localStorage.getItem("best") || 0;

document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        if (!gameRunning) startGame();
        cube.velocity = cube.jumpForce;
    }
});

function startGame() {
    gameRunning = true;
    cube.y = 250;
    cube.velocity = 0;
    pipes = [];
    score = 0;
    
    gameMusic.currentTime = 0;
    gameMusic.play();
   
    pipes.push(createPipe());

    requestAnimationFrame(gameLoop);
}


function createPipe() {
    const topHeight = Math.floor(Math.random() * (canvas.height - pipeGap));
    return {
        x: canvas.width,
        top: topHeight,
        bottom: topHeight + pipeGap
    };
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    cube.velocity += cube.gravity;
    cube.y += cube.velocity;

    ctx.drawImage(cubeImg, cube.x, cube.y, cube.size, cube.size);

    pipes.forEach((p, i) => {
        p.x -= 2; // rychlost

        ctx.fillStyle = "#79716B";
        ctx.fillRect(p.x, 0, pipeWidth, p.top);
        ctx.fillRect(p.x, p.bottom, pipeWidth, canvas.height - p.bottom);

        if (
            cube.x < p.x + pipeWidth &&
            cube.x + cube.size > p.x &&
            (cube.y < p.top || cube.y + cube.size > p.bottom)
        ) {
            endGame();
        }

        if (p.x + pipeWidth === cube.x) {
            score++;
        }

 
        if (p.x === canvas.width - 200) {
            pipes.push(createPipe());
        }
    });

    pipes = pipes.filter((p) => p.x + pipeWidth > 0);

    ctx.fillStyle = "black";
    ctx.font = "24px Arial";
    ctx.fillText(`Skóre: ${score}`, 10, 30);
    ctx.fillText(`Nejlepší: ${bestScore}`, 10, 60);

    if (cube.y + cube.size > canvas.height || cube.y < 0) {
        endGame();
    }

    if (gameRunning) requestAnimationFrame(gameLoop);
}

function endGame() {
    gameRunning = false;
    gameMusic.pause();

    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("best", bestScore);
    }

    ctx.fillStyle = "black";
    ctx.font = "32px Arial";
    ctx.fillText("Konec hry!", 180, 250);
    ctx.font = "20px Arial";
    ctx.fillText("STISKNI MEZERNÍK A ZKUS TO ZNOVU", 80, 290);
}
 