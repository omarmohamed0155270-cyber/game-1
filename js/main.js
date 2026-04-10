const dino = document.getElementById('dino');
const gameArea = document.getElementById('gameArea');
const ground = document.getElementById('ground');
const scoreSpan = document.getElementById('score');

let dinoBottom = 20;
let isJumping = false;
let obstacle = null;
let obstacleSpeed = 5;
let score = 0;
let gameInterval;
let groundX = 0;

// حركة الأرض بسلاسة
function moveGround() {
    groundX -= obstacleSpeed;
    if(groundX <= -800) groundX = 0;
    ground.style.left = groundX + 'px';
    requestAnimationFrame(moveGround);
}
moveGround();

// القفز
function jump() {
    if(isJumping) return;
    isJumping = true;
    let upInterval = setInterval(() => {
        if(dinoBottom >= 120) {
            clearInterval(upInterval);
            let downInterval = setInterval(() => {
                if(dinoBottom <= 20) {
                    clearInterval(downInterval);
                    isJumping = false;
                }
                dinoBottom -= 6; // نزول أسرع شوي
                dino.style.bottom = dinoBottom + 'px';
            }, 20);
        }
        dinoBottom += 6; // صعود أسرع شوي
        dino.style.bottom = dinoBottom + 'px';
    }, 20);
}

document.addEventListener('keydown', e => {
    if(e.key === " " || e.key === "ArrowUp") jump();
});

document.addEventListener("touchstart", () => {
    jump();
});
// إنشاء العقبة
function createObstacle() {
    obstacle = document.createElement('div');
    obstacle.classList.add('obstacle');
    gameArea.appendChild(obstacle);
    let obstacleLeft = 800;
    obstacle.style.left = obstacleLeft + 'px';

    let moveInterval = setInterval(() => {
        obstacleLeft -= obstacleSpeed;
        obstacle.style.left = obstacleLeft + 'px';

        // الاصطدام
        if(obstacleLeft < 90 && obstacleLeft > 50 && dinoBottom < 60) {
            clearInterval(moveInterval);
            clearInterval(gameInterval);
            alert("💀 الوكيل ماات " + score);
        }

        // اجتياز العقبة
        if(obstacleLeft < -20) {
            clearInterval(moveInterval);
            gameArea.removeChild(obstacle);
            obstacle = null;
            score++;
            scoreSpan.textContent = score;

            // زيادة السرعة كل 5 نقاط
            if(score % 5 === 0) obstacleSpeed += 1;
        }
    }, 20);
}

// حلقة اللعبة
function gameLoop() {
    if(!obstacle) {
        createObstacle();
    }
}

// بدء اللعبة
function startGame() {
    if(obstacle) gameArea.removeChild(obstacle);
    obstacle = null;
    dinoBottom = 20;
    dino.style.bottom = '20px';
    score = 0;
    obstacleSpeed = 5;
    scoreSpan.textContent = score;
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, 100);
}
startGame();