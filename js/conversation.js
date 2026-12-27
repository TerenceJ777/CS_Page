import { config } from "./config.js";
import { characters } from "./dialogue.js";
import { element } from "./ui.js";

// Opens the dialogue box for a character: portrait on the left, words and
// options on the right. onClose runs once the conversation is over.
export function openConversation(root, who, onClose) {
  const character = characters[who];
  if (!character) {
    console.warn(`There is no character called "${who}" in js/dialogue.js`);
    onClose();
    return;
  }

  const dialog = element("dialog", "conversation");
  dialog.setAttribute("aria-label", `Talking to ${character.name}`);

  const portrait = element("img", "conversation-portrait");
  portrait.src = config.portraits[who];
  portrait.alt = "";
  const person = element("div", "conversation-person");
  person.append(portrait, element("p", "conversation-name", character.name));

  const words = element("p", "conversation-words", character.greeting);
  words.setAttribute("aria-live", "polite");

  const options = element("div", "conversation-options");
  for (const { question, answer } of character.options) {
    options.append(optionButton(question, () => { words.textContent = answer; }));
  }
  options.append(optionButton(character.goodbye, () => dialog.close()));
  options.addEventListener("keydown", moveBetweenOptions);

  const speech = element("div", "conversation-speech");
  speech.append(words, options);
  dialog.append(person, speech);

  dialog.addEventListener("close", () => {
    dialog.remove();
    onClose();
  });
  root.append(dialog);
  dialog.showModal();
}

function optionButton(label, onClick) {
  const button = element("button", "conversation-option", label);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

// Lets the up and down arrow keys move through the options.
function moveBetweenOptions(event) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (!step) return;
  const buttons = [...event.currentTarget.children];
  const next = buttons.indexOf(document.activeElement) + step;
  buttons[(next + buttons.length) % buttons.length].focus();
}
