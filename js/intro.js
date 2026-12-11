import { h, restartClass } from "./dom.js";
import { startLoop } from "./loop.js";
import { written } from "./written.js";

const PHOTO_DIR = "assets/photos/";
const PHOTO_WIDTHS = [1000, 2000];
const HANDWRITING_DIR = "assets/handwriting/";
const ACTIVE = "is-active";

/** Background photo; phones get the smaller file. */
function photo(slide, index) {
  const file = (width) => `${PHOTO_DIR}${slide.photo}-${width}.webp`;
  return h("img", {
    class: "intro__photo",
    src: file(PHOTO_WIDTHS.at(-1)),
    srcset: PHOTO_WIDTHS.map((width) => `${file(width)} ${width}w`).join(", "),
    sizes: "100vw",
    alt: "",
    fetchpriority: index === 0 ? "high" : null,
    style: { objectPosition: slide.focus || "50% 50%" },
  });
}

/**
 * My handwriting as an SVG, placed inline so each pen stroke can be
 * revealed in turn (css: .intro__hand path). Width follows the size it
 * was written at, so every piece keeps its natural proportions.
 */
function inlineHandwriting(holder, file) {
  fetch(HANDWRITING_DIR + file)
    .then((response) => (response.ok ? response.text() : Promise.reject(response.status)))
    .then((text) => {
      const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
      svg.removeAttribute("width");
      svg.removeAttribute("height");
      svg.setAttribute("aria-hidden", "true");
      holder.style.setProperty("--w", svg.viewBox.baseVal.width);
      holder.append(svg);
    })
    .catch(() => holder.classList.add("is-missing"));
}

/** One line of the name: my handwriting if given, else written text. */
function nameLine(part, text, image, code) {
  if (!image) {
    return h("span", { class: `intro__${part} script-${code}`, lang: code }, written(text, code));
  }
  if (image.endsWith(".svg")) {
    const holder = h("span", { class: `intro__${part} intro__hand hand-${code}` });
    inlineHandwriting(holder, image);
    return holder;
  }
  return h("img", { class: `intro__${part} intro__hand intro__hand--image`, src: HANDWRITING_DIR + image, alt: "" });
}

function nameGroup(slide) {
  return h("div", { class: "intro__group" },
    nameLine("small", slide.small, slide.smallImage, slide.code),
    nameLine("big", slide.big, slide.bigImage, slide.code),
  );
}

const placeLabel = (slide) => h("span", { class: "intro__place" }, written(slide.place));

/** The four-language intro: one photo, name and place at a time, looping. */
export function mountIntro(root, { slides, secondsPerSlide }) {
  const part = (name) => root.querySelector(`[data-intro-${name}]`);
  const layers = [
    slides.map(photo),
    slides.map(nameGroup),
    slides.map(placeLabel),
  ];

  part("photos").append(...layers[0]);
  part("words").append(...layers[1]);
  part("places").append(...layers[2]);
  root.style.setProperty("--slide-duration", `${secondsPerSlide}s`);

  let current = 0;

  function show(index) {
    current = index;
    for (const layer of layers) restartClass(layer, ACTIVE, index);
  }

  show(0);
  startLoop(() => show((current + 1) % slides.length), secondsPerSlide);
}
