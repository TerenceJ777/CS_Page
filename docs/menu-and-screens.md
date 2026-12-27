# Menu and screens

## Start-up

`index.html` contains one empty element, `<main id="app">`. Everything visible is drawn into it by JavaScript. When the page loads, [`js/main.js`](../js/main.js):

1. sets the browser tab title from `config.title`
2. calls `applyImages()`, which passes the image paths to the CSS
3. calls `startRouter()`, which shows the first screen

## Screens and the router

A screen is a function that receives the `#app` element and adds its content to it. `main.js` lists them by name:

```js
const screens = {
  menu: menuScreen,
  game: gameScreen,
};
```

[`js/router.js`](../js/router.js) picks a screen from the part of the address after `#`. For example, `#game` shows the playable part. An unknown or missing name shows the menu. Using the address makes the browser's back button work.

The site always opens on the menu. When the page loads, the router removes any screen name from the address before showing the first screen. Browsers remember addresses, so without this the site could open on whichever screen was visited last. It also means that:

- refreshing the page returns to the menu
- a link that ends in `#game` opens the menu, not the game

On each change, the router:

1. runs the old screen's clean-up function, if it returned one
2. empties `#app` and records the new screen name in its `data-screen` attribute, which the CSS uses to pick a background
3. runs the new screen's function
4. moves keyboard focus to the new screen, except on first load

Focus goes to the first element that matches `[data-autofocus]`, a link or a button. The game screen marks its canvas holder with `data-autofocus`.

`Esc` returns to the menu from any other screen. If a pop-up is open, `Esc` closes that first.

## Title menu

[`js/screens/menu.js`](../js/screens/menu.js) adds four things:

- **Clouds:** three decorative elements moved by a CSS animation. They are hidden from screen readers, and stay still for visitors who ask their device for reduced motion.
- **Sign:** a picture with the title already drawn on it. The title and tagline are also there as real text, hidden visually but available to screen readers. With `showTitleText: true`, that text appears on top of the sign, which only suits a blank sign.
- **Buttons:** one for each entry in `config.menuButtons`. Each has its own picture with the word drawn on it, and its label is kept for screen readers. A button without a picture shows its label on the blank `button.png`.
- **Credit:** ConcernedApe's logo and a line saying who made the art, in the bottom right corner. All of it is one link, which opens in a new tab. The words and the address come from `config.credit`.

A button with a `screen` setting is a link to an address such as `#game`. A button with a `popup` setting opens a pop-up on top of the menu, and the address stays the same. `menu.js` lists the pop-ups by name.

## Pop-ups

[`js/popup.js`](../js/popup.js) slides a framed window up to the centre of the screen and darkens the page behind it. The X button, or `Esc`, slides it back down. It works the same way for every pop-up:

- The window is inside the browser's `<dialog>` element, which blocks the page behind it and keeps keyboard focus inside. The dialog fills the whole screen, and its background is the dark shade.
- Closing plays the same movement backwards, so it also works while the window is still sliding up. A timer then removes the window. The browser's own "finished" signal is not used, because it can come late once the window is off the screen.
- After closing, keyboard focus returns to the button that opened it.
- The slide is skipped for visitors who ask their device for reduced motion.
- A window that does not fit on the screen scrolls inside its frame.

### Skills

[`js/popups/skills.js`](../js/popups/skills.js) copies the layout of the Skills tab in the game. Everything in it comes from `config.skills`: the person, the languages with their levels, and the lists along the bottom.

Each bar is two pictures on top of each other. `level-empty.png` always shows in full, and `level-full.png` is cut off after the right number of blocks. Every fifth block is wider, as in the game. The numbers come from one picture that holds 0 to 10 in a row. Screen readers read out "level 8 of 10" instead.

### Resume

[`js/popups/resume.js`](../js/popups/resume.js) shows the pictures listed in `config.resume.pages` on sheets of letter paper. The white of the page is blended with the paper, so only the writing shows. The pictures are downloaded when the pop-up is opened.

A picture has no working links, and its text cannot be selected or read out. The Open PDF button opens the real file in a new tab for that. On a phone the text is small, so visitors can zoom in or open the PDF.

## Images

Image paths live in [`js/config.js`](../js/config.js), and there are two groups:

- `images` holds the menu and pop-up images. [`js/images.js`](../js/images.js) turns each entry into a CSS variable named `--img-<name>`, so `sign` becomes `--img-sign`. The stylesheet uses those names and never contains a file path.
- `gameImages` and `character` are loaded by Phaser, and `portraits` are shown in conversations. See [Playable part](game.md).

If an image in `images` cannot be loaded, the browser console shows a warning with its name and path.

`pixelArt: true` keeps enlarged images sharp instead of smoothing them. It applies to both the menu and the game. The logo in the credit and the picture of the resume are always smoothed, because they are not pixel art.

The browser tab icon is the exception: its path is in `index.html`.

`menu-background.png` fills the screen, so its edges are cut off on some shapes of screen. An upright phone shows only the middle third. On wider screens, the sign and buttons cover the middle, which is why the cottage and trees stand at the sides. The bottom right corner is open grass, because the credit covers it.

## Styling

- [`css/theme.css`](../css/theme.css) defines the colours and fonts as variables.
- [`css/style.css`](../css/style.css) uses those variables for everything else.

The heading font, Pixelify Sans, comes from Google Fonts. If it cannot load, a standard monospace font is used.

On most computer screens, the sign and menu buttons are shown at twice the size of their pictures, so every pixel of the art is the same size. Both shrink to fit smaller screens. The three buttons share one row where they fit, and stack on an upright phone. Clouds shrink on short screens, so that they stay in the sky.

The credit sits beside the buttons on screens at least 1420 pixels wide, and under them on smaller ones. With four or more buttons it is always under them, because the row would reach into the corner. Its frame is the dialogue box picture, `dialogue-box.png`.

The small Menu sign in the game has its own size in `style.css`, because it is a different shape from the menu buttons.

In the pop-ups, every size is a multiple of `--px`, the size of one pixel of the art. It is 2, 3 or 4 screen pixels, depending on the window, and slightly less than 2 on very narrow phones. On an upright phone, the names in the Skills pop-up go above the bars.

## Shared parts

[`js/ui.js`](../js/ui.js) contains the pieces used by more than one screen:

| Function | Creates |
| --- | --- |
| `element(tag, className, text)` | Any HTML element |
| `screenButton({ label, screen, image, showLabel })` | A wooden button that opens a screen |
| `actionButton({ label, onClick, image, showLabel })` | The same button, for something that opens on the same screen |
| `dialogueBox(heading, text)` | A framed message box with a heading and a paragraph |
