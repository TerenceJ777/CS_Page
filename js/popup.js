import { element } from "./ui.js";

const SLIDE_MS = 450;
const SHADE = "rgb(0 0 0 / 0.65)";

// Slides a framed window up to the centre of the screen and darkens the page
// behind it. The X button and the Esc key slide it back down again.
export function openPopup(root, title, content) {
  // The dialog covers the whole screen, so that its background is the shade.
  const dialog = element("dialog", "popup");
  dialog.setAttribute("aria-label", title);

  const closeButton = element("button", "close-button");
  closeButton.type = "button";
  closeButton.append(element("span", "visually-hidden", "Close"));

  const popupWindow = element("div", "popup-window");
  popupWindow.append(closeButton, content);
  dialog.append(popupWindow);
  root.append(dialog);
  dialog.showModal();
  closeButton.focus();

  const slide = popupWindow.animate({ transform: ["translateY(100vh)", "none"] }, timing());
  const shade = dialog.animate({ backgroundColor: ["transparent", SHADE] }, timing());

  let closing = false;
  function close() {
    if (closing) return;
    closing = true;
    // Use a timer, because the "finish" event can come seconds late: browsers may
    // stop drawing once the window is off the screen. Closing it while it is
    // still sliding up takes only as long as it has been sliding.
    setTimeout(() => dialog.close(), slide.currentTime);
    slide.reverse();
    shade.reverse();
  }

  closeButton.addEventListener("click", close);
  // Esc closes a dialog at once, so stop that and slide it down instead.
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener("close", () => dialog.remove());
}

function timing() {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return { duration: reduceMotion ? 0 : SLIDE_MS, easing: "ease-in-out", fill: "both" };
}
