import { cssUrl } from "./images.js";

// Small building blocks shared by the screens.

export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function screenButton({ screen, ...button }) {
  return linkButton({ ...button, href: `#${screen}` });
}

export function linkButton({ label, href, image, showLabel = true }) {
  const link = element("a", "button");
  link.href = href;
  link.append(element("span", showLabel ? "" : "visually-hidden", label));
  if (image) link.style.backgroundImage = cssUrl(image);
  return link;
}

export function dialogueBox(heading, text) {
  const box = element("section", "dialogue");
  box.append(element("h1", "", heading), element("p", "", text));
  return box;
}
