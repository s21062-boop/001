(() => {
  const layer = document.createElement("div");
  layer.className = "snow-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const FLAKE_COUNT = 55;

  for (let i = 0; i < FLAKE_COUNT; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";

    const left = Math.random() * 100;
    const size = 4 + Math.random() * 7;
    const delay = Math.random() * 12;
    const fallDuration = 8 + Math.random() * 12;
    const swayDuration = 2 + Math.random() * 3;
    const opacity = 0.45 + Math.random() * 0.55;

    flake.style.left = `${left}vw`;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.opacity = String(opacity);
    flake.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
    flake.style.animationDelay = `-${delay}s, -${delay / 2}s`;

    layer.appendChild(flake);
  }
})();
