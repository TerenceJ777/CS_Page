import { config } from "../config.js";

const { character } = config;

// The character only bumps into things with their feet, so their head can
// overlap whatever is behind them.
const FEET = { width: 10, height: 6 };

// How close the character gets to a held mouse or finger before stopping.
const POINTER_STOP_DISTANCE = 4;

export function createWalkAnimations(scene) {
  character.rows.forEach((direction, row) => {
    const start = row * character.framesPerRow;
    scene.anims.create({
      key: `walk-${direction}`,
      frames: scene.anims.generateFrameNumbers("character", {
        start,
        end: start + character.framesPerRow - 1,
      }),
      frameRate: 8,
      repeat: -1,
    });
  });
}

// Adds the character with their feet at x, y.
export function createPlayer(scene, { x, y, facing }) {
  const sprite = scene.physics.add.sprite(x, y, "character").setOrigin(0.5, 1);
  const scale = character.height / character.frameHeight;
  sprite.setScale(scale);

  // The body is measured in picture pixels, so undo the scale.
  const width = FEET.width / scale;
  const height = FEET.height / scale;
  sprite.body.setSize(width, height, false);
  sprite.body.setOffset((character.frameWidth - width) / 2, character.frameHeight - height);
  sprite.setCollideWorldBounds(true);

  const keys = scene.input.keyboard.addKeys("UP,DOWN,LEFT,RIGHT,W,A,S,D");
  let direction = facing;

  function stop() {
    sprite.setVelocity(0, 0);
    sprite.anims.stop();
    sprite.setFrame(character.rows.indexOf(direction) * character.framesPerRow);
  }

  function update() {
    sprite.setDepth(sprite.y);

    const move = readKeys(keys) ?? readPointer(scene, sprite);
    if (!move) return stop();

    const length = Math.hypot(move.x, move.y);
    sprite.setVelocity(
      (move.x / length) * character.speed,
      (move.y / length) * character.speed,
    );
    direction = directionOf(move);
    sprite.anims.play(`walk-${direction}`, true);
  }

  stop();
  sprite.setDepth(y);
  return { sprite, update, stop };
}

function readKeys(keys) {
  const x = (keys.RIGHT.isDown || keys.D.isDown) - (keys.LEFT.isDown || keys.A.isDown);
  const y = (keys.DOWN.isDown || keys.S.isDown) - (keys.UP.isDown || keys.W.isDown);
  return x || y ? { x, y } : null;
}

function readPointer(scene, sprite) {
  const pointer = scene.input.activePointer;
  // Ignore presses on buttons and boxes that sit on top of the game.
  const startedOnGame = pointer.downElement === scene.game.canvas;
  if (!pointer.isDown || !startedOnGame) return null;
  const target = pointer.positionToCamera(scene.cameras.main);
  const move = { x: target.x - sprite.x, y: target.y - sprite.y };
  return Math.hypot(move.x, move.y) > POINTER_STOP_DISTANCE ? move : null;
}

function directionOf({ x, y }) {
  if (Math.abs(x) > Math.abs(y)) return x > 0 ? "right" : "left";
  return y > 0 ? "down" : "up";
}
