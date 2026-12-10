// Homepage navigation: marks the section being read, keeps anchor targets clear of the sticky
// header, and turns the links into an expandable menu on narrow screens. Without JavaScript
// the links stay visible and the page works as before.
(() => {
  const bar = document.querySelector(".site-bar");
  const nav = document.getElementById("site-nav");
  const button = document.querySelector(".menu-toggle");
  if (!bar || !nav || !button) return;
  const root = document.documentElement;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  // In page order: the links list Tools after Projects, but on the page it comes before Education.
  const sections = links
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean)
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  // Same width as the max-width media query in style.css that switches to the menu.
  const narrow = matchMedia("(max-width: 1100px)");

  // Anchor links scroll to just below the header (style.css uses --header-h for scroll-padding).
  const setHeight = () => root.style.setProperty("--header-h", `${Math.round(bar.offsetHeight)}px`);
  setHeight();
  if ("ResizeObserver" in window) new ResizeObserver(setHeight).observe(bar);

  // Active section: the last section whose top has passed a line a quarter of the way down the
  // visible area below the header; at the very bottom of the page, the last section.
  let pending = false;
  const update = () => {
    pending = false;
    const line = bar.getBoundingClientRect().bottom + (innerHeight - bar.offsetHeight) * 0.25;
    let current = null;
    for (const section of sections) if (section.getBoundingClientRect().top <= line) current = section;
    if (innerHeight + scrollY >= root.scrollHeight - 2 && scrollY > 0) current = sections[sections.length - 1];
    for (const link of links) {
      if (current && link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };
  const schedule = () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  update();

  // Expandable menu on narrow screens.
  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    bar.classList.toggle("menu-open", open);
  };
  const setMode = () => {
    button.hidden = !narrow.matches;
    bar.classList.toggle("has-menu", narrow.matches);
    setOpen(false);
  };
  setMode();
  narrow.addEventListener("change", setMode);
  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (button.getAttribute("aria-expanded") === "true" && !bar.contains(event.target)) setOpen(false);
  });
  // Moving focus out of the open menu (for example with Tab past the last link) closes it.
  bar.addEventListener("focusout", (event) => {
    if (button.getAttribute("aria-expanded") === "true" && event.relatedTarget && !bar.contains(event.relatedTarget))
      setOpen(false);
  });
})();
