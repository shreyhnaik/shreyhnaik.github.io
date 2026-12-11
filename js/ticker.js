import { h, s } from "./dom.js";
import { startLoop } from "./loop.js";
import { written, onRefit } from "./written.js";

const ACTIVE = "is-active";

function heart() {
  return s("svg", { class: "ticker__heart", viewBox: "0 0 24 24", "aria-hidden": "true" },
    s("path", {
      pathLength: 1,
      d: "M12 20 C 5 15, 2 11, 4.5 7.5 C 6.5 4.8, 10 5.5, 12 8.5 C 14 5.5, 17.5 4.8, 19.5 7.5 C 22 11, 19 15, 12 20 Z",
    }),
  );
}

/** A word is "text" or { text, heart: true }. */
function wordElement(entry) {
  const { text, heart: withHeart } = typeof entry === "string" ? { text: entry } : entry;
  return h("span", { class: "ticker__word" },
    h("span", { class: "sr-only" }, text),
    written(text),
    withHeart ? heart() : null,
  );
}

/**
 * A fixed label followed by a word that keeps changing; each new word is
 * written in while the old one fades.
 */
export function mountTicker(root, { label, words, secondsPerWord, startAfter = 0 }) {
  const items = words.map(wordElement);
  const slot = h("span", { class: "ticker__slot" }, ...items);
  root.append(h("span", { class: "ticker__label" }, label), slot);

  let current = 0;
  const fitWidth = () => { slot.style.width = `${items[current].offsetWidth}px`; };

  function show(index) {
    items[current].classList.remove(ACTIVE);
    items[index].classList.add(ACTIVE);
    current = index;
    fitWidth();
  }

  items[0].classList.add(ACTIVE);
  onRefit(fitWidth);
  startLoop(() => show((current + 1) % items.length), secondsPerWord, startAfter);
}
