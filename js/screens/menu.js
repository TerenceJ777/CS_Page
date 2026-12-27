import { config } from "../config.js";
import { openPdf } from "../pdf-viewer.js";
import { element, linkButton, screenButton } from "../ui.js";

export function menuScreen(root) {
  const clouds = element("div", "clouds");
  clouds.setAttribute("aria-hidden", "true");
  clouds.append(element("i", "cloud"), element("i", "cloud"), element("i", "cloud"));

  const sign = element("header", "sign");
  const text = element("div", config.showTitleText ? "sign-text" : "visually-hidden");
  text.append(element("h1", "", config.title), element("p", "", config.tagline));
  sign.append(text);

  const nav = element("nav", "menu-buttons");
  nav.setAttribute("aria-label", "Main menu");
  nav.append(...config.menuButtons.map((button) => (
    button.pdf ? pdfButton(root, button) : screenButton(button)
  )));

  root.append(clouds, sign, nav, creditLink(config.credit));
}

function pdfButton(root, button) {
  const link = linkButton({ ...button, href: button.pdf });
  link.addEventListener("click", (event) => {
    // Leave Ctrl, Cmd and Shift clicks alone, so they still open a new tab.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    openPdf(root, button.label, button.pdf);
  });
  return link;
}

function creditLink({ text, link }) {
  const credit = element("a", "credit");
  credit.href = link;
  credit.target = "_blank";
  credit.append(element("i", "credit-logo"), element("span", "", text));
  return credit;
}
