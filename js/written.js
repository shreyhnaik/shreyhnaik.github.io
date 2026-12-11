import { s } from "./dom.js";

/*
 * Text that looks hand-written as it appears: the letter outlines are
 * traced by a pen moving left to right, then the ink fills in.
 * css/written.css plays it whenever an ancestor gets .is-active or
 * .is-visible.
 *
 * It is SVG text, and SVG can't size itself to its text, so every piece
 * is measured once fonts have loaded and again on resize.
 */

const pieces = new Set();
const listeners = new Set();
let queued = false;

/** Create a piece of written text. It takes its font and size from its parent. */
export function written(text, lang) {
  const svg = s("svg", { class: "written", "aria-hidden": "true" },
    s("text", { class: "written__text", lang }, text),
  );
  pieces.add(svg);
  refitWritten();
  return svg;
}

/** Run `callback` after every re-measure, e.g. to resize a container. */
export function onRefit(callback) {
  listeners.add(callback);
}

function measure(svg) {
  if (!svg.isConnected) {
    pieces.delete(svg); // removed from the page, e.g. a closed panel's old title
    return;
  }
  const text = svg.firstChild;
  text.setAttribute("x", 0);
  text.setAttribute("y", 0);
  const box = text.getBBox();
  if (!box.width) return; // not on screen yet
  const pad = box.height * 0.15;
  svg.setAttribute("width", (box.width + pad * 2).toFixed(1));
  svg.setAttribute("height", (box.height + pad * 2).toFixed(1));
  text.setAttribute("x", (pad - box.x).toFixed(1));
  text.setAttribute("y", (pad - box.y).toFixed(1));
}

/** Re-measure every piece on the next frame (call after showing hidden ones). */
export function refitWritten() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    pieces.forEach(measure);
    listeners.forEach((callback) => callback());
  });
}

document.fonts.ready.then(refitWritten);
document.fonts.addEventListener("loadingdone", refitWritten);
window.addEventListener("resize", refitWritten);
