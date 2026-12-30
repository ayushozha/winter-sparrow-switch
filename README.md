# Sparrow Switch

Take a tiny sparrow across a row of windblown branches without missing breakfast.

[Open Sparrow Switch](https://winterlabs.srv1165436.hstgr.cloud/sparrow-switch/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/sparrow-switch/watch.html) · [Read the project notes](projects/sparrow-switch/README.md)

[![Sparrow Switch film poster](projects/sparrow-switch/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/sparrow-switch/watch.html)

Built for [Ultimate AI-Powered Game Jam #10](https://itch.io/jam/ultimate-ai-powered-game-jam-10). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/sparrow-switch/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/sparrow-switch/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py sparrow-switch
```

To test the hosted app and film playback, run `python test/flows.py sparrow-switch --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/sparrow-switch/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/ad5bc3c48e0d0347a659bdb07f3933bc47f9aaeb/projects/sparrow-switch/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/ad5bc3c48e0d0347a659bdb07f3933bc47f9aaeb/motion/sparrow-switch) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/sparrow-switch.mp4). The film’s SHA-256 digest is `5df4e56a29ab73fdcde010fb7399d3777631e4550ee3d96b9750624feb8e0460`.
