(() => {
  // Update copyright year safely
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 1. Highlight the active page link (skip in-page #hash anchors)
  const rawSegment = location.pathname.split("/").pop() || "index.html";
  const current = rawSegment.toLowerCase();

  document.querySelectorAll("header.site-nav nav a").forEach((link) => {
    const rawHref = (link.getAttribute("href") || "").trim().toLowerCase();

    // Ignore pure in-page jumps like #dispatches, #archive, #matrix
    if (!rawHref || rawHref.startsWith("#")) {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
      return;
    }

    const href = rawHref.split("#")[0];
    const isIndexMatch =
      (current === "" || current === "index.html") && href === "index.html";

    if (href === current || isIndexMatch) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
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
