import { h } from "./dom.js";
import { written } from "./written.js";
import { drawings } from "./icons.js";

const DRAWING = { academic: "cap", engineering: "wheel", ennui: "popcorn", contact: "plane" };

/** Light that follows the pointer across a tile. */
function followPointer(el) {
  el.addEventListener("pointermove", (event) => {
    const box = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - box.left}px`);
    el.style.setProperty("--my", `${event.clientY - box.top}px`);
  });
}

/**
 * A block below the intro: a drawing and a written title.
 * With `onOpen`, the whole tile is a button that opens its panel.
 * With `content`, that content sits on the tile in place of the title,
 * which only screen readers still get.
 */
export function tile({ id, title, onOpen, content }) {
  const draw = drawings[DRAWING[id]] || drawings.book;

  const heading = content
    ? h("h2", { class: "sr-only" }, title)
    : h("h2", { class: "tile__title" }, h("span", { class: "sr-only" }, title), written(title));

  const el = h("article", { class: `tile reveal${onOpen ? " tile--opens" : ""}`, "data-block": id },
    h("span", { class: "tile__drawing" }, draw()),
    heading,
    content || null,
    onOpen
      ? h("button", {
          type: "button",
          class: "tile__cover",
          "aria-haspopup": "dialog",
          "aria-label": `Open ${title}`,
          onClick: () => onOpen(),
        })
      : null,
  );

  followPointer(el);
  return el;
}
