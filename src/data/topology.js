/**
 * The real lab, as a map.
 *
 * Curated from le.plot @ f9057ae (20 rows) plus le.plot itself and six direct
 * repositories (wan-ingress, skillz, zaphod, le.cogs, isotope-pinbaal,
 * isotope-baml): 27 rows and 30 claims. Entities, verbs, ports, statuses and
 * notes are transcribed — nothing here is invented. le.plot is the whole plot;
 * the direct rows are the lab's wider ring.
 *
 * Edges come from the record, not from taste:
 *   - `cuttingFrom` becomes a provenance edge (pink);
 *   - a part's `depends` becomes a dependency edge (slate), with its verb;
 *   - `RELATIONS` becomes a cross claim (violet), with its verb.
 *
 * Status is derived from the row's own surface: a live origin is published, a
 * repository is source, `localOnly` is local, and `status: 'proposal'` wins.
 */

export const VIEW = { w: 1860, h: 1040 }
export const NODE_W = 160
export const NODE_H = 68

export const LAYERS = [
  {
    id: 'sites',
    name: 'Sites',
    group: 'Deployments',
    hint: 'le.gume · shell · plot · cogs',
    icon: 'BookOpen',
    blurb: 'The published front doors.',
  },
  {
    id: 'seeds',
    name: 'Seeds',
    group: 'Deployments',
    hint: 'le.go · railhead · train',
    icon: 'Sprout',
    blurb: 'Cuttings and studies grown from the starter.',
  },
  {
    id: 'control',
    name: 'Control',
    group: 'The lab',
    hint: 'orchestrator · alarm · WAN',
    icon: 'Gauge',
    blurb: 'What starts the lab and shows its state.',
  },
  {
    id: 'probes',
    name: 'Probes',
    group: 'The lab',
    hint: 'macOS client · claim proposal',
    icon: 'Monitor',
    blurb: 'What reads the loop from the edge.',
  },
  {
    id: 'trust',
    name: 'Trust',
    group: 'The lab',
    hint: 'isotope · BAML · fixtures',
    icon: 'ShieldCheck',
    blurb: 'The shared floor beneath the tools.',
  },
  {
    id: 'index',
    name: 'Index',
    group: 'Reading & writing',
    hint: 'synapse · qdrant · skillz',
    icon: 'BrainCircuit',
    blurb: 'The code and vector indexes.',
  },
]

