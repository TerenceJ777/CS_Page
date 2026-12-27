import { config } from "../config.js";
import { openPopup } from "../popup.js";
import { element } from "../ui.js";

// Shows the resume as a picture on a sheet of letter paper. The PDF is one
// click away, because a picture has no working links and no text to copy.
export function openResume(root, title) {
  const { pdf, pages, description } = config.resume;

  const openPdf = element("a", "popup-button", "Open PDF");
  openPdf.href = pdf;
  openPdf.target = "_blank";
  const bar = element("header", "resume-bar");
  bar.append(element("h2", "", title), openPdf);

  const sheets = element("div", "resume-pages");
  // Lets people who use a keyboard scroll with the arrow keys.
  sheets.tabIndex = 0;
  sheets.setAttribute("role", "region");
  sheets.setAttribute("aria-label", `${title} pages`);
  sheets.append(...pages.map((page, index) => {
    const picture = element("img");
    picture.src = page;
    picture.alt = index === 0 ? description : `Page ${index + 1}`;
    const paper = element("div", "letter-paper");
    paper.append(picture);
    return paper;
  }));

  const content = element("div", "popup-content resume");
  content.append(bar, sheets);
  openPopup(root, title, content);
}
