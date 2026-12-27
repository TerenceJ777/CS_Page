import { config } from "../config.js";
import { dialogueBox, screenButton } from "../ui.js";

// Placeholder for the plain, scrolling version of the portfolio.
export function portfolioScreen(root) {
  root.append(
    dialogueBox("Portfolio", "About, projects, skills and contact details will go here."),
    screenButton({
      label: "Back",
      screen: "menu",
      image: config.images.backButton,
      showLabel: false,
    }),
  );
}
