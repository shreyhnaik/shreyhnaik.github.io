import { h } from "./dom.js";
import { linkedin, instagram, spotify, envelope } from "./icons.js";

const logoLink = (kind, label, href, drawIcon, external = true) =>
  h("a", {
    class: `contact__icon contact__icon--${kind}`,
    href,
    target: external ? "_blank" : null,
    rel: external ? "noopener" : null,
    "aria-label": label,
    title: label,
  }, drawIcon());

/** One logo button for each way to reach me. */
export function contact(links) {
  const address = `${links.email.name}@${links.email.domain}`;
  return h("div", { class: "contact" },
    logoLink("linkedin", "LinkedIn", links.linkedin, linkedin),
    logoLink("instagram", "Instagram", links.instagram, instagram),
    logoLink("spotify", "Spotify", links.spotify, spotify),
    logoLink("email", "Email", `mailto:${address}`, envelope, false),
  );
}
