import { config } from "../config.js";
import { openPopup } from "../popup.js";
import { element } from "../ui.js";

const TOP_LEVEL = 10;

// The Skills tab: who it is about on the left, one row for each language on
// the right, and lists of other skills underneath.
export function openSkills(root, title) {
  const { person, languages, others } = config.skills;

  const portrait = element("img", "skills-portrait");
  portrait.src = person.picture;
  portrait.alt = "";
  const about = element("div", "skills-person");
  about.append(
    portrait,
    element("p", "skills-person-name", person.name),
    element("p", "", person.role),
  );

  const list = element("ul", "skills-list");
  list.append(...languages.map(skillRow));

  const lists = element("div", "skills-others");
  lists.append(...others.map(otherSkills));

  const content = element("div", "popup-content skills");
  content.append(element("h2", "visually-hidden", title), about, list, lists);
  openPopup(root, title, content);
}

function skillRow({ name, icon, level }) {
  const shownLevel = Math.min(TOP_LEVEL, Math.max(0, Math.round(level)));

  const picture = element("img", "skill-icon");
  picture.src = icon;
  picture.alt = "";

  const bar = element("span", "skill-bar");
  const filled = element("span", "skill-bar-filled");
  filled.style.setProperty("--filled", filledWidth(shownLevel));
  bar.append(filled);

  const number = element("span", "skill-level");
  number.style.setProperty("--level", shownLevel);

  const row = element("li", "skill");
  row.append(
    element("span", "skill-name", name),
    picture,
    bar,
    number,
    element("span", "visually-hidden", `level ${shownLevel} of ${TOP_LEVEL}`),
  );
  return row;
}

// How much of the red bar to show, in pixels of its picture. Each level is 9
// wide, except every fifth one, which is 15 wide.
function filledWidth(level) {
  return level * 9 + Math.floor(level / 5) * 6;
}

function otherSkills({ title, items }) {
  const section = element("section");
  section.append(element("h3", "", title), element("p", "", items.join(", ")));
  return section;
}
