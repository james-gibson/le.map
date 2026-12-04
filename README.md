# le.map

**A progressively revealed service flow map.** Five toggleable layers draw a
storefront request path — clients, edge, core services, data and observability —
as a single HTML5 SVG with CSS-animated traffic.

[**Live demo →**](https://james-gibson.github.io/le.map/)

![le.map with all five layers live](./screenshot.png)

## How it works

Each layer owns a set of nodes. Turning a layer on materialises its nodes,
draws every route whose endpoints are both live, and starts the dotted flow
animation. Hidden layers remain as dashed blueprint outlines, so the shape of
the stack is visible before it is revealed.

- **Reveal panel** — five switches, live progress, `All` / `Core` / `None`
  presets, and a `Replay` button that rebuilds the map one layer at a time.
- **Flow edges** — real SVG paths with animated round dashes. Colour encodes
  health; dash speed follows request volume. Telemetry taps are drawn as a
  faint neutral underlay.
- **Inspector** — select any node for ingress, p95, error rate, a sparkline and
  its live connections. Pick a connection to walk to the next node.
- **Map controls** — drag to pan, scroll to zoom, reset with the percentage or
  fit button. Double-click the canvas to fit.
- **Themes** — dark by default, with a light theme that keeps the same tokens.
- **Accessibility** — layer rows are real `role="switch"` controls, nodes are
  keyboard-selectable, and `prefers-reduced-motion` stops the flow animations.

The topology is data-first in [`src/data/topology.js`](src/data/topology.js);
[`flow-map.jsx`](src/components/kavyn/flow-map.jsx) is a pure renderer over that
data, so a node or route is one object away.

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
map itself is hand-built SVG, CSS and React — no canvas, no charting library.
