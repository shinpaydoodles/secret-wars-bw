# Codex handoff for secret-wars-bw

## Starting point

Open the folder containing this file as the project root. The local main branch includes the working source and README. The archive intentionally has no configured remote or account credentials. Start with `git status -sb` and `git log -2 --oneline`.

The current Three.js atlas has 41 map locations, miniature exteriors, 41 rotatable cutaway interiors and 164 inspection views. Each room includes a feature, a resident and a prop. Residents are static models. Several rooms share architectural patterns. The current site does not implement free walking.

## What was checked

The distributed web files matched the source of the last hosted version at packaging time. Geometry and descriptions were checked across all locations. The earlier browser preview used software rendering and covered Doomstadt entry, sentry picking, object inspection and exit. Hardware WebGL 2 and physical iPhone testing remain open.

## Pending publishing work

The requested public GitHub destination is `shinpaydoodles/secret-wars-bw`. The requested Vercel project is `secret-wars-bw` under `shinpays-projects`. Neither publication was verified. GitHub sign-in was interrupted. Vercel returned HTTP 403 for project creation. Check current access and project ownership before proceeding.

1. Check the authenticated GitHub account and search for the exact repository. If it exists, inspect its contents and history before connecting. Never force-push to reconcile diverging work.
2. If the repository is absent and the intended account has access, create the public repository from the project root using `gh repo create shinpaydoodles/secret-wars-bw --public --source=. --remote=origin --push`. Verify visibility and the main branch commit.
3. With authorized project creation access, import that GitHub repository into Vercel. Select the Other preset, no build command, project root at the repository root, output directory `dist`. Use main for production.
4. Confirm the production deployment is ready. Test the deployment URL, module and font loading, domain search and interior entry. Add the verified public URL to the README and GitHub About section.

## Suggested opening prompt

Read AGENTS.md, HANDOFF.md and README.md. Check the Git checkout and run the atlas locally. Verify the globe and Doomstadt interior. Continue the pending public GitHub and Vercel publication using my authorized accounts. Report verified URLs and any remaining access issues.
