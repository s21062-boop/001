(() => {
  const canvas = document.getElementById("carGameCanvas");
  const scoreEl = document.getElementById("carGameScore");
  const statusEl = document.getElementById("carGameStatus");
  const restartBtn = document.getElementById("carRestartBtn");
  const leftBtn = document.getElementById("carLeftBtn");
  const rightBtn = document.getElementById("carRightBtn");

  if (!canvas || !scoreEl || !statusEl || !restartBtn || !leftBtn || !rightBtn) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const ROAD = { laneCount: 3, laneWidth: canvas.width / 3 };
  const state = {
    running: true,
    distance: 0,
    lastTime: 0,
    spawnTimer: 0,
    spawnInterval: 900,
    obstacleSpeed: 170
  };

  const car = {
    lane: 1,
    w: 42,
    h: 64,
    y: canvas.height - 92
  };

  const obstacles = [];

  function resetGame() {
    state.running = true;
    state.distance = 0;
    state.lastTime = 0;
    state.spawnTimer = 0;
    state.spawnInterval = 900;
    state.obstacleSpeed = 170;
    car.lane = 1;
    obstacles.length = 0;
    scoreEl.textContent = "0";
    statusEl.textContent = "上路中，避開障礙！";
  }

  function laneX(lane, width) {
    return lane * ROAD.laneWidth + (ROAD.laneWidth - width) / 2;
  }

  function spawnObstacle() {
    const lane = Math.floor(Math.random() * ROAD.laneCount);
    obstacles.push({
      lane,
      w: 40,
      h: 58,
      y: -70
    });
  }

  function endGame() {
    state.running = false;
    statusEl.textContent = `撞到障礙！里程 ${Math.floor(state.distance)}，按重新開始再挑戰。`;
  }

  function update(dt) {
    if (!state.running) return;

    state.distance += dt * 10;
    scoreEl.textContent = String(Math.floor(state.distance));

    state.spawnTimer += dt * 1000;
    const dynamicInterval = Math.max(320, state.spawnInterval - state.distance * 2);
    if (state.spawnTimer >= dynamicInterval) {
      spawnObstacle();
      state.spawnTimer = 0;
    }
    state.obstacleSpeed = 170 + state.distance * 0.9;

    const carX = laneX(car.lane, car.w);
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.y += state.obstacleSpeed * dt;

      if (obs.y > canvas.height + obs.h) {
        obstacles.splice(i, 1);
        continue;
      }

      const obsX = laneX(obs.lane, obs.w);
      const hit =
        carX < obsX + obs.w &&
        carX + car.w > obsX &&
        car.y < obs.y + obs.h &&
        car.y + car.h > obs.y;

      if (hit) {
        endGame();
        return;
      }
    }
  }

  function drawRoad() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#101c2b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 2;
    for (let i = 1; i < ROAD.laneCount; i++) {
      const x = i * ROAD.laneWidth;
      ctx.beginPath();
      ctx.setLineDash([14, 12]);
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  function drawCar() {
    const x = laneX(car.lane, car.w);
    ctx.fillStyle = "#5df2ff";
    ctx.fillRect(x, car.y, car.w, car.h);
    ctx.fillStyle = "#0a1c2b";
    ctx.fillRect(x + 8, car.y + 8, 26, 14);
    ctx.fillStyle = "#9fe7ff";
    ctx.fillRect(x + 5, car.y + 45, 8, 12);
    ctx.fillRect(x + 29, car.y + 45, 8, 12);
  }

  function drawObstacles() {
    obstacles.forEach((obs) => {
      const x = laneX(obs.lane, obs.w);
      ctx.fillStyle = "#ff4d5a";
      ctx.fillRect(x, obs.y, obs.w, obs.h);
      ctx.fillStyle = "#ffd0d4";
      ctx.fillRect(x + 6, obs.y + 8, 10, 8);
      ctx.fillRect(x + 24, obs.y + 8, 10, 8);
    });
  }

  function render() {
    drawRoad();
    drawObstacles();
    drawCar();

    if (!state.running) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#eaf6ff";
      ctx.font = "bold 24px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Crash!", canvas.width / 2, canvas.height / 2 - 8);
      ctx.font = "16px Inter, sans-serif";
      ctx.fillStyle = "#5df2ff";
      ctx.fillText(`Distance: ${Math.floor(state.distance)}`, canvas.width / 2, canvas.height / 2 + 20);
    }
  }

  function loop(timestamp) {
    if (!state.lastTime) state.lastTime = timestamp;
    const dt = Math.min((timestamp - state.lastTime) / 1000, 0.032);
    state.lastTime = timestamp;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  function moveLeft() {
    car.lane = Math.max(0, car.lane - 1);
  }
  function moveRight() {
    car.lane = Math.min(ROAD.laneCount - 1, car.lane + 1);
  }

  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "a" || k === "arrowleft") moveLeft();
    if (k === "d" || k === "arrowright") moveRight();
  });

  leftBtn.addEventListener("click", moveLeft);
  rightBtn.addEventListener("click", moveRight);

  leftBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveLeft();
  }, { passive: false });

  rightBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveRight();
  }, { passive: false });

  restartBtn.addEventListener("click", resetGame);

  resetGame();
  requestAnimationFrame(loop);
})();
