(() => {
  const items = document.querySelectorAll(".achievement-item");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        setTimeout(() => {
          el.style.transition = "transform 320ms ease, box-shadow 320ms ease";
          el.style.transform = "translateY(-2px)";
          setTimeout(() => {
            el.style.transform = "translateY(0)";
          }, 250);
        }, idx * 120);
        observer.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );

  items.forEach((el) => observer.observe(el));
})();
