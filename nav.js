(() => {
  const nav = document.getElementById("siteNav");
  const toggleBtn = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const linkItems = navLinks ? navLinks.querySelectorAll("a") : [];

  if (!nav || !toggleBtn || !navLinks) return;

  const closeMenu = () => {
    nav.classList.remove("nav-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    nav.classList.add("nav-open");
    toggleBtn.setAttribute("aria-expanded", "true");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.contains("nav-open");
    if (isOpen) closeMenu();
    else openMenu();
  });

  linkItems.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 768) closeMenu();
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) closeMenu();
  });
})();
