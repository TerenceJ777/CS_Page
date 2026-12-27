# Changelog

Newest first. Entries without a date were made on 24 December 2026.

## Skills and Resume pop-ups, and hiding behind the roof (27 December 2026)

**Added**

- A Skills pop-up, modelled on the Skills tab in Stardew Valley. It has a framed portrait, a row for each programming language with an icon and a level from 0 to 10, and lists of frameworks and tools. The content is set by `skills` in `config.js`.
- `js/popup.js`, which slides any pop-up to the centre of the screen and darkens the menu behind it. The X button and `Esc` slide it back down.
- New pictures in `assets/images/popup/` and `assets/images/skills/`:
  - The frame and the Open PDF button are from the Menu Elements sheet in `Sprites/`.
  - The letter paper is from the Mail sheet, made taller to fit a page.
  - The level bars, level numbers, language icons and the landscape in the portrait were drawn to match.

**Changed**

- The Portfolio button is now Skills, and opens the pop-up instead of another page.
- The Resume pop-up has the same frame. It shows the resume as a picture on letter paper, instead of using the browser's PDF viewer. An Open PDF button opens the real file.
- The resume is now `Terence_Jiang___CS_Resume.pdf`, with a picture of it beside it. Both are set by `resume` in `config.js`.
- In the town, the library's roof hides the player when they walk behind or beside the house. Before, they were drawn on top of the edges of the roof. Buildings have a new setting for this, `roofHeight`.
- The solid part of the library is as wide as its picture, so that the player's arm no longer overlaps the wall.

**Removed**

- The Portfolio placeholder page, the Back sign it used, and `js/pdf-viewer.js`. The old button pictures are in `Sprites/replaced-originals/`.

**Decided**

- The resume fills the width of the pop-up and scrolls, because the text would be too small to read if a whole page had to fit on the screen.
- C and C++ share a row, and so do HTML and CSS, as this keeps the pop-up short enough for a laptop screen.

**Found while testing**

- Chrome can stop drawing once the pop-up is off the screen. The signal that the slide had finished then came late, and the menu stayed blocked. A timer now closes the pop-up instead.

**Checked** in Chrome, controlled by a script: opening and closing both pop-ups with a mouse, the keyboard, double clicks and reduced motion, and their layout at 910 window sizes each. The player was photographed at 210 spots around the library. The menu, start-up, credit, walking, doors and talking to Terence were checked again. It has not been tried on a real phone or in other browsers.

## Trees and cottage on the grass (26 December 2026)

**Changed**

- `menu-background.png`: the trees and cottage now stand on grass. Before, the middle tree and the cottage's porch were in the bushes. The lawn is taller, the bushes are higher, and the trees and cottage have shadows under them.
- The [main README](../README.md) and [How to change things](how-to.md) now say to do a hard refresh after changing a file.

**Decided**

- The lawn was made taller, instead of only moving the trees and cottage down. The credit covers the bottom right corner, so a lower cottage would have been partly hidden behind it. On a phone held sideways, the credit still covers the foot of the cottage.

**Found while testing**

- After a normal refresh, Chrome can keep using its saved copy of an older script. The new credit was missing for this reason, although it worked. A hard refresh shows it.

**Checked** in Chrome, controlled by a script: a normal and a hard refresh after files had changed, and the cottage and credit at 11 computer screen sizes. The menu at 11 screen sizes, the credit, the start-up screen and every menu button were checked again. It has not been tried on a real phone or in other browsers.

## Credit for the art, and always opening on the menu (26 December 2026)

**Added**

- A credit in the bottom right corner of the menu, with ConcernedApe's logo and the words "Art from Stardew Valley, made by ConcernedApe". Clicking it opens <https://www.stardewvalley.net/> in a new tab. The words and link are set by `credit` in `config.js`.
- `concernedape-logo.png`, cut from the Clouds sheet in `Sprites/`. The lettering under the logo was left out, because it is white and would not show on the plaque. The name is written beside the logo instead.

**Changed**

- The site always opens on the menu. Before, it opened on the screen named at the end of the address, so a browser that remembered `#portfolio` opened the Portfolio placeholder. Refreshing now returns to the menu too, and a link that ends in `#portfolio` opens the menu.
- On screens less than 1420 pixels wide, the menu buttons are higher, to leave room for the credit under them. On short phones, the buttons are also smaller, or the sign if the phone is held sideways.

**Decided**

- The credit links to the Stardew Valley website, because concernedape.com did not load when it was checked. ConcernedApe's press page gives stardewvalley.net as the website.
- The credit gets brighter under the mouse but does not grow as the buttons do. Growing showed thin gaps in its frame.

