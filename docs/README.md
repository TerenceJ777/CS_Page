# Documentation

How this portfolio site is built, and what has changed along the way. To run the site, see the [main README](../README.md).

| Page | What it covers |
| --- | --- |
| [Menu and screens](menu-and-screens.md) | Start-up, the title menu, moving between screens, images and styling |
| [Playable part](game.md) | The character, areas, buildings, doors, collisions and camera |
| [How to change things](how-to.md) | Steps for changing your skills, resume and art, and adding buttons and screens |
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
| Nearly all art taken from Stardew Valley sprite sheets | Chosen for its look. The art is by ConcernedApe, who is credited on the menu. |
| Skills and Resume open on top of the menu | Visitors stay on one screen, as with the menus in the game. |
| The resume is shown as a picture | It fits the style of the site and looks the same in every browser. The PDF is one click away, for its links and text. |
| The site always opens on the menu | Browsers remember addresses, so it could otherwise open on another screen. The cost is that a link cannot open a screen directly. |

## Project layout

```
index.html               The only page. Loads the styles and js/main.js
css/
  theme.css              Colours and fonts
  style.css              Layout and appearance
js/
  config.js              Settings: title, images, credit, menu buttons, skills, resume, player character
  dialogue.js            What each character says
  main.js                Starts the site and lists the screens
  router.js              Shows one screen at a time
  images.js              Makes the config images available to the CSS
  ui.js                  Shared buttons and message box
  conversation.js        The dialogue box used when talking to a character
  popup.js               Slides a pop-up over the screen and back down
  popups/
    skills.js            Skills, with a level for each language
    resume.js            The resume, as a picture on letter paper
  screens/
    menu.js              Title menu
    game.js              Holds the game, plus the buttons and labels on top of it
  game/
    start.js             Creates the Phaser game
    loading-scene.js     Loads the pictures
    area-scene.js        Builds and runs any area
    player.js            The player's character: movement and animation
    areas/
      index.js           List of areas
      town.js            Town layout
      library.js         Library layout
assets/documents/        The resume, as a PDF and as a picture
assets/images/           Menu images, and the browser tab icon
assets/images/popup/     Frame, button and letter paper for the pop-ups
assets/images/skills/    Portrait, language icons and level bars
assets/images/game/      Game images and portraits
lib/phaser/              The Phaser library and its licence
Sprites/                 Source sprite sheets. The site does not load them
  replaced-originals/    Pictures that are no longer used
```

## Not built yet

- Terence, in the library, has one question to answer.
- `config.js` still has a sample tagline. It is not shown, but screen readers read it out.
- Terence's portrait is still temporary art.
- There is no sound.
- The site has not been published.
