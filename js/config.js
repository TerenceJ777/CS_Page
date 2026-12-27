// Everything you are likely to change lives in this file.

export const config = {
  title: "Terence's Portfolio",
  tagline: "Developer & Designer",

  // false because the sign picture already has the title drawn on it. Screen
  // readers still read out the title and tagline. Set to true for a blank sign.
  showTitleText: false,

  // true keeps pixel art sharp when scaled up. Set to false for photos.
  pixelArt: true,

  // To swap an image, either overwrite the file in assets/images/ using the
  // same name, or add a new file and change its path here. PNG and JPG both
  // work. Use PNG where the image needs transparency.
  images: {
    menuBackground: "assets/images/menu-background.png", // any size, fills the screen
    sign: "assets/images/sign.png",                      // 440 x 187, transparent
    button: "assets/images/button.png",                  // 136 x 58, transparent
    gameMenuButton: "assets/images/button-menu.png",     // 66 x 27, transparent
    cloud: "assets/images/cloud.png",                    // any shape, transparent
    closeButton: "assets/images/close-button.png",       // square, transparent
    // Square. The outer quarter on each side is the frame, which keeps its
    // thickness while the middle stretches to fit the words.
    dialogueBox: "assets/images/dialogue-box.png",
    creditLogo: "assets/images/concernedape-logo.png",   // 126 x 103, transparent, always smooth

    // Pop-ups
    popupFrame: "assets/images/popup/frame.png",         // 24 x 24, the middle third is stretched
    popupButton: "assets/images/popup/button.png",       // 15 x 15, the middle third is stretched
    letterPaper: "assets/images/popup/letter-paper.png", // the shape of a page, transparent
    levelEmpty: "assets/images/skills/level-empty.png",  // 102 x 10, transparent
    levelFull: "assets/images/skills/level-full.png",    // 102 x 10, transparent
    levelNumbers: "assets/images/skills/level-numbers.png", // 0 to 10 in a row, 12 x 9 each
  },

  // Credit for the art, in the bottom right corner of the menu. Clicking it
  // opens the link in a new tab. \n starts a new line.
  credit: {
    text: "Art from Stardew Valley,\nmade by ConcernedApe",
    link: "https://www.stardewvalley.net/",
  },

  // Menu buttons, in order. "screen" is a name from the list in js/main.js.
  // Use "popup" instead of "screen" to slide up a pop-up. "popup" is a name from
  // the list in js/screens/menu.js.
  // image gives one button its own picture (136 x 58), and showLabel: false
  // hides the label because that picture already contains the words. A button
  // without an image shows its label on the blank "button" picture above.
  menuButtons: [
    {
      label: "Play",
      screen: "game",
      image: "assets/images/button-play.png",
      showLabel: false,
    },
    {
      label: "Skills",
      popup: "skills",
      image: "assets/images/button-skills.png",
      showLabel: false,
    },
    {
      label: "Resume",
      popup: "resume",
      image: "assets/images/button-resume.png",
      showLabel: false,
    },
  ],

  // The Skills pop-up. "level" is a whole number from 0 to 10. Icons are
  // 16 x 16, and the picture of the person is 38 x 52 with its frame.
  skills: {
    person: {
      name: "Terence",
      role: "CS Student",
      picture: "assets/images/skills/portrait.png",
    },
    languages: [
      { name: "Java", icon: "assets/images/skills/java.png", level: 8 },
      { name: "Python", icon: "assets/images/skills/python.png", level: 8 },
      { name: "JavaScript", icon: "assets/images/skills/javascript.png", level: 7 },
      { name: "C / C++", icon: "assets/images/skills/cpp.png", level: 7 },
      { name: "C#", icon: "assets/images/skills/csharp.png", level: 6 },
      { name: "HTML / CSS", icon: "assets/images/skills/html-css.png", level: 7 },
      { name: "SQL", icon: "assets/images/skills/sql.png", level: 6 },
      { name: "ARM Assembly", icon: "assets/images/skills/assembly.png", level: 4 },
    ],
    // Lists along the bottom
    others: [
      { title: "Frameworks", items: ["React", "Node.js", "Express.js", "MongoDB", "Unity"] },
      { title: "Tools", items: ["Git", "GitHub", "NPM", "Docker", "Excel", "Photoshop"] },
    ],
  },

  // The Resume pop-up shows pictures of the pages, in order. After changing the
  // PDF, make the pictures again: see "Replace the resume" in docs/how-to.md.
  resume: {
    pdf: "assets/documents/Terence_Jiang___CS_Resume.pdf",
    pages: ["assets/documents/Terence_Jiang___CS_Resume.png"],
    // Read out by screen readers in place of the first page
    description: "Picture of Terence Jiang's resume. Use “Open PDF” for a version with text and links.",
  },

  // Pictures used in the playable part. Swap them the same way as above.
  // Each is scaled to the size set in js/game/areas/, so any resolution works
  // as long as the shape (width to height) stays the same.
  gameImages: {
    town: "assets/images/game/town-background.png",             // 640 x 400
    library: "assets/images/game/library.png",                  // 112 x 152, transparent
    libraryInterior: "assets/images/game/library-interior.png", // 320 x 224
    tree: "assets/images/game/tree.png",                        // 48 x 96, transparent
    bookshelf: "assets/images/game/bookshelf.png",              // 48 x 47, transparent
    desk: "assets/images/game/desk.png",                        // 64 x 40, transparent
    terence: "assets/images/game/terence.png",                  // 16 x 32, transparent
  },

  // Faces shown in conversations. Square, any size. Each name matches a
  // character in js/dialogue.js.
  portraits: {
    terence: "assets/images/game/terence-portrait.png",
  },

  // The character is a sprite sheet: one picture holding a grid of frames.
  // Each row is a direction, and each column is a step of the walk.
  character: {
    image: "assets/images/game/character.png",
    frameWidth: 16, // size of one frame in the picture
    frameHeight: 32,
    framesPerRow: 4,
    rows: ["down", "left", "right", "up"], // top row first
    height: 32, // how tall the character appears in the game
    speed: 90,
  },
};
