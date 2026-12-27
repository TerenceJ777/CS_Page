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
  portfolio: portfolioScreen,
};
```

[`js/router.js`](../js/router.js) picks a screen from the part of the address after `#`. For example, `#portfolio` shows the portfolio. An unknown or missing name shows the menu. Using the address makes the browser's back button work.

The site always opens on the menu. When the page loads, the router removes any screen name from the address before showing the first screen. Browsers remember addresses, so without this the site could open on whichever screen was visited last. It also means that:

- refreshing the page returns to the menu
- a link that ends in `#portfolio` opens the menu, not the portfolio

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

Most buttons are links to addresses such as `#game`, so they need no click-handling code. A button with a `pdf` setting opens the PDF pop-up instead.

## Resume pop-up

[`js/pdf-viewer.js`](../js/pdf-viewer.js) shows a PDF in a box that slides up from the bottom of the screen. The close button in the top right corner, or `Esc`, slides it back down.

- The box is the browser's `<dialog>` element, which blocks the page behind it and keeps keyboard focus inside. The PDF itself is displayed by the browser's own PDF viewer.
- The PDF is only downloaded when the box is opened.
- Some phone browsers cannot show a PDF inside a page. They get a short message, and every visitor has an "Open in new tab" link.
- The slide is skipped for visitors who ask their device for reduced motion.
- After clicking inside the PDF, `Esc` goes to the PDF viewer rather than the page, so the close button is needed.

## Images

Image paths live in [`js/config.js`](../js/config.js), and there are two groups:

- `images` holds the menu and pop-up images. [`js/images.js`](../js/images.js) turns each entry into a CSS variable named `--img-<name>`, so `sign` becomes `--img-sign`. The stylesheet uses those names and never contains a file path.
- `gameImages` and `character` are loaded by Phaser, and `portraits` are shown in conversations. See [Playable part](game.md).

If an image in `images` cannot be loaded, the browser console shows a warning with its name and path.

`pixelArt: true` keeps enlarged images sharp instead of smoothing them. It applies to both the menu and the game. The logo in the credit is always smoothed, because it is not pixel art.

The browser tab icon is the exception: its path is in `index.html`.

`menu-background.png` fills the screen, so its edges are cut off on some shapes of screen. An upright phone shows only the middle third. On wider screens, the sign and buttons cover the middle, which is why the cottage and trees stand at the sides. The bottom right corner is open grass, because the credit covers it.

## Styling

- [`css/theme.css`](../css/theme.css) defines the colours and fonts as variables.
- [`css/style.css`](../css/style.css) uses those variables for everything else.

The heading font, Pixelify Sans, comes from Google Fonts. If it cannot load, a standard monospace font is used.

On most computer screens, the sign and menu buttons are shown at twice the size of their pictures, so every pixel of the art is the same size. Both shrink to fit smaller screens. The three buttons share one row where they fit, and stack on an upright phone. Clouds shrink on short screens, so that they stay in the sky.

The credit sits beside the buttons on screens at least 1420 pixels wide, and under them on smaller ones. With four or more buttons it is always under them, because the row would reach into the corner. Its frame is the dialogue box picture, `dialogue-box.png`.

The small Back and Menu signs have their own sizes in `style.css`, because they are a different shape from the menu buttons.

## Shared parts

[`js/ui.js`](../js/ui.js) contains the pieces used by more than one screen:

| Function | Creates |
| --- | --- |
| `element(tag, className, text)` | Any HTML element |
| `screenButton({ label, screen, image, showLabel })` | A wooden button that opens a screen |
| `linkButton({ label, href, image, showLabel })` | The same button, for any other address |
| `dialogueBox(heading, text)` | A framed message box with a heading and a paragraph |
