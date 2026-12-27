import { library } from "./library.js";
import { town } from "./town.js";

// Every place the player can be. To add a building or another outdoor area,
// follow the steps in docs/town-layout.md.
export const areas = { town, library };

export const firstArea = "town";
