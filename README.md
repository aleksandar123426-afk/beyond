# BEYOND

Explore the Solar System, rotate NASA spacecraft, and see how a clock near a black hole compares with one far away. BEYOND is an interactive guide to astronomy with **104 articles in English and Serbian**. English is the default language.

## Run locally

You need Node.js 22 or 24, npm, and a browser with WebGL 2 enabled.

```sh
git clone https://github.com/aleksandar123426-afk/beyond.git
cd beyond
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). If that port is busy, use the address Next.js prints in the terminal.

## Explore

- **Solar System** — Select a planet or moon to follow it. Switch between overview and true scale, compare diameters, or change the simulation speed in days per second. Use the object list to select bodies that appear smaller than a pixel.
- **NASA** — Browse the mission timeline, inspect 11 interactive exhibits, and open [NASA’s Astronomy Picture of the Day](https://science.nasa.gov/apod/).
- **Black Holes and Multiverse** — Approach a simulated event horizon, compare clocks, or rotate a projection of a four-dimensional cube.
- **Space Mysteries and Classified Archives** — Examine observations, hypotheses, and disputed claims alongside their sources. Archive photographs provide context. Each status label applies to the claim described in the article.
- **Extraterrestrial Life and Beyond Reality** — Explore a schematic map of candidate worlds, adjust the Drake equation, and take a final trip through cosmic scales.

The menu also includes the quiz, distance and age calculators, favorites, reading history, and graphics settings.

| Control | Action |
| --- | --- |
| Drag | Rotate a 3D view |
| Scroll or pinch | Zoom in a 3D view |
| `/` | Search |
| `C` | Toggle cinematic mode |
| `Esc` | Close a panel or go back one level |
| EN / SR | Switch between English and Serbian in Latin script |
| Sound control | Start or mute audio. Adjust volume in Settings. |

Your browser stores favorites, reading history, and language preferences for each site address and port.

## Build and deploy

```sh
npm run check
npm run build
python3 serve.py
```

The build creates an `out/` directory that Git ignores. To deploy, serve its contents from the root of a static web host. The application uses root-relative asset paths.

The optional Python 3 server opens [localhost:3187](http://localhost:3187/) or another available port. On macOS, you can also double-click **Start BEYOND.command** after building. Press Control+C in the terminal to stop the server.

The local server can serve the articles, models, textures, and audio offline. External references and the daily NASA feature require internet access. The feature requests the latest post when opened and refreshes hourly while the panel is open.

## How to interpret the simulations

The Solar System uses circular orbits, mean distances, and approximate periods. Initial positions are chosen for visibility. True scale preserves relative diameters and orbital distances. The simulator does not predict positions for a specific date. Axial rotation, the asteroid belt, and the final camera journey are illustrative.

The black hole shader approximates light bending and Doppler brightening. The clock uses the Schwarzschild relation Δτ = Δt √(1 − Rₛ/r) for a stationary observer outside the horizon. The fictional journey beyond the horizon is labeled as speculation.

The habitability map uses schematic positions and artistic surfaces. The Drake calculator shows how assumptions affect an estimate. Neither establishes the presence of life beyond Earth.

## Technology and credits

Built with Next.js, TypeScript, React Three Fiber, Drei, Three.js, and custom GLSL shaders. Each article links to its own sources.

- [NASA model credits and adaptations](public/models/credits.txt) describe the lunar module used for Apollo 11, shared Voyager geometry, illustrative SLS and Orion colors, and approximate Shuttle engine placement. BEYOND is an independent educational project.
- [Solar System Scope](https://www.solarsystemscope.com/textures/) provides planet, cloud, and ring maps under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The project resizes and compresses the maps and adjusts colors while rendering.
- The [Pluto map](https://science.nasa.gov/resource/pluto-global-color-map/) comes from NASA, Johns Hopkins APL, and SwRI.
- The nebula background and ambient music were generated for BEYOND. Web Audio adds interface sounds and varies the soundscape by section. The fonts are Manrope and Space Grotesk.
