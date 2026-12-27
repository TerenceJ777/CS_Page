import { config } from "./config.js";

// Turns a path into a CSS url(). The address is made absolute so that it does
// not depend on which stylesheet uses it.
export function cssUrl(path) {
  return `url("${new URL(path, document.baseURI).href}")`;
}

// Makes each entry in config.images available to CSS as --img-<name>.
export function applyImages() {
  const root = document.documentElement;
  for (const [name, path] of Object.entries(config.images)) {
    root.style.setProperty(`--img-${name}`, cssUrl(path));
    warnIfMissing(name, path);
  }
  root.style.setProperty("--image-rendering", config.pixelArt ? "pixelated" : "auto");
}

function warnIfMissing(name, path) {
  const image = new Image();
  image.onerror = () => console.warn(`Image "${name}" could not be loaded from ${path}`);
  image.src = path;
}
