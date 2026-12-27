import { config } from "../config.js";
import { openConversation } from "../conversation.js";
import { dialogueBox, element, screenButton } from "../ui.js";

// Shows the game canvas with a menu button, the area's name, a hint and the
// "Press E" prompt on top.
export function gameScreen(root) {
  const canvasHolder = element("div", "game");
  canvasHolder.tabIndex = -1;
  canvasHolder.dataset.autofocus = "";
  const menuButton = element("div", "game-menu-button");
  menuButton.append(screenButton({
    label: "Menu",
    screen: "menu",
    image: config.images.gameMenuButton,
    showLabel: false,
  }));
  const areaName = element("p", "game-area-name");
  areaName.setAttribute("role", "status");
  const hint = element(
    "p",
    "game-hint",
    "Move with the arrow keys or WASD, or press and hold where you want to go.",
  );

  // A button, so that phones, which have no E key, can tap it.
  const isTouchScreen = matchMedia("(pointer: coarse)").matches;
  const prompt = element(
    "button",
    "game-prompt",
    isTouchScreen ? "Tap here to interact" : "Press E to interact",
  );
  prompt.type = "button";
  prompt.hidden = true;

  const messages = element("div", "game-messages");
  messages.append(prompt, hint);
  root.append(canvasHolder, menuButton, areaName, messages);

  let game;
  let left = false;

  // The game engine is a large file, so it only loads once someone presses Play.
  import("../game/start.js")
    .then(({ startGame }) => {
      if (left) return;
      game = startGame(canvasHolder, {
        "enter-area": (name) => {
          // Reaching a second area means the player knows how to move.
          if (areaName.textContent) hint.remove();
          areaName.textContent = name;
        },
        "near-npc": (npc) => { prompt.hidden = !npc; },
        "talk": (npc, onClose) => openConversation(root, npc.who, onClose),
      });
      prompt.addEventListener("click", () => game.events.emit("interact"));
    })
    .catch((error) => {
      console.error(error);
      if (left) return;
      hint.remove();
      root.append(dialogueBox("The game could not load", "Please refresh the page to try again."));
    });

  return () => {
    left = true;
    game?.destroy(true);
  };
}
