# le.map

**The lab, as a map.** A progressive ring map drawn from
[`le.plot`](https://james-gibson.github.io/le.plot/) and the lab's own
repositories. Twenty-seven rows sit around a circle; twenty-nine claims between them
are chords, because the lab depends on itself more than it depends on anything
else.

[**Live demo →**](https://james-gibson.github.io/le.map/)

**Agent index:** [le.map/llms.txt](https://james-gibson.github.io/le.map/llms.txt)

![le.map with all six layers live](./screenshot.png)

## How it works

Six layers, grouped by the plot's own three groups:

| Group | Layers | What sits there |
| --- | --- | --- |
| Deployments | Sites · Seeds | `le.gume`, `le.gume-shell`, `le.plot`, `le.ad`, `le.cogs`, `hweat-penny`; `le.go`, `that-train-dashboard`, `le.railhead`, `isotope-pinbaal` |
| The lab | Control · Probes · Trust | `lezz.go`, `ocd-smoke-alarm`, `adhd`, `fire-marshall`, `wan-ingress`; `lezz.sea`, `le.roy`; `isotope`, `local-time`, `isotope-baml`, `zaphod`, `pickled-onions`, `lab-safety` |
| Reading & writing | Index | `synapse`, `qdrant-kb`, `cocoindex`, `skillz` |

Turn a layer on and its cards and chords appear. Hidden layers stay as dashed
blueprints on the ring, so the shape is visible before it is revealed. `Replay`
rebuilds the circle clockwise, one layer at a time. `All`, `Lab` and `None` are
presets.

- **A circle, not a column.** The ring keeps the dense, self-referential edges
  readable: `isotope` receives from the monitor, the lights, the orchestrator,
  the Gherkin workspace, the safety register, the desk seed, the WAN front, the
  skill store, the burned fixture and the BAML port. The ring is why that hub is
  legible instead of a hairball.
- **The wider ring.** Besides the plot's rows, the map draws the repositories
  the lab has grown since: `wan-ingress`, `skillz`, `zaphod`, `le.cogs`,
  `isotope-pinbaal` and `isotope-baml`.
- **Two ways to read a line.** Six claims carry an always-on verb. Hover a line,
  or hover/select a node, and the rest of its verbs appear. The inspector lists
  the full verb for every connection.
- **Surface, not fake health.** Green is *published* (a live origin), blue is
  *source* (a repository), amber is *local only*, rose is *proposal*. There is no
  synthetic p95 or request rate on this map.
- **Every row is checkable.** Each inspector opens with the entity, kind,
  language, ports, date and real note. Rows from `le.plot` link to their page on
  the plot; direct rows link to their live site or repository. `Source · le.plot`
  in the panel and the `le.plot ↗` chip in the toolbar go to the whole plot.

## The source material

[`src/data/topology.js`](src/data/topology.js) is transcribed from:

- [`le.plot`](https://github.com/james-gibson/le.plot) at `f9057ae` —
  `src/lib/plot.ts` and `RELATIONS`: **20 rows**, plus `le.plot` itself.
- Six direct repositories: [`wan-ingress`](https://github.com/james-gibson/wan-ingress),
  [`skillz`](https://github.com/james-gibson/skillz),
  [`zaphod`](https://github.com/james-gibson/zaphod),
  [`le.cogs`](https://github.com/james-gibson/le.cogs),
  [`isotope-pinbaal`](https://github.com/james-gibson/isotope-pinbaal) and
  [`isotope-baml`](https://github.com/james-gibson/isotope-baml).

That is **27 rows and 29 claims**. The direct claims come from their records:
`wan-ingress` validates its declaration with `isotope`; `ocd-smoke-alarm` probes
the WAN front; `skillz` installs and doctors it; `zaphod` validates
its isotope set with `isotope`; `isotope-baml` ports the lattice from it. The
seed cuts, the railhead/local-time chain and the rest come from `le.plot`.

Status is derived from the row's own surface: `live` → published, `repo` →
source, `localOnly` → local, and `status: 'proposal'` wins. Nothing is invented;
`le.plot` and the repositories remain the source of truth.

The ring geometry is computed from the record: nodes are placed at
`360 / 27` intervals around an ellipse, and every edge is a quadratic chord
pulled toward the centre. Adding a row means adding an object, not moving
pixels.

## Develop

```sh
npm install
npm run dev     # http://localhost:5173/le.map/
npm run lint
npm run build
npm run preview # http://localhost:4173/le.map/
```

The Vite `base` is `/le.map/` so the production build can live at
`https://james-gibson.github.io/le.map/`.

## Deploy

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
builds on every push to `main` and publishes `dist/` with GitHub Pages. Set the
repository's **Pages → Source** to **GitHub Actions**.

CI installs with `--ignore-scripts`; the seed's local-only postinstall reporter
is not available on an ephemeral runner.

---

Scaffolded from `kavyn-seed` (Vite + React 19 + Tailwind CSS v4 + Motion). The
map is hand-built SVG, CSS and React — no canvas, no charting library. Content
and claims are from `le.plot` and the repositories above.