const RAW_NODES = [
  {
    id: 'le.gume',
    layer: 'sites',
    name: 'le.gume',
    entity: 'le.gume',
    role: 'starter · rung 2',
    icon: 'BookOpen',
    status: 'live',
    kind: 'starter',
    language: 'TypeScript',
    since: '2026-11-11',
    rung: 2,
    front: '/docs/quickstart',
    ships: ['cornichon', 'silverskin'],
    repo: 'james-gibson/le.gume',
    live: 'https://james-gibson.github.io/le.gume',
    note: 'The starter every site below was cloned from. Its sections are the vocabulary the seeds keep or drop.',
  },
  {
    id: 'le.gume-shell',
    layer: 'sites',
    name: 'le.gume-shell',
    entity: 'le.gume-shell',
    role: 'seed · rung 3',
    icon: 'LayoutDashboard',
    status: 'live',
    kind: 'seed',
    language: 'TypeScript',
    since: '2026-11-15',
    rung: 3,
    front: '/',
    ships: ['cornichon', 'dill', 'gherkin', 'piccalilli', 'silverskin'],
    repo: 'james-gibson/le.gume-shell',
    live: 'https://james-gibson.github.io/le.gume-shell',
    note: 'The cluster, made visual: not "what is this" but "what is running, and what happens if I stop it".',
  },
  // le.plot is not a row in its own PLOT; it is added here because it is the
  // record this map is drawn from. Its note is the repository's own summary.
  {
    id: 'le.plot',
    layer: 'sites',
    name: 'le.plot',
    entity: 'le.plot',
    role: 'seed · the plot',
    icon: 'Map',
    status: 'live',
    kind: 'seed',
    language: 'TypeScript',
    rung: null,
    front: '/',
    ships: [],
    repo: 'james-gibson/le.plot',
    live: 'https://james-gibson.github.io/le.plot',
    record: 'https://james-gibson.github.io/le.plot/',
    note: 'The seed plot: the cuttings taken from le.gume, and the lab they describe, drawn as entity tables on one page.',
  },
  {
    id: 'le.ad',
    layer: 'sites',
    name: 'le.ad',
    entity: 'le.ad',
    role: 'seed · rung 1',
    icon: 'Armchair',
    status: 'live',
    kind: 'seed',
    language: 'TypeScript',
    since: '2026-11-17',
    rung: 1,
    front: '/',
    ships: [],
    repo: 'james-gibson/le.ad',
    live: 'https://james-gibson.github.io/le.ad',
    note: 'The seed that holds no content. It is a connection point: a seed takes a desk, leaves a link, and silence returns the desk to the row.',
  },
  {
    id: 'le.cogs',
    layer: 'sites',
    name: 'le.cogs',
    entity: 'le.cogs',
    role: 'site · TypeScript',
    icon: 'Monitor',
    status: 'live',
    kind: 'site',
    language: 'TypeScript',
    repo: 'james-gibson/le.cogs',
    live: 'https://james-gibson.github.io/le.cogs',
    plot: false,
    note: 'The cost of goods: a staged month-end on a staged desktop. Three counts of the same token spend, one document that convicts the thesis, and the monitor that closes them.',
  },
  {
    id: 'hweat-penny',
    layer: 'sites',
    name: 'hweat-penny',
    entity: 'hweat-penny',
    role: 'app · TypeScript',
    icon: 'CircleDollarSign',
    status: 'live',
    kind: 'app',
    language: 'TypeScript',
    since: '2026-11-14',
    repo: 'james-gibson/hweat-penny',
    live: 'https://james-gibson.github.io/hweat-penny',
    provides: 'a single-page explainer of the penny, the rotation and the isotope, with a voice',
    note: 'A sales pitch for the cost of the lab’s rotations — the same numbers, written as a bill. The lab calls it le.hweat-penny; the repository does not.',
  },
  {
    id: 'le.go',
    layer: 'seeds',
    name: 'le.go',
    entity: 'le.go',
    role: 'seed · rung 1',
    icon: 'BookOpen',
    status: 'live',
    kind: 'seed',
    language: 'TypeScript',
    since: '2026-11-15',
    rung: 1,
    front: '/docs/01-parable',
    ships: ['silverskin'],
    repo: 'james-gibson/le.go',
    live: 'https://james-gibson.github.io/le.go',
    note: 'An educational deploy of the seed: how a citation became a magic string, and how to snap it back into bricks.',
  },
  {
    id: 'that-train-dashboard',
    layer: 'seeds',
    name: 'train-dashboard',
    entity: 'that-train-dashboard',
    role: 'seed · rung 1',
    icon: 'TrainFront',
    status: 'live',
    kind: 'seed',
    language: 'TypeScript',
    since: '2026-11-12',
    rung: 1,
    front: '/brief/mission',
    ships: [],
    repo: 'james-gibson/that-train-dashboard',
    live: 'https://james-gibson.github.io/that-train-dashboard',
    note: 'The same content contract, a different cast: a research team writes down what the model can and cannot show.',
  },
  {
    id: 'le.railhead',
    layer: 'seeds',
    name: 'le.railhead',
    entity: 'le.railhead',
    role: 'seed · rung 1',
    icon: 'Map',
    status: 'live',
    kind: 'seed',
    language: 'TypeScript',
    since: '2026-11-14',
    rung: 1,
    front: '/brief/what-railhead-is',
    ships: [],
    repo: 'james-gibson/le.railhead',
    live: 'https://james-gibson.github.io/le.railhead',
    note: 'A record of somebody else’s environment, kept to the starter’s rules — and one rule behind them, on purpose, until the next catch-up.',
  },
  {
    id: 'isotope-pinbaal',
    layer: 'seeds',
    name: 'isotope-pinbaal',
    entity: 'isotope-pinbaal',
    role: 'seed · 42i',
    icon: 'CircleDot',
    status: 'live',
    kind: 'seed',
    language: 'TypeScript',
    rung: null,
    front: '/',
    ships: [],
    repo: 'james-gibson/isotope-pinbaal',
    live: 'https://james-gibson.github.io/isotope-pinbaal',
    plot: false,
    note: 'A le.gume seed that poses one question: a pinball machine is a chain of 42i isotopes — the chain is the transcript, so where do refusal and precedence live?',
  },
  {
    id: 'lezz.go',
    layer: 'control',
    name: 'lezz.go',
    entity: 'lezz.go',
    role: 'tool · Go',
    icon: 'Wrench',
    status: 'live',
    kind: 'tool',
    language: 'Go',
    since: '2026-04-02',
    ports: [
      { port: 19100, purpose: 'discovery registry at /cluster' },
      { port: 19200, purpose: 'prod alarm block start; alarms run 19200–19202' },
      { port: 19210, purpose: 'prod adhd block start; MCP servers on 19210–19212' },
    ],
    repo: 'james-gibson/lezz.go',
    live: 'https://james-gibson.github.io/lezz.go',
    provides: 'managed tool installs and upgrades, self-update, and lezz demo for a whole cluster',
    note: 'The only row whose job is the other rows: install them, update them, and start a cluster on demand.',
  },
  {
    id: 'ocd-smoke-alarm',
    layer: 'control',
    name: 'smoke-alarm',
    entity: 'ocd-smoke-alarm',
    role: 'tool · Go',
    icon: 'Siren',
    status: 'source',
    kind: 'tool',
    language: 'Go',
    since: '2026-04-03',
    ports: [
      { port: 8088, purpose: 'health, /status and the SSE stream' },
      { port: 19100, purpose: 'federation base port, slots 19100–19103' },
      { port: 8877, purpose: 'OAuth mock redirect, when that auth mode is on' },
    ],
    repo: 'james-gibson/smoke-alarm',
    provides: 'polling, state transitions, regression detection and structured alerts',
    note: 'One binary, two modes: a terminal UI for triage and a service lezz.go starts as a LaunchAgent.',
  },
  {
    id: 'adhd',
    layer: 'control',
    name: 'adhd',
    entity: 'adhd',
    role: 'tool · Go',
    icon: 'Lightbulb',
    status: 'source',
    kind: 'tool',
    language: 'Go',
    since: '2026-04-03',
    ports: [{ port: 9090, purpose: 'MCP and HTTP surface in the shipped example config; unset binds an OS-assigned port' }],
    repo: 'james-gibson/adhd',
    provides: 'a lights dashboard for alarm state, and a JSONL log relay that registers as an isotope',
    note: 'The thing that turns a monitor’s state into lights, and its log into something a peer can read.',
  },
  {
    id: 'fire-marshall',
    layer: 'control',
    name: 'fire-marshall',
    entity: 'fire-marshall',
    role: 'tool · Go · React',
    icon: 'ClipboardCheck',
    status: 'local',
    kind: 'tool',
    language: 'Go · React',
    since: '2026-10-08',
    ports: [{ port: 19120, purpose: 'the dashboard, bound to the loopback interface as a lezz service' }],
    localOnly: true,
    provides: 'a read-only board counting occupancy against capacity, protection by protection',
    note: 'A fire marshal board does not report the show: it counts occupancy, names the exits and shows the alarm.',
  },
  {
    id: 'wan-ingress',
    layer: 'control',
    name: 'wan-ingress',
    entity: 'wan-ingress',
    role: 'tool · Go',
    icon: 'Network',
    status: 'source',
    kind: 'tool',
    language: 'Go',
    ports: [{ port: 8443, purpose: 'loopback bind in the skillz ops profile' }],
    repo: 'james-gibson/wan-ingress',
    plot: false,
    provides: 'a fail-closed WAN front: resolve by agreement, forward only through a signed border',
    note: 'A thin WAN-facing front that resolves essentially any inbound name into agreed cluster addresses and namespaces, and forwards only through a signed border.',
  },
  {
    id: 'lezz.sea',
    layer: 'probes',
    name: 'lezz.sea',
    entity: 'lezz.sea',
    role: 'app · Swift',
    icon: 'Monitor',
    status: 'source',
    kind: 'app',
    language: 'Swift',
    since: '2026-10-21',
    repo: 'james-gibson/lezz.sea',
    provides: 'a desktop client for adhd lights and JSONL traffic, and a reader for smoke-alarm scenarios',
    note: 'The same information as a terminal and a log file, arranged for a person looking at a window instead.',
  },
  {
    id: 'le.roy',
    layer: 'probes',
    name: 'le.roy',
    entity: 'le.roy',
    role: 'tool · proposal',
    icon: 'RotateCcw',
    status: 'proposal',
    kind: 'tool',
    language: 'Go',
    since: '2026-10-26',
    repo: 'james-gibson/lezz.go',
    live: 'https://james-gibson.github.io/lezz.go',
    provides: 'check, rotate, yield — and `jenkins`, which always yields and announces the yield over mDNS',
    note: 'Mostly an internal tool, the way a cowhub would be: it accepts a rotation challenge and refuses everything else. A proposal, not a binary — the page says which parts exist today.',
  },
  {
    id: 'local-time',
    layer: 'trust',
    name: 'local-time',
    entity: 'local-time',
    role: 'library · TypeScript',
    icon: 'Clock',
    status: 'live',
    kind: 'library',
    language: 'TypeScript',
    since: '2025-09-08',
    repo: 'james-gibson/local-time',
    live: 'https://james-gibson.github.io/local-time',
    provides: 'epochs, keyframes and cross-universe references under stable declarative ids',
    note: 'The time model two seed sites publish against: one imports its shape, the other emits a universe of the same kind.',
  },
  {
    id: 'isotope-baml',
    layer: 'trust',
    name: 'isotope-baml',
    entity: 'isotope-baml',
    role: 'library · BAML',
    icon: 'Atom',
    status: 'source',
    kind: 'library',
    language: 'BAML',
    repo: 'james-gibson/isotope-baml',
    plot: false,
    provides: 'the 42i lattice and gate policy as pure BAML functions, with the Go package as reference',
    note: 'The 42i lattice as pure BAML functions: weights, rung thresholds, distance, position, and a gate policy.',
  },
  {
    id: 'zaphod',
    layer: 'trust',
    name: 'zaphod',
    entity: 'zaphod',
    role: 'fixture · Shell',
    icon: 'KeyRound',
    status: 'source',
    kind: 'tool',
    language: 'Shell',
    repo: 'james-gibson/zaphod',
    plot: false,
    provides: 'a deliberately burned identity, a fictional knowledge base and the cluster/red-team exercises that use the key',
    note: 'A deliberately burned identity, and a small fictional knowledge base that goes with it — a test fixture for the lab’s key, webhook and cluster tooling.',
  },
  {
    id: 'pickled-onions',
    layer: 'trust',
    name: 'pickled-onions',
    entity: 'pickled-onions',
    role: 'workspace · Gherkin',
    icon: 'ScrollText',
    status: 'source',
    kind: 'workspace',
    language: 'Gherkin',
    repo: 'james-gibson/pickled-onions',
    provides: 'the intended behaviour of each tool as Gherkin seeds, written across the four z-axis layers',
    note: 'Not a runtime: it authors the contract the other tools are tested against, and a seed that disagrees with its tool is the finding.',
  },
  {
    id: 'isotope',
    layer: 'trust',
    name: 'isotope',
    entity: 'isotope',
    role: 'library · Go',
    icon: 'Atom',
    status: 'source',
    kind: 'library',
    language: 'Go',
    since: '2026-04-04',
    repo: 'james-gibson/isotope',
    provides: 'the 42i trust protocol: distance from nominal, mapped to a capability rung',
    note: 'The floor under the lab: every tool asks it the same question before letting a caller act.',
  },
  {
    id: 'lab-safety',
    layer: 'trust',
    name: 'lab-safety',
    entity: 'lab-safety',
    role: 'tool · Gherkin',
    icon: 'ClipboardList',
    status: 'proposal',
    kind: 'tool',
    language: 'Gherkin',
    since: '2026-04-04',
    repo: 'james-gibson/lab-safety',
    provides: 'one safety data sheet per MCP surface, and the checks that would refuse an undeclared one',
    note: 'The register the plot observes: eight peers and a sheet per surface. The sheets are written; the runtime checks that would enforce them are still planned, and the row says so.',
  },
  {
    id: 'synapse',
    layer: 'index',
    name: 'synapse',
    entity: 'synapse',
    role: 'tool · Elixir',
    icon: 'BrainCircuit',
    status: 'local',
    kind: 'tool',
    language: 'Elixir',
    since: '2026-10-08',
    ports: [
      { port: 8585, purpose: 'the MCP server (HTTP)' },
      { port: 8587, purpose: 'the lab mirror that owns the MCP session' },
    ],
    localOnly: true,
    provides: 'indexed search, whole-file reads, call edges and an index-status surface',
    note: 'A local service with no published source: the index is on this machine, and so is the mirror that survives its restarts.',
  },
  {
    id: 'qdrant',
    layer: 'index',
    name: 'qdrant-kb',
    entity: 'qdrant-kb',
    role: 'tool · Python',
    icon: 'Database',
    status: 'live',
    kind: 'tool',
    language: 'Python',
    repo: 'qdrant/mcp-server-qdrant',
    live: 'https://qdrant.tech',
    provides: 'semantic search over the vault as MCP tools, one collection per indexing engine',
    note: 'The second opinion an agent gets when the chunk store is not enough: same points, two collections, and a payload that keeps public and private apart.',
  },
  {
    id: 'cocoindex',
    layer: 'index',
    name: 'cocoindex',
    entity: 'cocoindex',
    role: 'tool · Python',
    icon: 'Boxes',
    status: 'live',
    kind: 'tool',
    language: 'Python',
    repo: 'cocoindex-io/cocoindex',
    live: 'https://cocoindex.io',
    provides: 'a memoised pipeline that keeps the vault collection in step with the files, in the same point shape as the hand-rolled indexer',
    note: 'The default engine: a changed file becomes a point without a full rebuild, and its own collection keeps the two indexers comparable.',
  },
  {
    id: 'skillz',
    layer: 'index',
    name: 'skillz',
    entity: 'skillz',
    role: 'tool · Python',
    icon: 'Boxes',
    status: 'source',
    kind: 'tool',
    language: 'Python',
    repo: 'james-gibson/skillz',
    plot: false,
    provides: 'a canonical, tiered store for agent skills, with a read-only MCP face',
    note: 'One directory is canon, the other locations are views, retired skills are kept rather than deleted, and every adopted skill carries a hash that verify recomputes.',
  },
]

