const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const box = 20; // Snake segment size
const canvasSize = 500;

let snake = [{x: 10 * box, y: 10 * box}];
let food = randomFood();
let score = 0;
let dir;

let particles = []; // For eating effect

document.addEventListener("keydown", changeDirection);
document.getElementById('restartBtn').addEventListener('click', restartGame);

function randomFood(){
    return {
        x: Math.floor(Math.random() * (canvasSize/box)) * box,
        y: Math.floor(Math.random() * (canvasSize/box)) * box
    };
}

function changeDirection(e){
    const key = e.keyCode;
    if((key == 37 || key == 65) && dir != "RIGHT") dir = "LEFT";
    else if((key == 38 || key == 87) && dir != "DOWN") dir = "UP";
    else if((key == 39 || key == 68) && dir != "LEFT") dir = "RIGHT";
    else if((key == 40 || key == 83) && dir != "UP") dir = "DOWN";
}

function collision(head, array){
    for(let i=0;i<array.length;i++){
        if(head.x===array[i].x && head.y===array[i].y) return true;
    }
    return false;
}

function drawSnake(){
    snake.forEach((segment,i)=>{
        ctx.fillStyle = i===0 ? "#00ffae" : "#00d18c";
        ctx.shadowColor = "#00ffae";
        ctx.shadowBlur = 10;
        ctx.fillRect(segment.x, segment.y, box, box);
    });
}

function drawFood(){
    ctx.fillStyle = "#ff3b3b";
    ctx.shadowColor = "#ff3b3b";
    ctx.shadowBlur = 15;
    ctx.fillRect(food.x, food.y, box, box);
}

function addParticles(x,y){
    for(let i=0;i<15;i++){
        particles.push({
            x: x + box/2,
            y: y + box/2,
            dx: (Math.random()-0.5)*4,
            dy: (Math.random()-0.5)*4,
            alpha: 1
        });
    }
}

function drawParticles(){
    particles.forEach((p,i)=>{
        ctx.fillStyle = `rgba(255,59,59,${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x,p.y,3,0,Math.PI*2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        p.alpha -=0.05;
        if(p.alpha <=0) particles.splice(i,1);
    });
}

function drawScore(){
    document.getElementById('score').innerText = score;
}

function gameLoop(){
    ctx.clearRect(0,0,canvasSize,canvasSize);

    drawSnake();
    drawFood();
    drawParticles();
    drawScore();

    let headX = snake[0].x;
    let headY = snake[0].y;

    if(dir==="LEFT") headX -= box;
    if(dir==="UP") headY -= box;
    if(dir==="RIGHT") headX += box;
    if(dir==="DOWN") headY += box;

    // Eat food
    if(headX === food.x && headY === food.y){
        score++;
        addParticles(food.x, food.y);
        food = randomFood();
    } else {
        snake.pop();
    }

    let newHead = {x: headX, y: headY};

    // Collision
    if(headX < 0 || headY < 0 || headX >= canvasSize || headY >= canvasSize || collision(newHead,snake)){
        clearInterval(game);
        alert("Game Over! Score: " + score);
    }

    snake.unshift(newHead);
}

function restartGame(){
    snake = [{x:10*box,y:10*box}];
    dir = undefined;
    score = 0;
    food = randomFood();
    particles = [];
    clearInterval(game);
    game = setInterval(gameLoop,120);
}

let game = setInterval(gameLoop,120);
