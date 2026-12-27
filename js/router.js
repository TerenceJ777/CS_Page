// Shows one screen at a time, chosen by the address: "#game" shows "game".
// This makes the browser's back button work.

export function startRouter(root, screens, defaultScreen) {
  let cleanUp;
  let firstScreen = true;

  function show() {
    const requested = location.hash.slice(1);
    const name = Object.hasOwn(screens, requested) ? requested : defaultScreen;

    cleanUp?.();
    root.replaceChildren();
    root.dataset.screen = name;
    // A screen may return a function that runs when the player leaves it.
    cleanUp = screens[name](root);

    // Move keyboard focus to the new screen, but not on first page load.
    if (!firstScreen) root.querySelector("[data-autofocus], a, button")?.focus();
    firstScreen = false;
  }

  window.addEventListener("hashchange", show);
  window.addEventListener("keydown", (event) => {
    // An open pop-up closes first, without leaving the screen behind it.
    if (document.querySelector("dialog[open]")) return;
    if (event.key === "Escape" && root.dataset.screen !== defaultScreen) {
      location.hash = defaultScreen;
    }
  });

  // Browsers remember addresses such as "#portfolio". Remove that part when the
  // page loads, so that the site always starts on the default screen.
  history.replaceState(null, "", location.pathname + location.search);
  show();
}
