# Glimmerwild — The Lantern Keeper

An offline fantasy creature RPG. Open `index.html` in a browser to play. All game code, pixel art and sound are included.

Move with WASD or the arrow keys. Space interacts, Enter opens the menu and F toggles full screen. On-screen controls support touch.

Connect a PlayStation or Xbox controller and press a button in the focused game. Use the left stick or D-pad to move, Cross or A to interact, Circle or B to go back, and Options or Menu to pause. Requires a browser that reports a standard gamepad mapping.

## Publishing

Use GitHub Pages with the root of the main branch as the publishing source. The homepage is the complete game. To update it, replace `index.html` with the tested HTML build, update the changelog and push to main.

Progress is stored in the browser separately for each build. Increment buildVersion for each release so its first launch starts a fresh game. A hosted copy uses its own browser storage and will not automatically inherit progress from a downloaded copy.
