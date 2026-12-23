# Battleworld · Secret Wars

An unofficial, interactive Three.js atlas of the world assembled from the remains of Marvel’s multiverse in *Secret Wars* (2015). Explore 41 map locations and open a miniature scene in each one. Each scene has a room overview, a landmark, a resident and an object to inspect.

[Explore Battleworld](https://secret-wars-bw.vercel.app/) · [Marvel’s Secret Wars reading list](https://share.marvel.com/comics/discover/508/secret-wars) · [Third-party notices](dist/licenses.txt)

## What is Battleworld?

This atlas follows Jonathan Hickman and Esad Ribić’s 2015 Marvel Comics event. The opening incursion brings Earth-616 and the Ultimate Universe, Earth-1610, together in a collision that neither can survive. Doctor Doom salvages fragments of destroyed realities and rules the resulting world as God Emperor Doom.

That premise explains why a frontier town, a kingdom modeled on ancient Egypt and a corporate future can share a planet. Each domain preserves something of the world it came from. The Thor Corps enforces imperial law across borders. At the southern frontier, the Shield separates the inhabited domains from the Deadlands, Perfection and New Xandar.

This project follows the 2015 comics continuity. The 1984 *Marvel Super Heroes Secret Wars* event and film adaptations have different settings and histories. The atlas includes story spoilers.

## First visit

1. Choose **Inside Doomstadt** on the opening screen to visit the Hall of the World Tree. Select **Imperial sentry** and **Court petitions** to see how people and objects connect to the court.
2. Use **Room view** to pull back, then **Exit interior** to see the exterior on the globe.
3. Open **Domain index** and search for Manhattan. Select **Enter interior** and focus on **New Attilan** above the two skylines.
4. Search for **Siege** to jump to the Shield. Compare the watchtower with the machine assembly bay in Perfection.

| Action | Mouse or keyboard | Touch |
| --- | --- | --- |
| Turn the planet or room | Drag | Drag with one finger |
| Zoom | Scroll or use + and − | Pinch or use + and − |
| Inspect a location | Click the terrain, label or index entry | Tap the terrain, label or index entry |
| Inspect a room detail | Click a main feature or its button | Tap a main feature or its button |
| Leave a room | Exit interior or Escape | Exit interior |
| Restore the globe | Crosshair or atlas title | Crosshair or atlas title |

The tag control hides globe labels. The waveform button toggles locally synthesized ambient sound. Audio starts off. The information button opens the guide. The index matches location names, comic titles, story text and map numbers.

## Comics and interpretation

The numbering follows the main 2015 Battleworld map, including the Shield as entry 41. These are selected starting points for readers.

| Location | Related comic | What to look for |
| --- | --- | --- |
| Doomstadt | *Secret Wars* #2 | The imperial court and its hold over the barons |
| Isle of Agamotto | *Secret Wars* #3 | What survived the final incursion |
| Kingdom of Manhattan | *Ultimate End* and *Inhumans: Attilan Rising* | Two versions of Manhattan and the Inhuman city overhead |
| Technopolis | *Armor Wars* | A population dependent on protective suits |
| Valley of Doom | *1872* | A frontier dispute over water |
| Doomgard | *Thors* | The officers who enforce Doom’s laws |
| Arcadia | *A-Force* | An island defended against incursions from above |
| The Shield | *Siege* | The defenders at the southern wall |

**What is invented?** The globe’s projection, coordinates, shorelines, architecture, room layouts, residents, objects and their short stories are artistic interpretations. The room descriptions marked “Imagined scene” are original fan writing. The title beside each scene points to related reading and does not establish that every prop appeared in that issue. The interiors are static cutaway models you can turn and magnify. There is no first-person movement or combat.

## Run locally

The complete website is in `dist/`. Its JavaScript modules, fonts and dependencies are included. No package installation, backend, API key or database is required.

From the repository root, start a local HTTP server with Python 3.

```sh
python3 -m http.server 8080 --directory dist
```

On Windows with the Python launcher, use `py -m http.server 8080 --directory dist`. Open [localhost:8080](http://localhost:8080). Opening the HTML directly with a file URL can prevent module imports. Press Ctrl+C to stop the server.

For Node.js users, `npx serve dist` also works. Open the address printed by the server.

## How it works

| File | Responsibility |
| --- | --- |
| [index.html](dist/index.html) | Responsive interface, guide, index and local font declarations |
| [atlas.js](dist/atlas.js) | Camera, picking, gestures, room transitions, search and optional Web Audio |
| [data.js](dist/data.js) | Ordered domain names, approximate coordinates, palette, story summaries and reading references |
| [terrain.js](dist/terrain.js) | Seeded terrain displacement, domain coloring, sky and atmosphere |
| [monuments.js](dist/monuments.js) | Instanced exterior architecture, vegetation and the Shield |
| [rooms.js](dist/rooms.js) | Cutaway geometry, resident descriptions, objects and inspection targets |
| [software.js](dist/software.js) | CPU triangle rendering in browsers without WebGL 2 |
| [vercel.json](vercel.json) | Static deployment settings |

The primary renderer uses Three.js 0.171.0. A software fallback draws the same geometry on a 2D canvas, with simpler lighting and potentially slower rotation. Terrain generation uses simplex-noise 4.0.3. The headings use Barlow Condensed and body text uses Inter.

## Editing and testing

Keep the order of the domain records in sync with the room specifications and resident descriptions. Map IDs are one-based. Reordering entries changes their IDs and can break special cases such as Doomstadt, Manhattan and the Shield. Label new speculative details and cite the related issue when correcting lore.

Before publishing a change, check the following.

- Rotate and zoom the globe. Select a label and the terrain underneath it.
- Search by location and comic title. Verify that an unknown term shows an empty state.
- Open an interior, inspect each of its three details, return to Room view and exit.
- Test the narrow layout, pinch gestures, label toggle, reset control and audio toggle.
- Check the browser console for failed module or font requests.

## Deployment

For Vercel, import the repository as `secret-wars-bw` with the Other framework preset. Keep the repository root as the project root, leave the build command empty and serve `dist` as the output directory. The included configuration sets the output path. Other static hosts can publish the contents of `dist/` directly.

## Attribution and use

This is an independent fan project for exploring the comics and studying browser-based 3D visualization. It is unaffiliated with Marvel or Disney. Marvel character names, settings, story elements and associated marks belong to their respective rights holders. No official comic scans, character art or soundtrack recordings are included.

Third-party software and fonts retain their own licenses in [dist/licenses.txt](dist/licenses.txt). Public visibility does not grant a license to Marvel material. No additional open-source license is specified for the original project code.
