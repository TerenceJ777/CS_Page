# Documentation

How this portfolio site is built, and what has changed along the way. To run the site, see the [main README](../README.md).

| Page | What it covers |
| --- | --- |
| [Menu and screens](menu-and-screens.md) | Start-up, the title menu, moving between screens, images and styling |
| [Playable part](game.md) | The character, areas, buildings, doors, collisions and camera |
| [How to change things](how-to.md) | Steps for swapping art and your resume, and adding buttons and screens |
| [Characters and dialogue](characters-and-dialogue.md) | Editing what characters say, and adding new ones |
| [Town layout](town-layout.md) | Rearranging the town, and adding buildings, scenery and areas |
| [Changelog](changelog.md) | What was added or changed, and why |

## Main choices

| Choice | Reason |
| --- | --- |
| Plain HTML, CSS and JavaScript, with no build step | The site is static, so the files can be published exactly as they are. This suits GitHub Pages. |
| JavaScript modules, one file per job | Each part can be changed without reading the others. Modules only load through a web server, so opening `index.html` directly does not work. |
| [Phaser](https://phaser.io) 4.3.0 for the game | It provides drawing, animation, input and collisions. |
| Phaser stored in `lib/phaser/` | The game does not depend on another website, and the version cannot change unexpectedly. |
| Menus and text in HTML, on top of the game canvas | Text stays sharp, and links and buttons work with a keyboard and screen readers. |
| Nearly all art taken from Stardew Valley sprite sheets | Chosen for its look. That art is copyrighted, and the title sign is based on the game's logo, so get permission or replace both before publishing the site. The menu credits ConcernedApe, but a credit is not permission. |
| The site always opens on the menu | Browsers remember addresses, so it could otherwise open on another screen. The cost is that a link cannot open a screen directly. |

## Project layout

```
index.html               The only page. Loads the styles and js/main.js
css/
  theme.css              Colours and fonts
  style.css              Layout and appearance
js/
  config.js              Settings: title, images, credit, menu buttons, player character
  dialogue.js            What each character says
  main.js                Starts the site and lists the screens
  router.js              Shows one screen at a time
  images.js              Makes the config images available to the CSS
  ui.js                  Shared button and message box
  conversation.js        The dialogue box used when talking to a character
  pdf-viewer.js          The resume pop-up
  screens/
    menu.js              Title menu
    game.js              Holds the game, plus the buttons and labels on top of it
    portfolio.js         Placeholder for the plain portfolio page
  game/
    start.js             Creates the Phaser game
    loading-scene.js     Loads the pictures
    area-scene.js        Builds and runs any area
    player.js            The player's character: movement and animation
    areas/
      index.js           List of areas
      town.js            Town layout
      library.js         Library layout
assets/documents/        The resume PDF
assets/images/           Menu and pop-up images, and the browser tab icon
assets/images/game/      Game images and portraits
lib/phaser/              The Phaser library and its licence
Sprites/                 Source sprite sheets. The site does not load them
  replaced-originals/    The temporary art that the sprite sheets replaced
```

## Not built yet

- The Portfolio screen has placeholder text only.
- Terence, in the library, has one question to answer.
- The resume is a temporary PDF.
- `config.js` still has a sample tagline. It is not shown, but screen readers read it out.
- Terence's portrait is still temporary art.
- Permission for the Stardew Valley art has not been sorted out.
- There is no sound.
- The site has not been published.
