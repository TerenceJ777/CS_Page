import { config } from "../config.js";
import { openResume } from "../popups/resume.js";
import { openSkills } from "../popups/skills.js";
import { actionButton, element, screenButton } from "../ui.js";

// To add a pop-up, create a file in js/popups/ and list it here.
const popups = {
  skills: openSkills,
  resume: openResume,
};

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
    button.popup ? popupButton(root, button) : screenButton(button)
  )));

  root.append(clouds, sign, nav, creditLink(config.credit));
}

function popupButton(root, { popup, ...button }) {
  return actionButton({ ...button, onClick: () => popups[popup](root, button.label) });
}

function creditLink({ text, link }) {
  const credit = element("a", "credit");
  credit.href = link;
  credit.target = "_blank";
  credit.append(element("i", "credit-logo"), element("span", "", text));
  return credit;
}
