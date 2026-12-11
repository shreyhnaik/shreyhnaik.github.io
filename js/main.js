// Entry point: hands each part of the page its content.
import content from "../content.js";
import { mountIntro } from "./intro.js";
import { mountTicker } from "./ticker.js";
import { tile } from "./tile.js";
import { createPanel } from "./panel.js";
import { timeline } from "./timeline.js";
import { ennui } from "./ennui.js";
import { contact } from "./contact.js";
import { trackScrollProgress, revealOnScroll } from "./scroll.js";
import { holdLoops } from "./loop.js";

const $ = (selector) => document.querySelector(selector);

// Intro
mountIntro($("[data-intro]"), content.intro);
for (const [name, ticker] of Object.entries(content.tickers)) {
  mountTicker($(`[data-ticker="${name}"]`), ticker);
}

// Blocks below the intro. Each kind of block knows how to build its content.
const panel = createPanel($("[data-panel]"));
const panelBody = {
  timeline: (block) => timeline(block),
  ennui: (block) => ennui(block, content.links),
};

$("[data-tiles]").append(...content.blocks.map((block) => {
  const { id, title } = block;
  if (block.kind === "contact") {
    return tile({ id, title, content: contact(content.links) });
  }
  return tile({
    id,
    title,
    onOpen: () => panel.open({ id, title, body: panelBody[block.kind](block) }),
  });
}));

// Scrolling: the blocks take the intro's place over the softened photo
trackScrollProgress($("[data-intro]"), 1);
revealOnScroll(document.querySelectorAll(".reveal"));

// While the blocks fill the screen the photos stop changing; back on the
// intro they carry on.
new IntersectionObserver(([entry]) => {
  holdLoops(entry.isIntersecting, 0.6);
}, { rootMargin: "0px 0px -50% 0px" }).observe($("[data-tiles]"));

$("[data-year]").textContent = new Date().getFullYear();
