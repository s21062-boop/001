(() => {
  const typeEl = document.getElementById("heroTypeText");
  if (!typeEl) return;

  const messages = [
    "Building with curiosity...",
    "Turning ideas into prototypes...",
    "Debugging for better life..."
  ];

  let msgIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let pauseUntil = 0;

  const tick = () => {
    const now = Date.now();
    if (now < pauseUntil) {
      requestAnimationFrame(tick);
      return;
    }

    const current = messages[msgIndex];
    if (!deleting) {
      charIndex += 1;
      typeEl.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        deleting = true;
        pauseUntil = now + 900;
      }
    } else {
      charIndex -= 1;
      typeEl.textContent = current.slice(0, Math.max(charIndex, 0));
      if (charIndex <= 0) {
        deleting = false;
        msgIndex = (msgIndex + 1) % messages.length;
        pauseUntil = now + 240;
      }
    }

    setTimeout(() => requestAnimationFrame(tick), deleting ? 32 : 50);
  };

  tick();
})();
