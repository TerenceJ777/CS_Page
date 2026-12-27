import * as Phaser from "../../lib/phaser/phaser.esm.min.js";
import { config } from "../config.js";
import { firstArea } from "./areas/index.js";
import { createWalkAnimations } from "./player.js";

// Loads every picture once, then puts the player in the first area.
export class LoadingScene extends Phaser.Scene {
  constructor() {
    super("loading");
  }

  preload() {
    this.load.on("loaderror", (file) => {
      console.warn(`Game image "${file.key}" could not be loaded from ${file.src}`);
    });
    for (const [name, path] of Object.entries(config.gameImages)) {
      this.load.image(name, path);
    }
    const { image, frameWidth, frameHeight } = config.character;
    this.load.spritesheet("character", image, { frameWidth, frameHeight });
  }

  create() {
    createWalkAnimations(this);
    this.scene.start("area", { areaId: firstArea });
  }
}
