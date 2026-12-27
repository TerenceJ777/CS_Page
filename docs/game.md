# Playable part

This page explains how the game works. For steps to change it, see [Town layout](town-layout.md) and [Characters and dialogue](characters-and-dialogue.md).

## From Play to the town

1. Pressing Play opens the game screen, [`js/screens/game.js`](../js/screens/game.js). It adds the canvas holder, Menu button, area name, movement hint and the prompt for talking to someone.
2. The screen then loads [`js/game/start.js`](../js/game/start.js), which brings in Phaser. Phaser is about 1.5 MB, so visitors who only read the skills or resume never download it.
3. `LoadingScene` loads every game picture once and creates the walk animations.
4. `AreaScene` starts with the first area, the town.

If the game code cannot load, a message asks the visitor to refresh. Leaving the screen shuts Phaser down. If the visitor leaves before loading finishes, the game does not start.

## Areas are data

An area is any place the player can be. Each one is a plain description in [`js/game/areas/`](../js/game/areas/), and [`area-scene.js`](../js/game/area-scene.js) can build any of them. Adding a place therefore needs a new description, not new game code.

| Field | Meaning |
| --- | --- |
| `name` | Shown in the top right corner |
| `background` | Picture for the ground or room |
| `surroundings` | Colour shown past the edges when the area is smaller than the screen |
| `width`, `height` | Size of the area |
| `walkable` | The rectangle the player's feet must stay inside |
| `start` | Where the player appears, and which way they face |
| `buildings` | Buildings with a doorway |
| `objects` | Scenery, such as trees and furniture |
| `npcs` | Characters the player can talk to |
| `exits` | Rectangles that lead to another area. An optional `arriveAt` sets where the player appears there |

Measurements are in game pixels, which the camera enlarges to fit the screen. Picture names refer to `gameImages` in [`js/config.js`](../js/config.js).

For buildings, objects and characters, `x` is the centre and `y` is the bottom edge, so `y` is where the thing touches the ground. For `walkable` and `exits`, `x` and `y` are the top left corner.

Pictures are scaled to the size in the description, so replacement art can be any resolution.

## Buildings and doors

A building needs one entry in `buildings`. The scene works out the rest:

```
 ┌───────────────────┐
 │      picture      │
 ├───────┬──┬────────┤
 │ solid │  │ solid  │   The gap in the middle is the doorway,
 │       │  │        │   as wide as doorWidth.
 └───────┴──┴────────┘
```

- There is a solid block on each side of the doorway.
- The door trigger fills the gap, starting 8 pixels up from the bottom. The character has to step into the doorway, so walking past does not trigger it.
- The top `roofHeight` pixels of the picture are the roof, which hides a player behind it.
- When the player comes back out, they appear just below the door they went in by.

Touching a door or exit stops the player, fades the screen out, and restarts `AreaScene` with the new area.

## The player's character

[`js/game/player.js`](../js/game/player.js) handles movement and animation. The picture is a sprite sheet, with one row per direction and one column per walk step. Its layout, size and speed are set by `character` in `config.js`.

**Input.** The character moves with the arrow keys, WASD, or a held mouse button or finger. Keys take priority over the pointer, and presses on buttons above the game are ignored. Diagonal movement is adjusted so that it is no faster than moving straight.

**Collisions.** Only a small box at the feet, 10 by 6 pixels, bumps into things. The head can overlap a wall or shelf behind the player, which gives a sense of depth.

## Talking to characters

Characters are placed like any other object, with a picture and a solid part. When the player comes within a character's `talkDistance`, a prompt appears. If several are in reach, the nearest one is used.

Pressing `E` or tapping the prompt opens the dialogue box, and the player stands still until it closes. [Characters and dialogue](characters-and-dialogue.md) covers this in detail.

Terence stands behind the desk. The desk is lower on the screen, so it is drawn in front of him.

## What is drawn in front

Things lower on the screen are drawn in front of things higher up. The character is sorted by the position of their feet, and solid things by the top edge of their solid part.

Sorting by that top edge matters in doorways. If a building were sorted by its bottom edge, a character standing in the doorway would disappear behind it.

A roof is the exception, because it is wider and higher than the walls. The scene draws the top part of the building a second time, sorted by the building's bottom edge. The roof then covers anyone beside or behind the house, while the doorway, which is lower, stays clear. `roofHeight` sets how far down that part reaches. It should end below the lowest edge of the roof, and above the head of someone standing in the doorway. The player is 32 pixels tall.

## Camera

The camera follows the player and stays inside the area. An area smaller than the screen is centred instead, with the `surroundings` colour around it.

The zoom is always a whole number, because uneven enlargement makes pixel art look distorted. It is based on the longer side of the screen, with a minimum of 2, and is worked out again when the window is resized or a phone is rotated.

## Labels on top of the game

The Menu button, area name and hint are HTML placed over the canvas. The scene sends events, and the game screen responds to them. For example, `enter-area` updates the name. The full list is in [`js/game/start.js`](../js/game/start.js). The hint disappears when the player reaches a second area, because by then the player knows how to move.

## Missing pictures

Phaser retries a missing picture for a few seconds, so the game starts late. It then shows a black and green box in place of the picture, and the console names the file.
