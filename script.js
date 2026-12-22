(() => {
  // 1. Highlight the active page link in the primary navigation
  const rawSegment = location.pathname.split("/").pop() || "index.html";
  const current = rawSegment.toLowerCase();

  document.querySelectorAll("header.site-nav nav a").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
    const isIndexMatch =
      (current === "" || current === "index.html") &&
      (href === "" || href === "index.html");

    if (href === current || isIndexMatch) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // 2. Optional mobile menu support (no-ops cleanly until a toggle is added)
  const nav = document.querySelector("header.site-nav nav");
  const toggle = document.querySelector("[data-nav-toggle]");

  if (nav && toggle) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      setOpen(!nav.classList.contains("is-open"));
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }
})();
