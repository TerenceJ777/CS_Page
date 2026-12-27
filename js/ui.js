import { cssUrl } from "./images.js";

// Small building blocks shared by the screens.

export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// A picture button that goes to another screen.
export function screenButton({ screen, ...look }) {
  const link = element("a", "button");
  link.href = `#${screen}`;
  return addLook(link, look);
}

// The same kind of button, for something that opens on top of this screen.
export function actionButton({ onClick, ...look }) {
  const button = element("button", "button");
  button.type = "button";
  button.addEventListener("click", onClick);
  return addLook(button, look);
}

function addLook(button, { label, image, showLabel = true }) {
  button.append(element("span", showLabel ? "" : "visually-hidden", label));
  if (image) button.style.backgroundImage = cssUrl(image);
  return button;
}

export function dialogueBox(heading, text) {
  const box = element("section", "dialogue");
  box.append(element("h1", "", heading), element("p", "", text));
  return box;
}
