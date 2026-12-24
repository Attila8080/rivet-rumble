# Rivet Rumble

**Play it: https://attila8080.github.io/rivet-rumble/**

Build a fighting mech, send it into the arena, and spend the winnings on better parts. Your mech fights on its own, and you get a few orders per fight.

It runs in a browser on phones and computers, installs to the Home Screen, and works offline.

## Files

- The top folder is the finished web app. GitHub Pages serves it from the `main` branch, root folder.
- `source/game/` holds the game: `sim.js` (parts, rivals and fight rules), `gfx.js` (3D models, arena and sound), `ui.js` (screens and saving) and `head.html` (page and styles).
- After changing anything in `source/`, run `sh source/build.sh` to rebuild the web app.

three.js is under the MIT licence. The Bowlby One and Barlow fonts are under the SIL Open Font License. Their licence files are in `lib/` and `fonts/`.
