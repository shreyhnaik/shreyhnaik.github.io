import { h, restartClass } from "./dom.js";
import { startLoop } from "./loop.js";
import { written } from "./written.js";
import { handwriting } from "./handwriting.js";

const PHOTO_DIR = "assets/photos/";
const PHOTO_WIDTHS = [1000, 2000];
const HANDWRITING_DIR = "assets/handwriting/";
const ACTIVE = "is-active";

// Seconds before the pen starts on the small line and on the name
const PEN_DELAY = { small: 0.5, big: 1.3 };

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
 * One line of the name: my handwriting if given, else written text.
 * Returns { el, write }; write() plays the handwriting from the start.
 */
function nameLine(part, text, image, code) {
  const name = `intro__${part}`;
  if (image.endsWith(".svg")) {
    return handwriting(image, `${name} intro__hand hand-${code}`, PEN_DELAY[part]);
  }
  const el = image
    ? h("img", { class: `${name} intro__hand intro__hand--image`, src: HANDWRITING_DIR + image, alt: "" })
    : h("span", { class: `${name} script-${code}`, lang: code }, written(text, code));
  return { el, write() {} }; // css plays these
}

function nameGroup(slide) {
  const small = nameLine("small", slide.small, slide.smallImage, slide.code);
  const big = nameLine("big", slide.big, slide.bigImage, slide.code);
  return {
    el: h("div", { class: "intro__group" }, small.el, big.el),
    write() { small.write(); big.write(); },
  };
}

const placeLabel = (slide) => h("span", { class: "intro__place" }, written(slide.place));

/** The four-language intro: one photo, name and place at a time, looping. */
export function mountIntro(root, { slides, secondsPerSlide }) {
  const part = (name) => root.querySelector(`[data-intro-${name}]`);
  const names = slides.map(nameGroup);
  const layers = [
    slides.map(photo),
    names.map((name) => name.el),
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
    names[index].write();
  }

  show(0);
  startLoop(() => show((current + 1) % slides.length), secondsPerSlide);
}
