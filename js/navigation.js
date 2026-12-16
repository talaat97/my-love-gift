(() => {
  const toggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("primaryNavigation");

  if (!toggle || !navigation) return;

  function setMenuOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  const links = [...navigation.querySelectorAll('a[href^="#"]')];
  const sections = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      const current = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!current) return;
      links.forEach(link => {
        if (link.hash === "#" + current.target.id) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.4, 0.6] });

    sections.forEach(section => sectionObserver.observe(section));
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  document.addEventListener("click", event => {
    if (
      toggle.getAttribute("aria-expanded") === "true" &&
      !navigation.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) setMenuOpen(false);
  });
})();
