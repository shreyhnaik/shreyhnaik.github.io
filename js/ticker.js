import { h } from "./dom.js";
import { startLoop } from "./loop.js";
import { onRefit } from "./written.js";

const ACTIVE = "is-active";
const LEAVING = "is-leaving";

/** A word split into letters, so each can roll on its own (--n is its turn). */
function wordElement(text) {
  const letters = [...text].map((letter, n) => {
    const el = h("span", { class: "ticker__letter" }, letter);
    el.style.setProperty("--n", n);
    return el;
  });
  return h("span", { class: "ticker__word" },
    h("span", { class: "sr-only" }, text),
    h("span", { class: "ticker__letters", "aria-hidden": "true" }, ...letters),
  );
}

/**
 * A fixed label followed by a word that keeps changing: the old letters roll
 * up and away while the new ones roll in from below (css/ticker.css).
 */
export function mountTicker(root, { label, words, secondsPerWord, startAfter = 0 }) {
  const items = words.map(wordElement);
  const slot = h("span", { class: "ticker__slot" }, ...items);
  root.append(h("span", { class: "ticker__label" }, label), slot);

  let current = 0;
  const fitWidth = () => { slot.style.width = `${items[current].offsetWidth}px`; };

  function show(index) {
    items.forEach((item) => item.classList.remove(LEAVING));
    items[current].classList.replace(ACTIVE, LEAVING);
    items[index].classList.add(ACTIVE);
    current = index;
    fitWidth();
  }

  items[0].classList.add(ACTIVE);
  onRefit(fitWidth);
  startLoop(() => show((current + 1) % items.length), secondsPerWord, startAfter);
}
