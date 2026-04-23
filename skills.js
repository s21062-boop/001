(() => {
  const skillsList = document.getElementById("skillsList");
  if (!skillsList) return;

  const cards = skillsList.querySelectorAll(".card");
  cards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(12px)";

    setTimeout(() => {
      card.style.transition = "opacity 400ms ease, transform 400ms ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 120 + i * 90);
  });
})();
