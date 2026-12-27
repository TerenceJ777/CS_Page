# Town layout

How to rearrange the town, add to it, and make it bigger. The town is described in [`js/game/areas/town.js`](../js/game/areas/town.js). Do a hard refresh (`Cmd+Shift+R` on Mac, `Ctrl+Shift+R` on Windows and Linux) after each change.

## How positions work

The town is 640 pixels wide and 400 high. `x` counts from the left edge, and `y` counts from the **top**, so a bigger `y` is further down.

```
(0,0) ─────────────────────────────────► x 640
  │                ┌─────────┐
  │                │ library │
  │                └───┬─────┘  bottom edge at y 184
  │                    │ path, centred on x 320
  │   ═════════════════╧═══════════════  road, y 250 to 296
  ▼
y 400
```

For buildings, trees, furniture and characters, `x` is the centre and `y` is the bottom edge.

**To find a position**, open `assets/images/game/town-background.png` in an image editor that shows the cursor position. The picture is 640 x 400, so each of its pixels is one game pixel. If you replace it with a larger picture, scale the numbers to match.

**The grass and paths are painted on that picture.** Moving a building does not move the path that leads to it, so edit the picture as well.

## Move something

Change its `x` and `y` in `town.js`. The library is under `buildings`, and the trees are under `objects`.

When you move a building, its walls, its door, and the spot where the player comes back out all move with it. If the player's starting point ends up inside something solid, change `start` too.

## Add a tree or piece of furniture

Add an entry to `objects`. A tree is one short line:

```js
tree(330, 392),
```

Trees are 96 pixels tall. Below the road, keep `y` at 390 or more, or the top of the tree hides a player walking on the road.

For a new kind of object, add its picture to `gameImages` in [`js/config.js`](../js/config.js), then describe it:

```js
{ image: "desk", x: 160, y: 140, width: 64, height: 40, solid: { width: 60, height: 26 } },
```

`solid` is the part the player bumps into, measured up from the bottom edge. Keep it shorter than the picture, so that the player can walk behind the top. Leave it out for something flat, such as a rug.

Rooms work the same way. For example, the library's shelves are in `js/game/areas/library.js`.

## Add a building

This example adds a workshop. It uses the library's pictures, so you can try it before drawing anything.

1. Copy `js/game/areas/library.js` to `js/game/areas/workshop.js`. In the copy, change the first two lines of the area:

   ```js
   export const workshop = {
     name: "Workshop",
   ```

   Then replace the whole `npcs` list with `npcs: [],`, or Terence will be in both buildings.

2. List the new room in [`js/game/areas/index.js`](../js/game/areas/index.js):

   ```js
   import { workshop } from "./workshop.js";

   export const areas = { town, library, workshop };
   ```

3. Add the building to `buildings` in `town.js`:

   ```js
   {
     image: "library",
     x: 110,
     y: 245,
     width: 112,
     height: 152,
     roofHeight: 110,
     solid: { width: 112, height: 100 },
     doorWidth: 20,
     leadsTo: "workshop",
   },
   ```

4. When your own pictures are ready, add them to `gameImages` in `config.js`. Then change `image` in `town.js` and `background` in `workshop.js` to their names.

`roofHeight` is how much of the picture is roof, measured down from the top. The player is hidden while behind that part. Leave it out for a building with no roof that sticks out.

The doorway must be at the bottom centre of the building's picture. `leadsTo` must match the name used in `areas`.

## Make the town bigger

1. Make a larger background picture. Add the new space on the **right** or **bottom**, so that everything already placed keeps its position. Space added on the left or top shifts everything, and every `x` or `y` would need changing.
2. In `town.js`, change the size to match the new picture. This example makes the town 900 wide:

   ```js
   width: 900,
   height: 400,
   walkable: { x: 0, y: 24, width: 900, height: 376 },
   ```

`walkable` is the rectangle the player's feet must stay inside. The camera adjusts by itself.

If you change the size without changing the picture, the old picture is stretched to fit.

## Add another outdoor area

For a much larger world, add a second area that the player reaches by walking off the edge of the town. This example adds a beach at the right-hand end of the road.

1. Create `js/game/areas/beach.js`:

   ```js
   export const beach = {
     name: "Beach",
     background: "town", // change to your own picture, added to gameImages
     surroundings: "#4ba51d",
     width: 640,
     height: 400,
     walkable: { x: 0, y: 24, width: 640, height: 376 },
     start: { x: 20, y: 276, facing: "right" },
     buildings: [],
     objects: [],
     npcs: [],
     exits: [
       {
         x: 0, y: 256, width: 4, height: 36,
         leadsTo: "town",
         arriveAt: { x: 620, y: 276, facing: "left" },
       },
     ],
   };
   ```

2. List it in `js/game/areas/index.js`, the same way as a building's room.
3. In `town.js`, replace `exits: [],` with:

   ```js
   exits: [
     {
       x: 636, y: 256, width: 4, height: 36,
       leadsTo: "beach",
       arriveAt: { x: 20, y: 276, facing: "right" },
     },
   ],
   ```

For exits, `x` and `y` are the **top left corner** of the strip the player walks into. It should touch the edge of the `walkable` rectangle.

`arriveAt` is where the player appears in the other area. Keep it clear of the exit there, or the player is sent straight back. Without `arriveAt`, the player appears at that area's `start`.

## See the invisible shapes

To check walls, doors and exits, turn on outlines. In [`js/game/start.js`](../js/game/start.js), change the `physics` line to:

```js
physics: { default: "arcade", arcade: { debug: true } },
```

Every solid part, door and exit is then outlined on screen. Change it back when you finish.

## If something goes wrong

| Problem | Likely cause |
| --- | --- |
| The game does not load | A missing comma or bracket in the last file you edited. The browser console describes the error, and usually names the file and line. |
| A black and green box appears | The `image` or `background` name is not in `gameImages`, or its path is wrong. |
| The game stops when entering a door | `leadsTo` does not match a name in `areas`, or the new area is missing a list. Every area needs `buildings`, `objects`, `npcs` and `exits`, even if they are empty (`[]`). |
| The player cannot reach a door | Something solid is in front of it. Turn on the outlines to check. |
