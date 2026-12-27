// Positions and sizes are in game pixels. For buildings and objects, x is the
// centre and y is the bottom edge. "solid" is the part the player bumps into,
// measured up from the bottom edge. "image" is a name from gameImages in
// js/config.js. "roofHeight" is how much of a building's picture is roof,
// measured down from the top. The player is hidden while behind that part.

const tree = (x, y) => ({
  image: "tree", x, y, width: 48, height: 96, solid: { width: 12, height: 8 },
});

export const town = {
  name: "Town",
  background: "town",
  surroundings: "#4ba51d", // colour shown past the edges on very large screens
  width: 640,
  height: 400,
  walkable: { x: 0, y: 24, width: 640, height: 376 },
  start: { x: 320, y: 214, facing: "down" },

  buildings: [
    {
      image: "library",
      x: 320,
      y: 184,
      width: 112,
      height: 152,
      roofHeight: 110,
      solid: { width: 112, height: 100 },
      doorWidth: 20,
      leadsTo: "library",
    },
  ],

  objects: [
    tree(60, 130), tree(150, 96), tree(200, 210), tree(450, 100),
    tree(540, 170), tree(600, 96), tree(90, 390), tree(240, 392),
    tree(420, 390), tree(570, 394),
  ],

  npcs: [],

  // To add another outdoor area, see docs/town-layout.md.
  exits: [],
};
