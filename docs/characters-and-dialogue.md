# Characters and dialogue

Everything characters say is in [`js/dialogue.js`](../js/dialogue.js). Refresh the page after each change.

## Add a question

Each question and its answer is one line in `options`. Copy a line, change the words, and keep the comma at the end:

```js
options: [
  { question: "Who are you?", answer: "I am Terence, the person you are interested in." },
  { question: "What do you do?", answer: "Write your answer here." },
],
```

Questions appear in the same order as in the file. The goodbye option is always last.

You can also change `greeting`, which shows when the conversation opens, and `goodbye`, the wording of the option that closes it.

Two things to know when writing text:

- To start a new line, type `\n`: `"First line.\nSecond line."`
- To use double quotes inside the text, type `\"`: `"People call me \"T\"."`

## Change how Terence looks

Replace these files, keeping their names:

| File | What it is | Shape |
| --- | --- | --- |
| `assets/images/game/terence.png` | The character standing in the room | 16 x 32, transparent background |
| `assets/images/game/terence-portrait.png` | The face in the dialogue box | Square |

Any resolution works if the shape stays the same. To use other file names, change the paths in [`js/config.js`](../js/config.js), under `gameImages` and `portraits`.

## Move a character

Characters are listed under `npcs` in the file of the area they stand in. Terence is in [`js/game/areas/library.js`](../js/game/areas/library.js). (NPC means "non-player character".)

| Field | Meaning |
| --- | --- |
| `who` | The character's name in `js/dialogue.js` and in `portraits` |
| `image` | The standing picture, a name from `gameImages` |
| `x`, `y` | Where the feet are: `x` is the centre, `y` is the bottom edge |
| `width`, `height` | Size in the game |
| `solid` | The part the player bumps into, measured up from the feet |
| `talkDistance` | How close the player's feet must be before the prompt appears |

If a character stands behind something wide, such as a large desk, raise `talkDistance` so that the player can reach them from the front.

## Add another character

This example puts a guide in the town. It reuses Terence's pictures, so you can try it before drawing anything.

1. In `js/dialogue.js`, add the character below Terence, inside `characters`:

   ```js
   guide: {
     name: "Guide",
     greeting: "Welcome to town!",
     options: [
       { question: "What is here?", answer: "The library is just up the path." },
     ],
     goodbye: "Thanks",
   },
   ```

2. In `js/config.js`, add the face to `portraits`:

   ```js
   guide: "assets/images/game/terence-portrait.png",
   ```

3. In `js/game/areas/town.js`, replace `npcs: [],` with:

   ```js
   npcs: [
     {
       who: "guide",
       image: "terence",
       x: 400,
       y: 240,
       width: 16,
       height: 32,
       solid: { width: 12, height: 8 },
       talkDistance: 40,
     },
   ],
   ```

4. When you have your own standing picture, add it to `gameImages` in `config.js` and use its name for `image`.

## If something goes wrong

Open the browser console (right-click the page, choose Inspect, then Console).

| Problem | Likely cause |
| --- | --- |
| The game does not load, or the page is blank | A missing comma, quote or bracket in the last file you edited. The console describes the error, and usually names the file and line. |
| The prompt appears but nothing opens | `who` does not match a name in `js/dialogue.js`. The console says which name is missing. |
| The face is missing | The name or path in `portraits` is wrong. |
| The prompt never appears | `talkDistance` is too small for the player to get close enough. |

## How it works

- [`js/game/area-scene.js`](../js/game/area-scene.js) looks for the nearest character within reach on every frame. When that changes, it sends a `near-npc` event, and the game screen shows or hides the prompt.
- Pressing `E`, or tapping the prompt, sends a `talk` event. The player stands still until the conversation ends.
- [`js/conversation.js`](../js/conversation.js) builds the dialogue box. It uses the browser's `<dialog>` element, which keeps keyboard focus inside the box and closes it on `Esc`.
- The arrow keys or `Tab` move between options, and `Enter` picks one. Choosing a question changes the words and leaves the options in place, so visitors can keep asking.
- On touch screens the prompt says "Tap here to interact", because phones have no `E` key.
