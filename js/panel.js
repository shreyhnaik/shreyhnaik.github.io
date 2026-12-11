import { h, restartClass } from "./dom.js";
import { written, refitWritten } from "./written.js";
import { cross } from "./icons.js";

/**
 * The one dialog that opens over the page when a tile is clicked.
 * Returns open({ id, title, body }).
 * Closes with the × button, the Escape key or a click outside it.
 */
export function createPanel(dialog) {
  const part = (name) => dialog.querySelector(`[data-panel-${name}]`);
  const root = document.documentElement;

  part("close").append(cross());

  let closingTimer;

  function finishClosing() {
    clearTimeout(closingTimer);
    dialog.removeEventListener("animationend", onAnimationEnd);
    dialog.classList.remove("is-closing", "is-active");
    if (dialog.open) dialog.close();
    root.classList.remove("has-panel");
  }

  // Wait for the panel's own closing animation, not one of its children's.
  function onAnimationEnd(event) {
    if (event.target === dialog && !event.pseudoElement) finishClosing();
  }

  function close() {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    dialog.classList.add("is-closing");
    if (getComputedStyle(dialog).animationName === "none") return finishClosing();
    dialog.addEventListener("animationend", onAnimationEnd);
    closingTimer = setTimeout(finishClosing, 500); // in case the animation never runs
  }

  part("close").addEventListener("click", close);
  dialog.addEventListener("cancel", (event) => { event.preventDefault(); close(); });
  dialog.addEventListener("click", (event) => { if (event.target === dialog) close(); });

  return {
    open({ id, title, body }) {
      if (dialog.open) finishClosing();
      dialog.dataset.block = id;
      part("title").replaceChildren(h("span", { class: "sr-only" }, title), written(title));
      part("body").replaceChildren(body);
      part("body").scrollTop = 0;

      dialog.showModal();
      root.classList.add("has-panel");
      refitWritten();
      restartClass([dialog], "is-active", 0); // starts the writing
    },
  };
}
