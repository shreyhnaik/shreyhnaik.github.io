import { h, s } from "./dom.js";

/*
 * My handwriting, written stroke by stroke.
 *
 * Each pen stroke in the SVG file sits behind its own small window. The
 * windows open left to right, one after another, using the start (--d) and
 * length (--t) stored with every stroke.
 *
 * The windows are moved here instead of with CSS animations, because phones
 * don't all animate SVG strokes in CSS and then show the name at once.
 */

const DIR = "assets/handwriting/";
const INK = 2; // room around a stroke for its thickness, in file units
let windows = 0; // gives every window its own id

const seconds = (path, name) => parseFloat(path.style.getPropertyValue(name)) || 0;

/** Put one stroke behind a window; returns a function that opens it 0 → 1. */
function strokeWindow(svg, path) {
  const box = path.getBBox();
  const id = `pen-${windows++}`;
  const rect = s("rect", {
    x: box.x - INK,
    y: box.y - INK,
    width: 0,
    height: box.height + INK * 2,
  });
  svg.prepend(s("clipPath", { id }, rect));
  path.setAttribute("clip-path", `url(#${id})`);

  const start = seconds(path, "--d");
  const length = seconds(path, "--t");
  return (time) => {
    const share = Math.min(1, Math.max(0, (time - start) / length));
    rect.setAttribute("width", (share * (box.width + INK * 2)).toFixed(2));
    return share === 1;
  };
}

/**
 * Loads a handwriting file into a new element. Returns { el, write }:
 * write() clears it and writes it again, `delay` seconds later.
 */
export function handwriting(file, className, delay) {
  const el = h("span", { class: className });
  let strokes = null; // null until the file has loaded
  let asked = false;
  let frame;

  function write() {
    asked = true;
    if (!strokes) return;
    cancelAnimationFrame(frame);
    const begin = performance.now() + delay * 1000;
    const draw = (now) => {
      const time = (now - begin) / 1000;
      const done = strokes.map((open) => open(time)).every(Boolean);
      if (!done) frame = requestAnimationFrame(draw);
    };
    draw(performance.now());
  }

  fetch(DIR + file)
    .then((response) => (response.ok ? response.text() : Promise.reject(response.status)))
    .then((text) => {
      const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
      svg.removeAttribute("width");
      svg.removeAttribute("height");
      svg.setAttribute("aria-hidden", "true");
      el.style.setProperty("--w", svg.viewBox.baseVal.width);
      el.append(svg);
      strokes = [...svg.querySelectorAll("path")].map((path) => strokeWindow(svg, path));
      if (asked) write();
    })
    .catch(() => el.classList.add("is-missing"));

  return { el, write };
}
