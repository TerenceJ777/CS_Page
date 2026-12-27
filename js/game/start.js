import * as Phaser from "../../lib/phaser/phaser.esm.min.js";
import { config } from "../config.js";
import { AreaScene } from "./area-scene.js";
import { LoadingScene } from "./loading-scene.js";

// Starts the game inside the given element. The listeners tell the page about:
//   "enter-area" (name)          the player arrived somewhere
//   "near-npc"   (npc or null)   someone came into reach, or nobody is
//   "talk"       (npc, onClose)  a conversation starts; call onClose to end it
// The page can send "interact" to the game, which does the same as pressing E.
export function startGame(parent, listeners) {
  const game = new Phaser.Game({
    parent,
    pixelArt: config.pixelArt,
    transparent: true,
    banner: false,
    audio: { noAudio: true }, // remove this line when adding sound
    scale: { mode: Phaser.Scale.RESIZE },
    physics: { default: "arcade" },
    scene: [LoadingScene, AreaScene],
  });
  for (const [name, listener] of Object.entries(listeners)) {
    game.events.on(name, listener);
  }
  return game;
}
