import * as Phaser from "../../lib/phaser/phaser.esm.min.js";
import { areas } from "./areas/index.js";
import { createPlayer } from "./player.js";

const FADE_MS = 250;

// Builds and runs any area described in js/game/areas/. Going through a door
// restarts this scene with a different area.
export class AreaScene extends Phaser.Scene {
  constructor() {
    super("area");
  }

  create({ areaId, cameFrom, arriveAt }) {
    this.areaId = areaId;
    this.area = areas[areaId];
    this.leaving = false;
    this.talking = false;
    this.nearbyNpc = null;
    const { area } = this;

    this.add
      .image(0, 0, area.background)
      .setOrigin(0)
      .setDisplaySize(area.width, area.height)
      .setDepth(-1);

    const { walkable } = area;
    this.physics.world.setBounds(walkable.x, walkable.y, walkable.width, walkable.height);

    const cameOutOf = area.buildings.find((building) => building.leadsTo === cameFrom);
    const outsideDoor = cameOutOf && { x: cameOutOf.x, y: cameOutOf.y + 10, facing: "down" };
    this.player = createPlayer(this, arriveAt ?? outsideDoor ?? area.start);

    area.objects.forEach((object) => this.addObject(object));
    area.buildings.forEach((building) => this.addBuilding(building));
    area.npcs.forEach((npc) => this.addObject(npc));
    area.exits.forEach((exit) => this.addDoor(exit, exit.leadsTo, exit.arriveAt));

    this.talkKey = this.input.keyboard.addKey("E");
    this.game.events.on("interact", this.talk, this);
    this.events.once("shutdown", () => this.game.events.off("interact", this.talk, this));

    this.setUpCamera();
    this.game.events.emit("enter-area", area.name);
    this.game.events.emit("near-npc", null);
  }

  update() {
    // Read on every frame, so a press made during a conversation is not saved
    // up and used after it.
    const talkPressed = Phaser.Input.Keyboard.JustDown(this.talkKey);
    if (this.leaving || this.talking) return;

    this.player.update();
    this.findNearbyNpc();
    if (talkPressed) this.talk();
  }

  findNearbyNpc() {
    const { x, y } = this.player.sprite;
    const distanceTo = (npc) => Math.hypot(npc.x - x, npc.y - y);
    const [nearest = null] = this.area.npcs
      .filter((npc) => distanceTo(npc) <= npc.talkDistance)
      .sort((a, b) => distanceTo(a) - distanceTo(b));

    if (nearest === this.nearbyNpc) return;
    this.nearbyNpc = nearest;
    this.game.events.emit("near-npc", nearest);
  }

  // The player stands still until the page says the conversation is over.
  talk() {
    if (!this.nearbyNpc || this.leaving || this.talking) return;
    this.talking = true;
    this.player.stop();
    this.game.events.emit("talk", this.nearbyNpc, () => { this.talking = false; });
  }

  addObject(object) {
    this.addPicture(object);
    const { x, y, solid } = object;
    if (solid) {
      this.addSolid({
        x: x - solid.width / 2,
        y: y - solid.height,
        width: solid.width,
        height: solid.height,
      });
    }
  }

  // A building is solid on both sides of its doorway, which is at the bottom
  // centre. Stepping into the doorway takes the player inside.
  addBuilding(building) {
    this.addPicture(building);
    if (building.roofHeight) this.addRoof(building);
    const { x, y, solid, doorWidth, leadsTo } = building;
    const top = y - solid.height;
    const sideWidth = (solid.width - doorWidth) / 2;
    this.addSolid({ x: x - solid.width / 2, y: top, width: sideWidth, height: solid.height });
    this.addSolid({ x: x + doorWidth / 2, y: top, width: sideWidth, height: solid.height });
    this.addDoor({ x: x - doorWidth / 2, y: top, width: doorWidth, height: solid.height - 8 }, leadsTo);
  }

  // Things lower on the screen are drawn in front. Sorting by the top of the
  // solid part keeps the player visible while standing in a doorway.
  addPicture({ image, x, y, width, height, solid }) {
    return this.add
      .image(x, y, image)
      .setOrigin(0.5, 1)
      .setDisplaySize(width, height)
      .setDepth(solid ? y - solid.height + 1 : 0);
  }

  // The roof is wider than the walls. Drawing it a second time, in front of
  // everyone who is not below the building, hides a player who walks beside or
  // behind the house. The doorway is lower than the roof, so it stays visible.
  addRoof(building) {
    const { y, height, roofHeight } = building;
    const roof = this.addPicture(building).setDepth(y);
    roof.setCrop(0, 0, roof.width, roof.height * (roofHeight / height));
  }

  addSolid(box) {
    this.physics.add.collider(this.player.sprite, this.addZone(box));
  }

  addDoor(box, leadsTo, arriveAt) {
    this.physics.add.overlap(
      this.player.sprite,
      this.addZone(box),
      () => this.goTo(leadsTo, arriveAt),
    );
  }

  addZone({ x, y, width, height }) {
    const zone = this.add.zone(x + width / 2, y + height / 2, width, height);
    this.physics.add.existing(zone, true);
    return zone;
  }

  goTo(areaId, arriveAt) {
    if (this.leaving) return;
    this.leaving = true;
    this.player.stop();
    this.cameras.main.once("camerafadeoutcomplete", () => {
      this.scene.restart({ areaId, cameFrom: this.areaId, arriveAt });
    });
    this.cameras.main.fadeOut(FADE_MS);
  }

  setUpCamera() {
    const camera = this.cameras.main;
    camera.setBackgroundColor(this.area.surroundings);
    camera.startFollow(this.player.sprite, true);
    camera.fadeIn(FADE_MS);

    this.fitCamera();
    this.scale.on("resize", this.fitCamera, this);
    this.events.once("shutdown", () => this.scale.off("resize", this.fitCamera, this));
  }

  // Zooms in by a whole number, which keeps pixel art even. The camera stays
  // inside the area, or centres the area when it is smaller than the screen.
  fitCamera() {
    const camera = this.cameras.main;
    const { width: screenWidth, height: screenHeight } = this.scale;
    const zoom = Math.max(2, Math.round(Math.max(screenWidth, screenHeight) / 400));
    const width = Math.max(this.area.width, screenWidth / zoom);
    const height = Math.max(this.area.height, screenHeight / zoom);

    camera.setZoom(zoom);
    camera.setBounds(
      (this.area.width - width) / 2,
      (this.area.height - height) / 2,
      width,
      height,
    );
  }
}
