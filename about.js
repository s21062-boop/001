(() => {
  const aboutSection = document.getElementById("about");
  if (!aboutSection) return;

  window.addEventListener("scroll", () => {
    const rect = aboutSection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView) return;

    const progress = Math.min(
      Math.max((window.innerHeight - rect.top) / window.innerHeight, 0),
      1
    );
    aboutSection.style.transform = `translateY(${(1 - progress) * 4}px)`;
  });
})();