export const RING = { cx: 930, cy: 520, rx: 830, ry: 460 }
export const RING_STEP = 360 / RAW_NODES.length
export const RING_START = -90

export const NODES = RAW_NODES.map((node, index) => {
  const angle = RING_START + index * RING_STEP
  const rad = (angle * Math.PI) / 180
  const cx = RING.cx + RING.rx * Math.cos(rad)
  const cy = RING.cy + RING.ry * Math.sin(rad)
  return {
    ...node,
    index,
    angle,
    cx,
    cy,
    x: cx - NODE_W / 2,
    y: cy - NODE_H / 2,
  }
})

export function ringPoint(angle, rx = RING.rx, ry = RING.ry) {
  const rad = (angle * Math.PI) / 180
  return [RING.cx + rx * Math.cos(rad), RING.cy + ry * Math.sin(rad)]
}

export function ringArc(startAngle, endAngle, rx, ry) {
  const [sx, sy] = ringPoint(startAngle, rx, ry)
  const [ex, ey] = ringPoint(endAngle, rx, ry)
  return `M ${sx} ${sy} A ${rx} ${ry} 0 0 1 ${ex} ${ey}`
}

const RAW_EDGES = [
  {
    id: 'gume-shell',
    from: 'le.gume',
    to: 'le.gume-shell',
    kind: 'cut',
    verb: 'provenance',
    label: 'cut',
  },
  {
    id: 'gume-plot',
    from: 'le.gume',
    to: 'le.plot',
    kind: 'cut',
    verb: 'provenance',
    label: 'cut',
  },
  {
    id: 'gume-ad',
    from: 'le.gume',
    to: 'le.ad',
    kind: 'cut',
    verb: 'provenance',
    label: 'cut',
  },
  {
    id: 'lezz-smoke',
    from: 'lezz.go',
    to: 'ocd-smoke-alarm',
    kind: 'depends',
    verb: 'starts and manages',
    label: 'starts',
  },
  {
    id: 'lezz-adhd',
    from: 'lezz.go',
    to: 'adhd',
    kind: 'depends',
    verb: 'launches as a subprocess',
    label: 'launches',
  },
  {
    id: 'adhd-smoke',
    from: 'adhd',
    to: 'ocd-smoke-alarm',
    kind: 'depends',
    verb: 'polls over HTTP and SSE',
    label: 'polls',
  },
  {
    id: 'fm-adhd',
    from: 'fire-marshall',
    to: 'adhd',
    kind: 'relation',
    verb: 'is the counter display to',
    label: 'display',
  },
  {
    id: 'sea-adhd',
    from: 'lezz.sea',
    to: 'adhd',
    kind: 'relation',
    verb: 'shows the lights and log of',
    label: 'lights',
  },
  {
    id: 'sea-smoke',
    from: 'lezz.sea',
    to: 'ocd-smoke-alarm',
    kind: 'relation',
    verb: 'reads the scenarios and isotopes of',
    label: 'scenarios',
  },
  {
    id: 'lezz-roy',
    from: 'lezz.go',
    to: 'le.roy',
    kind: 'relation',
    verb: 'specifies (as a proposal)',
    label: 'proposal',
  },
  {
    id: 'smoke-isotope',
    from: 'ocd-smoke-alarm',
    to: 'isotope',
    kind: 'depends',
    verb: 'imports',
  },
  {
    id: 'adhd-isotope',
    always: true,
    from: 'adhd',
    to: 'isotope',
    kind: 'depends',
    verb: 'imports',
    label: 'imports',
  },
  {
    id: 'lezz-isotope',
    from: 'lezz.go',
    to: 'isotope',
    kind: 'depends',
    verb: 'imports',
  },
  {
    id: 'onions-isotope',
    always: true,
    from: 'pickled-onions',
    to: 'isotope',
    kind: 'depends',
    verb: 'feeds',
    label: 'feeds',
  },
  {
    id: 'safety-isotope',
    always: true,
    from: 'lab-safety',
    to: 'isotope',
    kind: 'depends',
    verb: 'reads trust from',
    label: 'trust',
  },
  {
    id: 'ad-isotope',
    always: true,
    from: 'le.ad',
    to: 'isotope',
    kind: 'relation',
    verb: 'proposes the desk-claim isotope to',
    label: 'desk claim',
  },
  {
    id: 'fm-synapse',
    always: true,
    from: 'fire-marshall',
    to: 'synapse',
    kind: 'depends',
    verb: 'resolves its catalogue against',
    label: 'catalogue',
  },
  {
    id: 'coco-qdrant',
    always: true,
    from: 'cocoindex',
    to: 'qdrant',
    kind: 'depends',
    verb: 'writes into',
    label: 'writes',
  },
  {
    id: 'gume-lego',
    from: 'le.gume',
    to: 'le.go',
    kind: 'cut',
    verb: 'provenance',
    label: 'cut',
  },
  {
    id: 'gume-train',
    from: 'le.gume',
    to: 'that-train-dashboard',
    kind: 'cut',
    verb: 'provenance',
    label: 'cut',
  },
  {
    id: 'gume-railhead',
    from: 'le.gume',
    to: 'le.railhead',
    kind: 'cut',
    verb: 'provenance',
    label: 'cut',
  },
  {
    id: 'gume-pinbaal',
    from: 'le.gume',
    to: 'isotope-pinbaal',
    kind: 'cut',
    verb: 'provenance',
    label: 'cut',
  },
  {
    id: 'train-railhead',
    from: 'that-train-dashboard',
    to: 'le.railhead',
    kind: 'relation',
    verb: 'publishes its studies against',
    label: 'studies',
  },
  {
    id: 'railhead-local',
    from: 'le.railhead',
    to: 'local-time',
    kind: 'relation',
    verb: 'publishes a universe of',
    label: 'universe',
  },
  {
    id: 'wan-isotope',
    from: 'wan-ingress',
    to: 'isotope',
    kind: 'depends',
    verb: 'validates its declaration with',
    label: 'validates',
  },
  {
    id: 'smoke-wan',
    from: 'ocd-smoke-alarm',
    to: 'wan-ingress',
    kind: 'depends',
    verb: 'probes through',
    label: 'probes',
  },
  {
    id: 'skillz-wan',
    from: 'skillz',
    to: 'wan-ingress',
    kind: 'relation',
    verb: 'installs and doctors',
    label: 'operates',
  },
  {
    id: 'skillz-isotope',
    from: 'skillz',
    to: 'isotope',
    kind: 'relation',
    verb: 'pins 42i',
    label: 'pins',
  },
  {
    id: 'zaphod-isotope',
    from: 'zaphod',
    to: 'isotope',
    kind: 'depends',
    verb: 'validates its isotope set with',
    label: 'fixtures',
  },
  {
    id: 'baml-isotope',
    from: 'isotope-baml',
    to: 'isotope',
    kind: 'depends',
    verb: 'ports the lattice from',
    label: 'ports',
  },
]

