(() => {
  const canvas = document.getElementById("gameCanvas");
  const scoreEl = document.getElementById("gameScore");
  const statusEl = document.getElementById("gameStatus");
  const restartBtn = document.getElementById("restartGameBtn");
  const moveLeftBtn = document.getElementById("moveLeftBtn");
  const moveRightBtn = document.getElementById("moveRightBtn");

  if (!canvas || !scoreEl || !statusEl || !restartBtn || !moveLeftBtn || !moveRightBtn) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const GAME = {
    width: canvas.width,
    height: canvas.height,
    running: true,
    score: 0,
    lastTime: 0,
    spawnTimer: 0,
    spawnInterval: 750,
    bugSpeedBase: 120,
    bugSpeedStep: 0.06
  };

  const player = {
    w: 34,
    h: 34,
    x: canvas.width / 2 - 17,
    y: canvas.height - 54,
    speed: 260,
    color: "#5df2ff"
  };

  const bugs = [];
  const keys = { left: false, right: false };

  function resetGame() {
    GAME.running = true;
    GAME.score = 0;
    GAME.lastTime = 0;
    GAME.spawnTimer = 0;
    GAME.spawnInterval = 750;
    player.x = canvas.width / 2 - player.w / 2;
    bugs.length = 0;
    scoreEl.textContent = "0";
    statusEl.textContent = "遊戲進行中，快避開 Bug！";
  }

  function endGame() {
    GAME.running = false;
    statusEl.textContent = `遊戲結束！你的分數是 ${Math.floor(GAME.score)}，按「重新開始」再挑戰！`;
  }

  function spawnBug() {
    const size = Math.random() * 14 + 18;
    const x = Math.random() * (GAME.width - size);
    const speed = GAME.bugSpeedBase + GAME.score * GAME.bugSpeedStep + Math.random() * 35;
    bugs.push({ x, y: -size - 8, w: size, h: size, speed });
  }

  function update(dt) {
    if (!GAME.running) return;

    if (keys.left) player.x -= player.speed * dt;
    if (keys.right) player.x += player.speed * dt;
    player.x = Math.max(0, Math.min(GAME.width - player.w, player.x));

    GAME.spawnTimer += dt * 1000;
    const dynamicInterval = Math.max(290, GAME.spawnInterval - GAME.score * 1.7);
    if (GAME.spawnTimer >= dynamicInterval) {
      spawnBug();
      GAME.spawnTimer = 0;
    }

    for (let i = bugs.length - 1; i >= 0; i--) {
      const bug = bugs[i];
      bug.y += bug.speed * dt;

      if (bug.y > GAME.height + bug.h) {
        bugs.splice(i, 1);
        GAME.score += 1;
        scoreEl.textContent = String(Math.floor(GAME.score));
        continue;
      }

      const hit =
        player.x < bug.x + bug.w &&
        player.x + player.w > bug.x &&
        player.y < bug.y + bug.h &&
        player.y + player.h > bug.y;

      if (hit) {
        endGame();
        return;
      }
    }
  }

  function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.w, player.h);
    ctx.strokeStyle = "#00a7c4";
    ctx.lineWidth = 2;
    ctx.strokeRect(player.x, player.y, player.w, player.h);
    ctx.fillStyle = "#04101b";
    ctx.fillRect(player.x + 8, player.y + 10, 4, 4);
    ctx.fillRect(player.x + 22, player.y + 10, 4, 4);
  }

  function drawBugs() {
    bugs.forEach((bug) => {
      ctx.fillStyle = "#ff4d5a";
      ctx.fillRect(bug.x, bug.y, bug.w, bug.h);
      ctx.strokeStyle = "#ff9aa2";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bug.x, bug.y, bug.w, bug.h);
      ctx.fillStyle = "#ff9aa2";
      ctx.fillRect(bug.x + 2, bug.y - 3, 4, 3);
      ctx.fillRect(bug.x + bug.w - 6, bug.y - 3, 4, 3);
    });
  }

  function drawBackground() {
    ctx.clearRect(0, 0, GAME.width, GAME.height);
    ctx.fillStyle = "#071a2b";
    ctx.fillRect(0, 0, GAME.width, GAME.height);
    ctx.strokeStyle = "rgba(93, 242, 255, 0.09)";
    ctx.lineWidth = 1;
    for (let y = 0; y < GAME.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(GAME.width, y);
      ctx.stroke();
    }
    for (let x = 0; x < GAME.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, GAME.height);
      ctx.stroke();
    }
  }

  function render() {
    drawBackground();
    drawPlayer();
    drawBugs();

    if (!GAME.running) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
      ctx.fillRect(0, 0, GAME.width, GAME.height);
      ctx.fillStyle = "#eaf6ff";
      ctx.font = "bold 26px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Game Over", GAME.width / 2, GAME.height / 2 - 8);
      ctx.font = "16px Inter, sans-serif";
      ctx.fillStyle = "#5df2ff";
      ctx.fillText(`Score: ${Math.floor(GAME.score)}`, GAME.width / 2, GAME.height / 2 + 20);
    }
  }

  function gameLoop(timestamp) {
    if (!GAME.lastTime) GAME.lastTime = timestamp;
    const dt = Math.min((timestamp - GAME.lastTime) / 1000, 0.032);
    GAME.lastTime = timestamp;
    update(dt);
    render();
    requestAnimationFrame(gameLoop);
  }

  function setMoveLeft(pressed) {
    keys.left = pressed;
    if (pressed) keys.right = false;
  }

  function setMoveRight(pressed) {
    keys.right = pressed;
    if (pressed) keys.left = false;
  }

  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "a" || k === "arrowleft") setMoveLeft(true);
    if (k === "d" || k === "arrowright") setMoveRight(true);
  });

  window.addEventListener("keyup", (e) => {
    const k = e.key.toLowerCase();
    if (k === "a" || k === "arrowleft") setMoveLeft(false);
    if (k === "d" || k === "arrowright") setMoveRight(false);
  });

  const bindPressHold = (el, onStart, onEnd) => {
    el.addEventListener(
      "touchstart",
      (e) => {
        e.preventDefault();
        onStart();
      },
      { passive: false }
    );
    el.addEventListener(
      "touchend",
      (e) => {
        e.preventDefault();
        onEnd();
      },
      { passive: false }
    );
    el.addEventListener("touchcancel", onEnd);
    el.addEventListener("mousedown", onStart);
    el.addEventListener("mouseup", onEnd);
    el.addEventListener("mouseleave", onEnd);
  };

  bindPressHold(moveLeftBtn, () => setMoveLeft(true), () => setMoveLeft(false));
  bindPressHold(moveRightBtn, () => setMoveRight(true), () => setMoveRight(false));

  restartBtn.addEventListener("click", () => {
    resetGame();
  });

  resetGame();
  requestAnimationFrame(gameLoop);
})();
