// See town.js for what the measurements mean.

const bookshelf = (x, y) => ({
  image: "bookshelf", x, y, width: 48, height: 47, solid: { width: 48, height: 16 },
});

export const library = {
  name: "Library",
  background: "libraryInterior",
  surroundings: "#1d120c",
  width: 320,
  height: 224,
  walkable: { x: 8, y: 48, width: 304, height: 168 },
  start: { x: 160, y: 200, facing: "up" },

  buildings: [],

  objects: [
    bookshelf(36, 58), bookshelf(160, 58), bookshelf(284, 58),
    bookshelf(36, 150), bookshelf(284, 150),
    { image: "desk", x: 160, y: 140, width: 64, height: 40, solid: { width: 60, height: 26 } },
  ],

  // "who" is a name from js/dialogue.js. talkDistance is how close the player's
  // feet must be to talk to them.
  npcs: [
    {
      who: "terence",
      image: "terence",
      x: 160,
      y: 111,
      width: 16,
      height: 32,
      solid: { width: 12, height: 8 },
      talkDistance: 50,
    },
  ],

  // Unlike buildings and objects, x and y here are the top left corner.
  exits: [{ x: 150, y: 212, width: 20, height: 4, leadsTo: "town" }],
};