export const NODE_BY_ID = Object.fromEntries(NODES.map((node) => [node.id, node]))
export const LAYER_BY_ID = Object.fromEntries(LAYERS.map((layer) => [layer.id, layer]))

export const STATUS_LABEL = {
  live: 'Published',
  source: 'Source',
  local: 'Local only',
  proposal: 'Proposal',
}

export const KIND_LABEL = {
  starter: 'starter',
  seed: 'seed',
  site: 'site',
  library: 'library',
  tool: 'tool',
  app: 'app',
  workspace: 'workspace',
}

export const RUNG_LABEL = {
  1: 'Understand',
  2: 'Learn',
  3: 'Operate',
  4: 'Package',
}

export function statusLabel(status) {
  return STATUS_LABEL[status] ?? 'Unknown'
}

export function kindLabel(node) {
  return KIND_LABEL[node.kind] ?? node.kind ?? 'row'
}

export function recordUrl(node) {
  if (node.record) return node.record
  if (node.plot === false) return null
  return `https://james-gibson.github.io/le.plot/plot/${node.id}/`
}

export function repoUrl(node) {
  return node.repo ? `https://github.com/${node.repo}` : null
}

export function isSeed(node) {
  return node.kind === 'seed' || node.kind === 'starter'
}

export function isOpen(node) {
  return node.status === 'local' || node.status === 'proposal'
}

function buildChord(edge) {
  const a = NODE_BY_ID[edge.from]
  const b = NODE_BY_ID[edge.to]
  const bow = edge.bow ?? 0.55
  const mx = (a.cx + b.cx) / 2
  const my = (a.cy + b.cy) / 2
  const cx = RING.cx + (mx - RING.cx) * bow
  const cy = RING.cy + (my - RING.cy) * bow
  const t = edge.labelT ?? 0.5
  const inv = 1 - t
  const lx = inv * inv * a.cx + 2 * inv * t * cx + t * t * b.cx
  const ly = inv * inv * a.cy + 2 * inv * t * cy + t * t * b.cy

  return {
    d: `M ${a.cx} ${a.cy} Q ${cx} ${cy} ${b.cx} ${b.cy}`,
    mid: [lx + (edge.labelDx ?? 0), ly + (edge.labelDy ?? 0)],
  }
}

export const EDGES = RAW_EDGES.map((edge) => {
  const geometry = buildChord(edge)
  return {
    ...edge,
    d: geometry.d,
    labelAt: geometry.mid,
    labelAnchor: edge.labelAnchor ?? 'middle',
    showLabel: edge.showLabel !== false,
  }
})
