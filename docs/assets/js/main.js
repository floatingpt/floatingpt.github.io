document.addEventListener("partials:loaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Mark the current page's nav link
  const current = document.body.getAttribute("data-page");
  if (current) {
    document.querySelectorAll(".nav-link").forEach((a) => {
      if (a.getAttribute("data-page") === current) {
        a.setAttribute("aria-current", "page");
      }
    });
  }
});
