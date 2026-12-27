import { config } from "./config.js";
import { applyImages } from "./images.js";
import { startRouter } from "./router.js";
import { menuScreen } from "./screens/menu.js";
import { gameScreen } from "./screens/game.js";
import { portfolioScreen } from "./screens/portfolio.js";

// To add a screen, create a file in js/screens/ and list it here.
const screens = {
  menu: menuScreen,
  game: gameScreen,
  portfolio: portfolioScreen,
};

document.title = config.title;
applyImages();
startRouter(document.querySelector("#app"), screens, "menu");
