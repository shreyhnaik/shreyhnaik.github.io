import { h } from "./dom.js";
import { drawings } from "./icons.js";

const LOGO_DIR = "assets/logos/";

function mark(file, drawing, alt) {
  return file
    ? h("img", { class: "step__logo", src: LOGO_DIR + file, alt })
    : h("span", { class: "step__logo step__logo--drawn" }, (drawings[drawing] || drawings.book)());
}

function step({ logo, drawing, title, place, when, note, points }) {
  return h("li", { class: "step" },
    h("div", { class: "step__mark" }, mark(logo, drawing, place)),
    h("div", { class: "step__text" },
      when ? h("p", { class: "step__when" }, when) : null,
      h("p", { class: "step__title" }, title),
      h("p", { class: "step__place" }, place),
      note ? h("p", { class: "step__note" }, note) : null,
      points?.length
        ? h("ul", { class: "step__points" }, ...points.map((point) => h("li", {}, point)))
        : null,
    ),
  );
}

const steps = (list) => h("ol", { class: "steps" }, ...list.map(step));

/** Skill groups: a label, then each skill as a small pill. */
const skills = (groups) =>
  h("dl", { class: "skills" },
    ...groups.flatMap(({ label, items }) => [
      h("dt", { class: "skills__label" }, label),
      h("dd", { class: "skills__items" }, ...items.map((item) => h("span", { class: "skill" }, item))),
    ]),
  );

/** A timeline block: plain steps, or titled sections of steps or skills. */
export function timeline(block) {
  if (!block.sections) return steps(block.steps);
  return h("div", { class: "sections" },
    ...block.sections.map((section) =>
      h("section", { class: "section" },
        h("h3", { class: "section__title" }, section.title),
        section.skills ? skills(section.skills) : steps(section.steps),
      ),
    ),
  );
}
