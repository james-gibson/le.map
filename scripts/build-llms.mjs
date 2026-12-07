#!/usr/bin/env node
/**
 * The map's agent index.
 *
 * The page is a ring; the index is the same record as a list. It is generated
 * from src/data/topology.js, not maintained beside it, so a new row cannot be
 * visible on the map and absent from the agent door.
 *
 *   node scripts/build-llms.mjs          # write public/llms.txt
 *   node scripts/build-llms.mjs --check  # fail if the file is stale
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { EDGES, LAYERS, NODES, recordUrl, repoUrl, statusLabel } from '../src/data/topology.js'

const SITE = 'https://james-gibson.github.io/le.map/'
const OUT = join('public', 'llms.txt')

const link = (node) => node.live ?? recordUrl(node) ?? repoUrl(node) ?? ''

function render() {
  const groups = LAYERS.map((layer) => {
    const rows = NODES.filter((node) => node.layer === layer.id)
    return `### ${layer.name} (${rows.length})

${rows
  .map(
    (node) =>
      `- [${node.id}](${link(node)}) — ${statusLabel(node.status)} · ${node.kind}${node.language ? ` · ${node.language}` : ''}${
        node.ports?.length
          ? ` · ports ${node.ports.map((port) => `${port.port} (${port.purpose})`).join('; ')}`
          : ''
      }. ${node.note ?? ''}`.trim(),
  )
  .join('\n')}`
  }).join('\n\n')

  const claims = EDGES.map(
    (edge) => `- \`${edge.from}\` ${edge.verb ?? edge.kind} \`${edge.to}\``,
  ).join('\n')

  return `# le.map

> A progressive ring map of the lab: ${NODES.length} rows and ${EDGES.length} claims, drawn
> from le.plot and the repositories it describes. The map is a view; le.plot and the
> repositories remain the source of truth.

Canonical: ${SITE}
Source: https://github.com/james-gibson/le.map
Topology: https://github.com/james-gibson/le.map/blob/main/src/data/topology.js

## Read this first

- The map: ${SITE}
- le.plot, the wider record: https://james-gibson.github.io/le.plot/
- le.plot's agent index: https://james-gibson.github.io/le.plot/llms.txt
- le.gume, the starter: https://james-gibson.github.io/le.gume/

## What the status means

- **Published** — the row has a live origin.
- **Source** — the row is a repository.
- **Local only** — the row has no public surface.
- **Proposal** — the row is explicitly declared as a proposal.

There is no synthetic health, p95 or request rate on the map. Status is derived
from the row's own surface.

## Layers

${groups}

## Claims

${claims}

## Invariants

- A row is a claim, not a health check.
- The ring geometry is derived from the record; adding a row is adding an object.
- The map does not auto-discover dependencies. Rows and claims are transcribed
  from le.plot and the named repositories.
- The source of truth for a row is its record link, its live origin or its
  repository, in that order.
- Do not infer a request rate, availability or test result from this file.
`
}

const expected = render()
const check = process.argv.includes('--check')
if (check) {
  let actual = ''
  try {
    actual = readFileSync(OUT, 'utf8')
  } catch {
    console.error(`llms: ${OUT} is missing — run node scripts/build-llms.mjs`)
    process.exit(1)
  }
  if (actual !== expected) {
    console.error(`llms: ${OUT} is stale — run node scripts/build-llms.mjs`)
    process.exit(1)
  }
  console.log(`llms: ${OUT} is current — ${NODES.length} rows, ${EDGES.length} claims`)
  process.exit(0)
}

if (NODES.length !== 27 || EDGES.length !== 29) {
  console.error(`llms: expected 27 rows and 29 claims, got ${NODES.length} and ${EDGES.length}`)
  process.exit(1)
}

writeFileSync(OUT, expected)
console.log(`llms: wrote ${OUT} — ${NODES.length} rows, ${EDGES.length} claims`)
