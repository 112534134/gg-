const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// 遊戲數據
let arrows = [];
let enemies = [];
let score = 0;
let hp = 100;
let gameRunning = true;

// 弓兵位置
let archer = { x: 50, y: canvas.height / 2 };

// 事件：滑鼠移動弓兵
canvas.addEventListener("mousemove", e => {
    archer.y = e.offsetY;
});

// 事件：滑鼠點擊射箭
canvas.addEventListener("mousedown", () => {
    if (!gameRunning) return;
    arrows.push({ x: archer.x + 20, y: archer.y, speed: 10 });
});

// 產生敵人
setInterval(() => {
    if (!gameRunning) return;
    enemies.push({
        x: canvas.width,
        y: Math.random() * canvas.height,
        speed: 2 + Math.random() * 2,
        hp: 20
    });
}, 1000);

function update() {
    if (!gameRunning) return;

    // 清除畫面
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawArcher();
    updateArrows();
    updateEnemies();
    checkGameOver();

    requestAnimationFrame(update);
}

function drawArcher() {
    ctx.fillStyle = "brown";
    ctx.fillRect(archer.x - 10, archer.y - 20, 20, 40); // 弓兵本體

    ctx.strokeStyle = "black";
    ctx.beginPath(); // 弓
    ctx.arc(archer.x + 10, archer.y, 20, Math.PI / 2, -Math.PI / 2);
    ctx.stroke();
}

function updateArrows() {
    ctx.fillStyle = "black";
    arrows.forEach((arrow, index) => {
        arrow.x += arrow.speed;
        ctx.fillRect(arrow.x, arrow.y - 2, 20, 4);

        // 移除離開畫面
        if (arrow.x > canvas.width) arrows.splice(index, 1);
    });
}

function updateEnemies() {
    ctx.fillStyle = "red";
    enemies.forEach((enemy, index) => {
        enemy.x -= enemy.speed;

        // 畫敵人
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, 15, 0, Math.PI * 2);
        ctx.fill();

        // 敵人到基地
        if (enemy.x < 0) {
            hp -= 10;
            document.getElementById("hp").textContent = hp;
            enemies.splice(index, 1);
            return;
        }

        // 箭擊中敵人
        arrows.forEach((arrow, arrowIndex) => {
            if (Math.abs(arrow.x - enemy.x) < 20 && Math.abs(arrow.y - enemy.y) < 20) {
                enemy.hp -= 20;
                arrows.splice(arrowIndex, 1);

                if (enemy.hp <= 0) {
                    enemies.splice(index, 1);
                    score += 10;
                    document.getElementById("score").textContent = score;
                }
            }
        });
    });
}

function checkGameOver() {
    if (hp <= 0) {
        gameRunning = false;

        document.getElementById("finalScore").textContent = `你的分數：${score}`;
        document.getElementById("gameOver").classList.remove("hidden");
    }
}

function restartGame() {
    arrows = [];
    enemies = [];
    score = 0;
    hp = 100;
    gameRunning = true;

    document.getElementById("score").textContent = 0;
    document.getElementById("hp").textContent = 100;
    document.getElementById("gameOver").classList.add("hidden");

    update();
}

// 開始遊戲
update();
