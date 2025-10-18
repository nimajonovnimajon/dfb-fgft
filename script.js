const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Futbol maydoni o'lchamlari
const fieldWidth = canvas.width;
const fieldHeight = canvas.height;

// O'yinchilar va to'pning boshlang'ich pozitsiyasi
let player1 = {
  name: 'Messi',
  x: 50,
  y: 220,
  width: 50,
  height: 70,
  color: 'blue',
  speed: 5,
  skill: 'Dribbling'
};

let player2 = {
  name: 'Ronaldo',
  x: 700,
  y: 220,
  width: 50,
  height: 70,
  color: 'red',
  speed: 5,
  skill: 'Power Shot'
};

let ball = {
  x: 375,
  y: 250,
  radius: 15,
  speedX: 4,
  speedY: 4,
  color: 'white'
};

// Gollar sonini hisoblash
let score1 = 0;
let score2 = 0;

// Futbolchilar va to'p harakati
let keys = {};
let goalMessage = document.getElementById('goalMessage');
let scoreBoard = document.getElementById('scoreBoard');

document.addEventListener('keydown', (e) => {
  keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
  keys[e.key] = false;
});

// Futbolchilarni harakatlantirish funktsiyasi
function movePlayer(player, controls) {
  if (controls.up && player.y > 0) player.y -= player.speed;
  if (controls.down && player.y < fieldHeight - player.height) player.y += player.speed;
  if (controls.left && player.x > 0) player.x -= player.speed;
  if (controls.right && player.x < fieldWidth - player.width) player.x += player.speed;
}

// To'pni harakatlantirish funktsiyasi
function moveBall() {
  ball.x += ball.speedX;
  ball.y += ball.speedY;

  // To'pning chegara bilan to'qnashuvi (maydon chegaralari)
  if (ball.y <= 0 || ball.y >= fieldHeight) ball.speedY = -ball.speedY;

  // To'p darvozaga kirganini tekshirish
  if (ball.x <= 0) {
    score2++;
    displayGoal('Player 2');
    resetBall();
  }
  if (ball.x >= fieldWidth) {
    score1++;
    displayGoal('Player 1');
    resetBall();
  }
}

// To'p va o'yinchilarni tekshirish (to'qnashuv)
function checkCollision() {
  // O'yinchi 1 va to'p to'qnashuvi
  if (ball.x - ball.radius <= player1.x + player1.width &&
    ball.y >= player1.y && ball.y <= player1.y + player1.height) {
    ball.speedX = -ball.speedX;
  }
  
  // O'yinchi 2 va to'p to'qnashuvi
  if (ball.x + ball.radius >= player2.x &&
    ball.y >= player2.y && ball.y <= player2.y + player2.height) {
    ball.speedX = -ball.speedX;
  }
}

// Ekranda ko'rsatish funktsiyalari
function drawField() {
  ctx.clearRect(0, 0, fieldWidth, fieldHeight); // Ekranni tozalash

  // Futbol maydoni (pastki chegaralar va markaz chizig'i)
  ctx.fillStyle = '#2e8b57'; // Yashil maydon
  ctx.fillRect(0, 0, fieldWidth, fieldHeight);
  
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(fieldWidth / 2, 0);
  ctx.lineTo(fieldWidth / 2, fieldHeight);
  ctx.stroke();

  // Darvozalar
  ctx.fillStyle = 'white';
  ctx.fillRect(0, fieldHeight / 2 - 40, 10, 80); // O'ng darvoza
  ctx.fillRect(fieldWidth - 10, fieldHeight / 2 - 40, 10, 80); // Chap darvoza
}

// Futbolchilarni chizish funktsiyasi
function drawPlayers() {
  // O'yinchi 1
  ctx.fillStyle = player1.color;
  ctx.fillRect(player1.x, player1.y, player1.width, player1.height);

  // O'yinchi 2
  ctx.fillStyle = player2.color;
  ctx.fillRect(player2.x, player2.y, player2.width, player2.height);
}

// To'pni chizish funktsiyasi
function drawBall() {
  ctx.fillStyle = ball.color;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fill();
}

// Gollarni ko'rsatish
function displayGoal(player) {
  goalMessage.innerText = `${player} scored!`;
  goalMessage.style.display = 'block';
  setTimeout(() => {
    goalMessage.style.display = 'none';
  }, 1000);
}

// To'pni boshlang'ich pozitsiyaga qaytarish
function resetBall() {
  ball.x = fieldWidth / 2;
  ball.y = fieldHeight / 2;
  ball.speedX = Math.random() > 0.5 ? 4 : -4;
  ball.speedY = Math.random() > 0.5 ? 4 : -4;
}

// Scoreboardni yangilash
function updateScoreBoard() {
  scoreBoard.innerText = `Player 1: ${score1} | Player 2: ${score2}`;
}

// O'yinni yangilash
function updateGame() {
  // Futbolchilarni harakatlantirish
  movePlayer(player1, {up: keys['w'], down: keys['s'], left: keys['a'], right: keys['d']});
  movePlayer(player2, {up: keys['ArrowUp'], down: keys['ArrowDown'], left: keys['ArrowLeft'], right: keys['ArrowRight']});

  // To'pni harakatlantirish va to'qnashuvlarni tekshirish
  moveBall();
  checkCollision();
  drawField();
  drawPlayers();
  drawBall();
  updateScoreBoard();

  requestAnimationFrame(updateGame);
}

// O'yinni boshlash
updateGame();