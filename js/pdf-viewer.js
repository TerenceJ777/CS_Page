import { element } from "./ui.js";

const SLIDE_MS = 450;

// Slides a PDF up into view, with a close button that slides it back down.
export function openPdf(root, title, path) {
  const dialog = element("dialog", "pdf-viewer");
  dialog.setAttribute("aria-label", title);

  const closeButton = element("button", "close-button");
  closeButton.type = "button";
  closeButton.append(element("span", "visually-hidden", "Close"));

  const newTab = element("a", "", "Open in new tab");
  newTab.href = path;
  newTab.target = "_blank";

  const bar = element("header", "pdf-viewer-bar");
  bar.append(element("h2", "", title), newTab, closeButton);
  dialog.append(bar, pdfFrame(title, path));

  let closing = false;
  async function close() {
    if (closing) return;
    closing = true;
    await slide(dialog, "none", "translateY(100vh)");
    dialog.close();
  }

  closeButton.addEventListener("click", close);
  // Esc closes a dialog at once, so stop that and slide it down instead.
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener("close", () => dialog.remove());

  root.append(dialog);
  dialog.showModal();
  closeButton.focus();
  slide(dialog, "translateY(100vh)", "none");
}

// Some phone browsers cannot show a PDF inside a page.
function pdfFrame(title, path) {
  if (navigator.pdfViewerEnabled === false) {
    return element(
      "p",
      "pdf-viewer-message",
      "This browser cannot show the PDF here. Use “Open in new tab” above.",
    );
  }
  const frame = element("iframe", "pdf-viewer-frame");
  frame.title = title;
  frame.src = `${path}#view=FitH&navpanes=0`;
  return frame;
}

function slide(dialog, from, to) {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return dialog.animate([{ transform: from }, { transform: to }], {
    duration: reduceMotion ? 0 : SLIDE_MS,
    easing: "ease-in-out",
    fill: "forwards",
  }).finished;
}
