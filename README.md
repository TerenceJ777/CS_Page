# Portfolio

A personal portfolio site with a small playable town. Work in progress; this README is temporary.

## Run it locally

You need [Python 3](https://www.python.org/downloads/) and a web browser. There is nothing to install or build.

1. Open a terminal in this folder (the one containing `index.html`).
2. Start a local server:

   ```
   python3 -m http.server
   ```

   On Windows, use `py -m http.server` if `python3` is not found.
3. Open <http://localhost:8000> in your browser.
4. Press `Ctrl+C` in the terminal to stop the server.

After changing a file, press `Cmd+Shift+R` on Mac, or `Ctrl+Shift+R` on Windows and Linux, to see the change. A normal refresh can keep showing the old version, because the browser saves copies of the files. The site always opens on the menu, so refreshing takes you back there.

## Controls

| Action | Input |
| --- | --- |
| Move | Arrow keys, WASD, or press and hold where you want to go |
| Enter a building | Walk into its doorway |
| Leave a building | Walk onto the doormat |
| Talk to someone | Walk up to them, then press `E` or tap the prompt |
| Choose what to say | Click or tap an option, or use the arrow keys and `Enter` |
| Close the skills or the resume | The X button or `Esc` |
| Close a conversation | The goodbye option or `Esc` |
| Return to the menu | `Esc` (when nothing is open) or the Menu button |

## Troubleshooting

- **Blank page:** open the site through the `http://localhost:8000` address. Opening `index.html` directly does not work, because browsers block the site's scripts from loading that way.
- **"Address already in use":** another program is using port 8000. Run `python3 -m http.server 8080` and open <http://localhost:8080> instead.
- **An old image or change still shows:** do a hard refresh with `Cmd+Shift+R` on Mac or `Ctrl+Shift+R` on Windows and Linux.
