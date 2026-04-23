(() => {
  const projectCards = document.querySelectorAll(".project-card");
  if (!projectCards.length) return;

  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.boxShadow = "0 0 22px rgba(93, 242, 255, 0.4)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.boxShadow = "";
    });

    card.addEventListener(
      "touchstart",
      () => {
        card.style.transform = "scale(0.99)";
      },
      { passive: true }
    );

    card.addEventListener(
      "touchend",
      () => {
        card.style.transform = "";
      },
      { passive: true }
    );
  });
})();
