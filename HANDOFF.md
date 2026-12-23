# Codex handoff for secret-wars-bw

## Publication status

The [public GitHub repository](https://github.com/shinpaydoodles/secret-wars-bw) is connected to the Vercel project `secret-wars-bw` under `shinpays-projects`. The [live atlas](https://secret-wars-bw.vercel.app/) runs from `main`. Vercel uses the Other preset, the repository root, an empty build command and `dist` as the output directory.

Before working, read AGENTS.md and README.md. Check `git status -sb`, `git log -2 --oneline` and `git remote -v`. Check for upstream changes before pushing to production.

## Current atlas

The current Three.js atlas has 41 map locations, miniature exteriors, 41 rotatable cutaway interiors and 164 inspection views. Each room includes a feature, a resident and a prop. Residents are static models. Several rooms share architectural patterns. The current site does not implement free walking.

## Verification on 23 December 2026

The production files matched all 13 files in `dist/` at commit `e7045f3`. Local and live browser checks covered hardware WebGL 2 on Windows and the software fallback in a mobile Chromium viewport. All 41 rooms constructed with four inspection targets each. Browser tests covered font loading, location and comic searches, the empty state, Doomstadt and its three details, New Attilan in Manhattan, and returning to the globe.

Local checks also covered label and terrain selection, selecting the sentry on the model, rotation, pinch zoom, zoom buttons, reset, guide, labels and the sound toggle. Physical iPhone testing remains open.
