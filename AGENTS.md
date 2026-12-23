# Working on Battleworld

Read README.md for the comic setting and controls. Read HANDOFF.md for the current state and pending publication.

## Source and runtime

- Edit the files under `dist/` directly. This directory contains the maintained source and deployable site. Do not clean it as generated output.
- Serve the directory over HTTP. On Windows use `py -m http.server 8080 --directory dist` from the project root. Alternatively use `npx serve dist`. There is no build or dependency installation step.
- Keep Three.js, simplex-noise, local fonts and their notices together. Preserve the software renderer when changing geometry or camera behavior.
- Map numbers are stable identifiers. Keep the records in data.js aligned with specs and jobs in rooms.js. Each location has four inspection views.
- Distinguish published comics lore from invented room details. Preserve the fan-project attribution and issue references.

## Verification

Run checks from the terminal without leaving generated tests or scripts in the repository. Check the globe, label picking, search, interior selection, zoom, mobile controls and return to map. When editing a room, inspect its three selectable details. Test WebGL 2 and the software fallback where available, and report any untested path.

Keep credentials, local settings, deployment tokens and private hosting metadata out of public commits. Check the existing remote and authenticated owner before publishing. Preserve unrelated changes.