**Checked** in Chrome, controlled by a script: opening the site at seven addresses, refreshing, the browser's back and forward buttons, the credit with a mouse and with a keyboard, and the menu at 11 screen sizes. The menu was also measured at about 6,800 window sizes. Nothing overlapped, but a few small windows, such as 400 x 340 or 600 x 500, need scrolling. Every menu button, walking, the library and talking to Terence were checked again. It has not been tried on a real phone or in other browsers.

## Title sign, buttons and menu scenery (26 December 2026)

**Changed**

- The title sign now says "Terence's Portfolio", in the plank letters of the Title Screen sheet in `Sprites/`. T, E, R, S and L are the sheet's own letters. N, C, P, O, F, I and the apostrophe were made from parts of its letters. The board is 40 pixels wider, so that the words fit.
- The menu buttons use the sheet's NEW, LOAD and CO-OP plates, with the words Play, Portfolio and Resume. The plates were widened from 74 to 136 pixels. Letters that the sheet does not have were drawn to match.
- These pictures also use the new sheets:
  - `button-back.png`: the BACK sign, unchanged
  - `button-menu.png`: the same sign with the word Menu, for leaving the game
  - `button.png`: a blank plate, for any button without its own picture
  - `close-button.png`: the small "?" tile, made square, with a cross instead
  - `dialogue-box.png`: a frame drawn in the style and colours of the plates
  - `library.png`: a new LIBRARY sign in the same style. The rest of the building is the same.
  - `menu-background.png`: sky, sun, sea and mountains from the Panorama sheet
  - `cloud.png`: one cloud from the Clouds sheet
- The cottage and trees on the menu moved to the sides, because the bigger sign would have covered them. The sun was moved down 18 pixels to keep it in view.
- In `config.js`, `title` is now "Terence's Portfolio". `showTitleText` is `false`, because the sign picture contains the words. The tagline is therefore no longer visible.
- The sign, buttons and clouds are larger, and sized to suit the new pictures.
- The paper, wood and sky colours in `theme.css` match the new art.

**Decided**

- The sheet's EXIT button was not used, because the menu has only three buttons.
- Terence's portrait was left alone. The sheets have no portrait that suits him.

**Fixed while testing**

- On a phone held sideways, the larger clouds drifted in front of the cottage. They now shrink on short screens.

**Checked** in Chrome, controlled by a script: the menu at 11 screen sizes, from a small phone to a large monitor, every menu button, the Back and Menu signs, the close button, a button without its own picture, and a blank sign with text. Walking, the desk, the shelves and talking to Terence were checked again. It has not been tried on a real phone or in other browsers.

## Characters, library furniture and clouds (26 December 2026)

**Changed**

- These pictures now use art from the Player, Furniture and Town Interiors sheets in `Sprites/`:
  - `character.png` and `terence.png`: put together from the body, arms, legs, hair and shirts on the Player sheet, and coloured to match the earlier characters
  - `bookshelf.png`: a bookcase widened from 32 to 48 pixels by repeating part of its shelves
  - `desk.png`: the desk without the chair behind it
  - `library-interior.png`: walls, wooden trim, rug and doormat. The oval rug was stretched to the size of the old one. The floor and windows are the same as before.
  - `cloud.png`: two clouds joined into one
- The bookshelf is now 48 x 47 and the desk is 64 x 40, so `library.js` has new sizes.
- The three shelves on the back wall moved up 8 pixels, so that they stand against the wall.
- Terence moved up 11 pixels, because the taller desk would have hidden his face. His `talkDistance` went from 40 to 50, so that he can still be reached from anywhere along the front of the desk.
- The solid part of the desk is deeper, so that the player cannot squeeze in between Terence and the desk.

**Decided**

- Pictures with no close match were left alone. They are listed under "Not built yet" in the [documentation overview](README.md).
- The only hanging sign in the sheets has another shop's name on it, so the title sign was not replaced.
- To make another matching character, count from 0 along each row of the Player sheet. The player has hairstyle 7 and shirt 69. Terence has hairstyle 11 and shirt 43.

**Checked** in Chrome, controlled by a script: walking in all four directions, the library door and doormat, the front and sides of the desk, the shelves, talking to Terence, and the menu at desktop and phone sizes. It has not been tried on a real phone or in other browsers.

## Sprite sheet art (26 December 2026)

**Changed**

