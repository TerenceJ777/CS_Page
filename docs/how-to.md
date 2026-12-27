# How to change things

After each change, do a hard refresh (`Cmd+Shift+R` on Mac, `Ctrl+Shift+R` on Windows and Linux). A normal refresh can keep showing the old version of a file.

## Change the name, tagline or images

Edit [`js/config.js`](../js/config.js). To swap an image, do one of these:

- overwrite the existing file, keeping its name
- add a new file and change its path in `config.js`

PNG and JPG both work. Use PNG where the image needs transparency. The comment beside each path gives the expected size or shape.

## Change the title

The words on the sign are part of the picture `sign.png`. Changing `title` in `config.js` changes only the browser tab and what screen readers say. To change the words on the sign, do one of these:

- Replace `sign.png` with a new picture, 440 x 187.
- Use a blank sign and set `showTitleText: true`, which adds the title and tagline as text. The first sign, `Sprites/replaced-originals/sign.png`, is blank.

## Change the credit

Edit `credit` in `config.js`. `text` is the words, where `\n` starts a new line, and `link` is the page that opens. To change the logo, replace `concernedape-logo.png` in `assets/images/`.

## Use a different player character

1. Replace `assets/images/game/character.png`.
2. In `config.js`, update `character` to match the new sheet: frame size, frames per row, and the order of the rows.

Every frame must be the same size, with no gaps between frames. The sheet needs a row for each of the four directions.

## Change the skills

Edit `skills` in `config.js`. Each language needs a name, an icon and a level, which is a whole number from 0 to 10:

```js
{ name: "Java", icon: "assets/images/skills/java.png", level: 8 },
```

Icons are 16 x 16 with a transparent background. The rows appear in the order they are listed. With more than eight, the pop-up scrolls on smaller laptop screens.

`person` sets the picture, name and line under it. The picture is 38 x 52, including its frame. `others` holds the lists along the bottom.

## Replace the resume

The pop-up shows a picture of the resume, and Open PDF opens the file itself. Update both, or they will not match.

1. Put the new PDF in `assets/documents/`, over the old one.
2. Make a new picture of it. On a Mac, run this in the project folder:

   ```
   cd assets/documents
   qlmanage -t -s 2200 -o . Terence_Jiang___CS_Resume.pdf
   mv Terence_Jiang___CS_Resume.pdf.png Terence_Jiang___CS_Resume.png
   ```

   On other computers, use any tool that turns a PDF into a PNG about 1700 pixels wide.
3. For a different file name, change `resume` in `config.js`.

The command makes a picture of the first page only. For a longer resume, make one picture for each page and list them all in `pages`.

A published PDF or picture can be read by anyone, so check it for details you do not want public, such as a home address or phone number.

## Change the dialogue box or close button

Replace `dialogue-box.png` or `close-button.png` in `assets/images/`. Both should be square.

In the dialogue box picture, the outer quarter on each side is the frame. For a 32 x 32 picture, that is 8 pixels. The frame keeps its thickness, and the middle stretches to fit the words. The credit on the menu uses the same picture for its frame.

## Change the frame of the pop-ups

Replace the pictures in `assets/images/popup/`. In `frame.png` and `button.png`, the outer third on each side is the frame, and the middle stretches. `letter-paper.png` is stretched to the shape of the page.

## Change colours or fonts

Edit [`css/theme.css`](../css/theme.css). To use another Google Font, also change the font link in `index.html`.

## Add a menu button

Add an entry to `menuButtons` in `config.js`. A button can open a screen, using a name listed in `js/main.js`, or a pop-up, using a name listed in `js/screens/menu.js`:

```js
{ label: "Contact", screen: "contact" },
{ label: "Projects", popup: "projects" },
```

These use the blank button picture with the label as text. To give a button its own picture, as the first three have, add `image: "assets/images/my-button.png"`. It should be 136 x 58. If the picture already contains the words, also add `showLabel: false`. Always keep the label, because screen readers use it.

The buttons are sized so that three fit in one row. A fourth goes onto a second row on some screens. To avoid that, make `.menu-buttons .button` narrower in `css/style.css`. With four or more buttons, the credit moves from beside the buttons to under them.

## Add a screen

1. Create a file in `js/screens/`. This is a complete screen, with a button back to the menu:

   ```js
   import { dialogueBox, screenButton } from "../ui.js";

   export function contactScreen(root) {
     root.append(
       dialogueBox("Contact", "Your words here."),
       screenButton({ label: "Back", screen: "menu" }),
     );
   }
   ```

2. Import it in [`js/main.js`](../js/main.js) and add it to `screens`.
3. Add a menu button for it.

If the screen starts something that must be stopped, such as a timer, return a function that stops it.

## Add a pop-up

1. Create a file in `js/popups/`. This is a complete pop-up:

   ```js
   import { openPopup } from "../popup.js";
   import { dialogueBox } from "../ui.js";

   export function openProjects(root, title) {
     openPopup(root, title, dialogueBox(title, "Your words here."));
   }
   ```

2. Import it in [`js/screens/menu.js`](../js/screens/menu.js) and add it to `popups`.
3. Add a menu button for it.

## Change the town, rooms, or characters

- Trees, furniture, buildings, and new outdoor areas: [Town layout](town-layout.md)
- What characters say, and adding new ones: [Characters and dialogue](characters-and-dialogue.md)
