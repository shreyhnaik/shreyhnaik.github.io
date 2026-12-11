/**
 * Sets --progress on `el`: 0 at the top of the page, 1 once the page has
 * scrolled `distance` × the height of `el`. CSS uses it for scroll effects.
 */
export function trackScrollProgress(el, distance = 1) {
  let queued = false;

  function update() {
    queued = false;
    const progress = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * distance)));
    el.style.setProperty("--progress", progress.toFixed(4));
  }

  window.addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/** Adds .is-visible to each element when it scrolls into view, in turn. */
export function revealOnScroll(elements) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2, rootMargin: "0px 0px -6% 0px" });

  elements.forEach((el, i) => {
    el.style.setProperty("--i", i);
    observer.observe(el);
  });
}
