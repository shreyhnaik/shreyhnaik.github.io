import { h } from "./dom.js";
import { written } from "./written.js";
import { spotify, arrow } from "./icons.js";

function card(kind, title, ...children) {
  return h("section", { class: `card card--${kind}` },
    h("h3", { class: "card__title" }, h("span", { class: "sr-only" }, title), written(title)),
    ...children,
  );
}

function movies({ title, list }) {
  return card("movies", title,
    h("ul", { class: "movies" },
      ...list.map(({ name, category }) =>
        h("li", { class: "movie" },
          h("span", { class: "movie__name" }, name),
          h("span", { class: "movie__tag", "data-category": category }, category),
        ),
      ),
    ),
  );
}

function songs({ title, text, button }, spotifyUrl) {
  return card("songs", title,
    h("p", { class: "card__text" }, text),
    h("a", { class: "spotify-button", href: spotifyUrl, target: "_blank", rel: "noopener" },
      h("span", { class: "spotify-button__logo" }, spotify()),
      button,
      arrow(),
    ),
  );
}

/** Ennui Antidote: the Screen and Sound cards side by side. */
export function ennui(block, links) {
  return h("div", { class: "ennui" },
    movies(block.movies),
    songs(block.songs, links.spotify),
  );
}
