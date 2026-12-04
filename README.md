# le.map

**The lab, as a map.** A progressive ring map drawn from
[`le.plot`](https://james-gibson.github.io/le.plot/) — the lab's systems as
records. Sixteen rows sit around a circle; the claims between them are chords,
because the lab depends on itself more than it depends on anything else.

[**Live demo →**](https://james-gibson.github.io/le.map/)

![le.map with all five layers live](./screenshot.png)

## How it works

Five layers, grouped by the plot's own three groups:

| Group | Layers | What sits there |
| --- | --- | --- |
| Deployments | Sites | `le.gume`, `le.gume-shell`, `le.plot`, `le.ad` |
| The lab | Control · Probes · Trust | `lezz.go`, `ocd-smoke-alarm`, `adhd`, `fire-marshall`, `lezz.sea`, `le.roy`, `pickled-onions`, `isotope`, `lab-safety` |
| Reading & writing | Index | `synapse`, `qdrant-kb`, `cocoindex` |

Turn a layer on and its cards and chords appear. Hidden layers stay as dashed
blueprints on the ring, so the shape is visible before it is revealed. `Replay`
rebuilds the circle clockwise, one layer at a time. `All`, `Lab` and `None` are
presets.

- **A circle, not a column.** The ring keeps the dense, self-referential edges
  readable: `isotope` receives from the monitor, the lights, the orchestrator,
  the Gherkin workspace, the safety register and the desk seed; the fire marshal
  reads the code graph; the claim tool points back at the installer.
- **Two ways to read a line.** Six claims carry an always-on verb. Hover a line,
  or hover/select a node, and the rest of its verbs appear. The inspector lists
  the full verb for every connection.
- **Surface, not fake health.** Green is *published* (a live origin), blue is
  *source* (a repository), amber is *local only*, rose is *proposal*. There is no
  synthetic p95 or request rate on this map.
- **Every row is checkable.** Each inspector opens with the entity, kind,
  language, ports, date and real note, then links to the row's page on
  `le.plot` (or to the plot itself) and to its live site or source. `Source · le.plot` in the panel and
  the `le.plot ↗` chip in the toolbar go to the whole plot.

## The source material

[`src/data/topology.js`](src/data/topology.js) is transcribed from
[`le.plot`](https://github.com/james-gibson/le.plot) at commit `f9057ae`
(`src/lib/plot.ts` and `RELATIONS`):

- **15 rows** from the plot, plus `le.plot` itself as the record that documents
  them.
- **18 claims** drawn from `cuttingFrom`, each part's `depends`, and
  `RELATIONS`. `le.plot` deliberately leaves the internal lab DAG in its rows to
  keep its canvas readable; this map draws a curated slice of those dependencies
  as chords.
- Status is derived from the row's own surface: `live` → published, `repo` →
  source, `localOnly` → local, and `status: 'proposal'` wins. Nothing is
  invented; `le.plot` remains the source of truth.

The ring geometry is computed from the record: nodes are placed at
`360 / 16` intervals around an ellipse, and every edge is a quadratic chord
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
and claims are from `le.plot`, AGPL-3.0-only.