- These pictures now use art from the sheets in `Sprites/`:
  - `tree.png`
  - `library.png`: the front of the blue-roofed house, with the old LIBRARY sign kept above the door
  - `town-background.png`: grass, road and path
  - `library-interior.png`: floor and windows only
  - `menu-background.png`: grass, trees, bushes and house only
  - `icon.png`: the same house as the menu
- Trees are now 48 x 96 and the library is 112 x 152, so `town.js` has new sizes and a new solid area for the library.
- The four trees below the road moved down, because the taller trees would have hidden the player on the road. Two trees near the top edge moved down 6 pixels so that they are not cut off.
- The grass colour in `theme.css` and `town.js` matches the new grass.

**Decided**

- Pictures with no close match in the sheets were left alone. They are listed under "Not built yet" in the [documentation overview](README.md).
- The sheets are Stardew Valley art, which reverses the earlier choice not to use any.
- The replaced pictures are kept in `Sprites/replaced-originals/`.

**Checked** in Chrome, controlled by a script: the menu at desktop and phone sizes, walking in the town, the library's walls, and its door in both directions. It has not been tried on a real phone or in other browsers.

## Terence, dialogue and resume

**Added**

- Terence, a character who stands behind the library desk. Walking up to him shows a "Press E to interact" prompt, or "Tap here to interact" on touch screens.
- A dialogue box with a portrait on the left and a list of questions. There is one question so far, "Who are you?", plus a goodbye option.
- `js/dialogue.js`, which holds everything characters say.
- A Resume button on the menu. The PDF slides up into view, and slides down when closed.
- Temporary pictures for Terence, his portrait, the dialogue box and the close button, and a temporary resume PDF.
- An optional `arriveAt` on exits, so that walking between two outdoor areas can place the player at the matching edge.
- Two guides: [Characters and dialogue](characters-and-dialogue.md) and [Town layout](town-layout.md). The steps for adding objects and buildings moved from "How to change things" to "Town layout".

**Changed**

- `Esc` closes an open pop-up before it leaves the game.
- Menu buttons are smaller on very short screens, so that three fit in one row.

**Decided**

- Questions stay on screen after one is answered, so visitors can keep asking.
- The browser's own PDF viewer shows the resume, which avoids adding a large library. Some phone browsers cannot do this, so there is also an "Open in new tab" link.

**Fixed while testing**

- Pressing a button on top of the game also made the character walk towards it.

**Checked** in Chrome, controlled by a script: talking by keyboard and by touch, closing with goodbye and `Esc`, leaving during a conversation, opening and closing the resume, the fallback message for browsers that cannot show PDFs, and all the earlier game checks. The examples in both new guides were followed on a copy of the site. It has not been tried on a real phone or in other browsers.

## Documentation

- Added a temporary `README.md` that explains how to run the site.
- Added this `docs/` folder.

## Playable town and library

**Added**

- A character that walks in four directions, using a keyboard, mouse or touch screen.
- A town with trees and one building, the library.
- A library interior with shelves and a desk. Walking into the doorway enters it, and walking onto the doormat leaves.
- Temporary pictures for all of these, in `assets/images/game/`.
- Phaser 4.3.0, in `lib/phaser/`.

**Changed**

- Play now starts the game instead of showing a placeholder message.
- The town background moved to `assets/images/game/`. The new version has no houses painted on it, because buildings are now separate pictures.
- When a screen opens, it can now choose which element receives keyboard focus. The game uses this so that the Menu button is not highlighted during play.

**Decided**

- Areas are described in plain JavaScript files. The original plan was to use the Tiled map editor, but one picture per area makes swapping art simpler.

**Fixed while testing**

- The movement hint covered the library's doormat. It now disappears on entering the library.
- The library was mostly off screen at the start. The character now starts closer to it.
- Phaser's sound system caused a browser warning. It is switched off until the game has sound.

**Checked** in Chrome, controlled by a script: movement, walls, doors in both directions, touch input, screen rotation, leaving and restarting the game, and missing files. It has not been tried on a real phone or in other browsers. The scripts are not part of the project, so there are no automated tests to run.

## Title menu

**Added**

- The title screen, with a sign, drifting clouds, and Play and Portfolio buttons.
- Placeholder Play and Portfolio screens.
- `js/config.js`, which keeps the name, images and buttons in one place.
- Temporary menu pictures, in `assets/images/`.

**Decided**

- The menu background is a single picture rather than several layers.
- The Portfolio button leads to a plain page, for visitors who do not want to play.

**Checked** in Chrome, controlled by a script: both buttons, the back button, `Esc`, and the layout at desktop and phone sizes.
