
const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreElement = document.getElementById("score");
const message = document.getElementById("message");

let score = 0;
let isPlaying = false;
let gameInterval;

function startGame() {
    if (isPlaying) return;

    // Сброс состояния
    isPlaying = true;
    score = 0;
    scoreElement.innerHTML = "Счет: 0";
    message.style.display = "none";
    cactus.classList.add("cactus-move");

    gameInterval = setInterval(() => {
        // Логика подсчета очков
        score++;
        scoreElement.innerHTML = `Счет: ${Math.floor(score / 10)}`;

        // Проверка столкновения
        let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));
        let cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue("left"));

        // Если кактус близко к динозавру и динозавр не в прыжке
        if (cactusLeft < 90 && cactusLeft > 50 && dinoTop >= 160) {
            gameOver();
        }
    }, 10);
}

function gameOver() {
    isPlaying = false;
    cactus.classList.remove("cactus-move");
    clearInterval(gameInterval);
    message.innerHTML = "ИГРА ОКОНЧЕНА! Нажмите Пробел для рестарта";
    message.style.display = "block";
}

function jump() {
    if (!isPlaying) {
        startGame();
    } else if (!dino.classList.contains("animate-jump")) {
        dino.classList.add("animate-jump");
        setTimeout(() => {
            dino.classList.remove("animate-jump");
        }, 500);
    }
}

// Управление
document.addEventListener("keydown", (event) => {
    if (event.code === "Space") {
        jump();
    }
});

document.addEventListener("click", () => {
    jump();
});