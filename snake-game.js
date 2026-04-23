(() => {
  const canvas = document.getElementById("snakeCanvas");
  const scoreEl = document.getElementById("snakeScore");
  const statusEl = document.getElementById("snakeStatus");
  const restartBtn = document.getElementById("snakeRestartBtn");
  const upBtn = document.getElementById("snakeUpBtn");
  const downBtn = document.getElementById("snakeDownBtn");
  const leftBtn = document.getElementById("snakeLeftBtn");
  const rightBtn = document.getElementById("snakeRightBtn");

  if (
    !canvas ||
    !scoreEl ||
    !statusEl ||
    !restartBtn ||
    !upBtn ||
    !downBtn ||
    !leftBtn ||
    !rightBtn
  ) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const GRID_SIZE = 20;
  const CELL = canvas.width / GRID_SIZE;

  const state = {
    running: true,
    score: 0,
    tickMs: 130,
    lastTick: 0
  };

  let snake = [];
  let direction = { x: 1, y: 0 };
  let nextDirection = { x: 1, y: 0 };
  let food = { x: 10, y: 10 };

  function randomCell() {
    return Math.floor(Math.random() * GRID_SIZE);
  }

  function spawnFood() {
    let fx = randomCell();
    let fy = randomCell();
    while (snake.some((part) => part.x === fx && part.y === fy)) {
      fx = randomCell();
      fy = randomCell();
    }
    food = { x: fx, y: fy };
  }

  function resetGame() {
    snake = [
      { x: 8, y: 10 },
      { x: 7, y: 10 },
      { x: 6, y: 10 }
    ];
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    state.running = true;
    state.score = 0;
    state.lastTick = 0;
    scoreEl.textContent = "0";
    statusEl.textContent = "遊戲開始，快吃光點！";
    spawnFood();
    draw();
  }

  function setDirection(x, y) {
    if (x === -direction.x && y === -direction.y) return;
    nextDirection = { x, y };
  }

  function endGame() {
    state.running = false;
    statusEl.textContent = `撞到了！分數 ${state.score}，按重新開始再玩一次。`;
  }

  function update() {
    if (!state.running) return;

    direction = { ...nextDirection };
    const head = snake[0];
    const newHead = { x: head.x + direction.x, y: head.y + direction.y };

    const hitWall =
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y < 0 ||
      newHead.y >= GRID_SIZE;

    const hitSelf = snake.some((part) => part.x === newHead.x && part.y === newHead.y);

    if (hitWall || hitSelf) {
      endGame();
      return;
    }

    snake.unshift(newHead);

    if (newHead.x === food.x && newHead.y === food.y) {
      state.score += 1;
      scoreEl.textContent = String(state.score);
      spawnFood();
      state.tickMs = Math.max(75, 130 - state.score * 2);
    } else {
      snake.pop();
    }
  }

  function drawGrid() {
    ctx.fillStyle = "#100f1f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID_SIZE; i++) {
      const p = i * CELL;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(canvas.width, p);
      ctx.stroke();
    }
  }

  function draw() {
    drawGrid();

    ctx.fillStyle = "#ff7bff";
    ctx.fillRect(food.x * CELL, food.y * CELL, CELL, CELL);

    snake.forEach((part, idx) => {
      ctx.fillStyle = idx === 0 ? "#d9b3ff" : "#8e5dff";
      ctx.fillRect(part.x * CELL, part.y * CELL, CELL, CELL);
      ctx.strokeStyle = "rgba(10, 5, 20, 0.6)";
      ctx.strokeRect(part.x * CELL, part.y * CELL, CELL, CELL);
    });

    if (!state.running) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#f5ebff";
      ctx.textAlign = "center";
      ctx.font = "bold 26px Inter, sans-serif";
      ctx.fillText("Snake Over", canvas.width / 2, canvas.height / 2 - 10);
      ctx.font = "16px Inter, sans-serif";
      ctx.fillStyle = "#d9b3ff";
      ctx.fillText(`Score: ${state.score}`, canvas.width / 2, canvas.height / 2 + 18);
    }
  }

  function loop(timestamp) {
    if (!state.lastTick) state.lastTick = timestamp;
    const elapsed = timestamp - state.lastTick;
    if (elapsed >= state.tickMs) {
      state.lastTick = timestamp;
      update();
      draw();
    }
    requestAnimationFrame(loop);
  }

  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "w" || k === "arrowup") setDirection(0, -1);
    if (k === "s" || k === "arrowdown") setDirection(0, 1);
    if (k === "a" || k === "arrowleft") setDirection(-1, 0);
    if (k === "d" || k === "arrowright") setDirection(1, 0);
  });

  upBtn.addEventListener("click", () => setDirection(0, -1));
  downBtn.addEventListener("click", () => setDirection(0, 1));
  leftBtn.addEventListener("click", () => setDirection(-1, 0));
  rightBtn.addEventListener("click", () => setDirection(1, 0));

  restartBtn.addEventListener("click", resetGame);

  resetGame();
  requestAnimationFrame(loop);
})();
