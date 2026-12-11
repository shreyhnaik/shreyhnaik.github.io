const SVG_NS = "http://www.w3.org/2000/svg";

function build(el, attrs, children) {
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key.startsWith("on")) el.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === "style") Object.assign(el.style, value);
    else el.setAttribute(key, value === true ? "" : value);
  }
  el.append(...children.filter((child) => child != null && child !== false));
  return el;
}

/**
 * Create an HTML element.
 *   h("img", { class: "photo", src: "a.jpg" })
 *   h("button", { onClick: fn }, "label", childElement)
 * Attributes set to null, undefined or false are skipped; so are such children.
 */
export const h = (tag, attrs = {}, ...children) =>
  build(document.createElement(tag), attrs, children);

/** Same as h(), for SVG elements. */
export const s = (tag, attrs = {}, ...children) =>
  build(document.createElementNS(SVG_NS, tag), attrs, children);

/** Remove a class, force a reflow, add it back: restarts its CSS animations. */
export function restartClass(elements, className, activeIndex) {
  elements.forEach((el) => el.classList.remove(className));
  void document.body.offsetWidth;
  if (activeIndex != null) elements[activeIndex].classList.add(className);
}
