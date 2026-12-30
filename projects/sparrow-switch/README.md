# Sparrow Switch

Take a tiny sparrow across a row of windblown branches without missing breakfast.

## How to play

Reach the nest on branch 9. Pick up every gold seed and skip the thorny branches. Hop one branch, skip two or soar three before your wings tire.

Use the on-screen buttons or their number keys. Undo takes back one decision. Restart resets the current stage. Finish all three stages for the final scene and choose Replay to begin again.

## Credits and AI disclosure

OpenAI Codex generated the game concept, JavaScript model, interface, original SVG drawings, writing and tests for Ayush Ojha. The browser interface uses a shared in-house layout and history controls. The game runs silently without external requests, analytics or third-party game assets.



## Development

Made for [Ultimate AI-Powered Game Jam #10](https://itch.io/jam/ultimate-ai-powered-game-jam-10). Serve the project folder with `python -m http.server` and open the local address. Run `node --test rules.test.mjs` from this folder. The browser check in `test/flow_sparrow_switch.py` also covers touch, keyboard, undo, restart and replay.
