// The topology is intentionally data-first: geometry, health and copy all
// live here so the renderer stays a pure function of the enabled layers.

export const VIEW = { w: 1570, h: 900 }
export const NODE_W = 160
export const NODE_H = 68

export const LAYERS = [
  {
    id: 'clients',
    name: 'Clients',
    hint: 'storefront · mobile · partners',
    icon: 'Users',
    blurb: 'Who is making the request.',
  },
  {
    id: 'edge',
    name: 'Edge',
    hint: 'cache · TLS · load balance',
    icon: 'Network',
    blurb: 'The first hop inside your network.',
  },
  {
    id: 'services',
    name: 'Core',
    hint: 'gateway · checkout · catalog · auth',
    icon: 'Waypoints',
    blurb: 'The business logic that handles it.',
  },
  {
    id: 'data',
    name: 'Data',
    hint: 'postgres · replica · redis',
    icon: 'Database',
    blurb: 'Where state and sessions live.',
  },
  {
    id: 'observe',
    name: 'Observability',
    hint: 'collector · indexer · dashboards',
    icon: 'Activity',
    blurb: 'What watches the whole path.',
  },
]

export const ZONES = [
  { id: 'clients', label: 'Clients', x: 16, y: 90, w: 204, h: 730, layers: ['clients'] },
  { id: 'edge', label: 'Edge', x: 256, y: 90, w: 212, h: 730, layers: ['edge'] },
  { id: 'dc', label: 'Primary DC · us-east-1', x: 512, y: 90, w: 716, h: 730, layers: ['services', 'data'] },
  { id: 'observe', label: 'Observability', x: 1258, y: 90, w: 292, h: 730, layers: ['observe'] },
]

export const NODES = [
  {
    id: 'web',
    layer: 'clients',
    name: 'Web',
    role: 'storefront',
    x: 36,
    y: 165,
    icon: 'Globe',
    health: 'ok',
    rpm: 8240,
    p95: 28,
    err: 0.02,
    desc: 'Browser sessions on the storefront and marketing pages.',
  },
  {
    id: 'mobile',
    layer: 'clients',
    name: 'Mobile',
    role: 'ios · android',
    x: 36,
    y: 410,
    icon: 'Smartphone',
    health: 'ok',
    rpm: 6180,
    p95: 44,
    err: 0.03,
    desc: 'Native iOS and Android clients sharing the public API.',
  },
  {
    id: 'partner',
    layer: 'clients',
    name: 'Partner',
    role: 'api consumers',
    x: 36,
    y: 655,
    icon: 'Handshake',
    health: 'ok',
    rpm: 4020,
    p95: 61,
    err: 0.01,
    desc: 'Third-party integrations on rate-limited API keys.',
  },
  {
    id: 'cdn',
    layer: 'edge',
    name: 'CDN',
    role: 'edge cache',
    x: 284,
    y: 268,
    icon: 'Cloud',
    health: 'ok',
    rpm: 18440,
    p95: 12,
    err: 0.01,
    desc: 'TLS termination, static caching and request fan-in at the edge.',
  },
  {
    id: 'lb',
    layer: 'edge',
    name: 'Balancer',
    role: 'layer 7',
    x: 284,
    y: 558,
    icon: 'Network',
    health: 'ok',
    rpm: 18440,
    p95: 9,
    err: 0.0,
    desc: 'Layer 7 routing, retries and upstream health checks.',
  },
  {
    id: 'gateway',
    layer: 'services',
    name: 'Gateway',
    role: 'graphql · rest',
    x: 560,
    y: 410,
    icon: 'Route',
    health: 'ok',
    rpm: 18440,
    p95: 18,
    err: 0.02,
    desc: 'The single entrypoint that authenticates and routes service calls.',
  },
  {
    id: 'checkout',
    layer: 'services',
    name: 'Checkout',
    role: 'payments',
    x: 808,
    y: 165,
    icon: 'CreditCard',
    health: 'ok',
    rpm: 7420,
    p95: 84,
    err: 0.04,
    desc: 'Cart, payment intent and order creation.',
  },
  {
    id: 'catalog',
    layer: 'services',
    name: 'Catalog',
    role: 'products',
    x: 808,
    y: 410,
    icon: 'Package',
    health: 'warn',
    rpm: 5940,
    p95: 340,
    err: 0.9,
    desc: 'Product reads, search and inventory. Latency is climbing.',
  },
  {
    id: 'auth',
    layer: 'services',
    name: 'Auth',
    role: 'sessions',
    x: 808,
    y: 655,
    icon: 'KeyRound',
    health: 'crit',
    rpm: 3080,
    p95: 1800,
    err: 4.2,
    desc: 'Session minting and token refresh. Redis waits are timing out.',
  },
  {
    id: 'postgres',
    layer: 'data',
    name: 'Postgres',
    role: 'primary',
    x: 1048,
    y: 165,
    icon: 'Database',
    health: 'ok',
    rpm: 5240,
    p95: 22,
    err: 0.01,
    desc: 'Primary transactional database for orders and accounts.',
  },
  {
    id: 'replica',
    layer: 'data',
    name: 'Replica',
    role: 'read replica',
    x: 1048,
    y: 410,
    icon: 'DatabaseBackup',
    health: 'ok',
    rpm: 2410,
    p95: 48,
    err: 0.02,
    desc: 'Streaming read replica serving catalog traffic.',
  },
  {
    id: 'redis',
    layer: 'data',
    name: 'Redis',
    role: 'session cache',
    x: 1048,
    y: 655,
    icon: 'Zap',
    health: 'warn',
    rpm: 10450,
    p95: 240,
    err: 1.6,
    desc: 'Shared session and cart cache. Saturated under auth retries.',
  },
  {
    id: 'collector',
    layer: 'observe',
    name: 'Collector',
    role: 'otel agent',
    x: 1324,
    y: 165,
    icon: 'Radio',
    health: 'ok',
    rpm: 20400,
    p95: 2,
    err: 0.0,
    desc: 'OpenTelemetry collector receiving spans, logs and metrics.',
  },
  {
    id: 'indexer',
    layer: 'observe',
    name: 'Indexer',
    role: 'traces · logs',
    x: 1324,
    y: 410,
    icon: 'Server',
    health: 'ok',
    rpm: 19800,
    p95: 4,
    err: 0.0,
    desc: 'Trace and log indexing tier behind the collector.',
  },
  {
    id: 'dashboards',
    layer: 'observe',
    name: 'Dashboards',
    role: 'slo views',
    x: 1324,
    y: 655,
    icon: 'ChartLine',
    health: 'ok',
    rpm: 1120,
    p95: 40,
    err: 0.0,
    desc: 'SLO dashboards, saved searches and alert views.',
  },
]

const RAW_EDGES = [
  { id: 'web-cdn', from: 'web', to: 'cdn', rpm: 8240, p95: 28, health: 'ok' },
  { id: 'mobile-cdn', from: 'mobile', to: 'cdn', rpm: 6180, p95: 44, health: 'ok' },
  { id: 'partner-cdn', from: 'partner', to: 'cdn', rpm: 4020, p95: 61, health: 'ok' },
  {
    id: 'cdn-lb',
    from: 'cdn',
    to: 'lb',
    sides: ['bottom', 'top'],
    rpm: 18440,
    p95: 12,
    health: 'ok',
    labelAt: [386, 447],
    labelAnchor: 'start',
  },
  { id: 'lb-gw', from: 'lb', to: 'gateway', rpm: 18440, p95: 9, health: 'ok' },
  { id: 'gw-checkout', from: 'gateway', to: 'checkout', rpm: 7420, p95: 84, health: 'ok' },
  { id: 'gw-catalog', from: 'gateway', to: 'catalog', rpm: 5940, p95: 340, health: 'warn' },
  { id: 'gw-auth', from: 'gateway', to: 'auth', rpm: 3080, p95: 1800, health: 'crit' },
  { id: 'checkout-pg', from: 'checkout', to: 'postgres', rpm: 5240, p95: 22, health: 'ok' },
  {
    id: 'checkout-redis',
    from: 'checkout',
    to: 'redis',
    rpm: 4980,
    p95: 290,
    health: 'warn',
    labelAt: [1008, 324],
  },
  { id: 'catalog-replica', from: 'catalog', to: 'replica', rpm: 2410, p95: 48, health: 'ok' },
  { id: 'catalog-redis', from: 'catalog', to: 'redis', rpm: 2350, p95: 310, health: 'warn' },
  { id: 'auth-redis', from: 'auth', to: 'redis', rpm: 3120, p95: 1620, health: 'crit' },
  {
    id: 'pg-replica',
    from: 'postgres',
    to: 'replica',
    sides: ['bottom', 'top'],
    rpm: 1180,
    p95: 6,
    health: 'ok',
    labelAt: [1146, 322],
    labelAnchor: 'start',
  },
  {
    id: 'gw-collector',
    from: 'gateway',
    to: 'collector',
    rpm: 18440,
    p95: 2,
    health: 'ok',
    telemetry: true,
    d: 'M 640 478 C 900 900, 1200 900, 1324 197',
  },
  {
    id: 'pg-collector',
    from: 'postgres',
    to: 'collector',
    rpm: 1180,
    p95: 3,
    health: 'ok',
    telemetry: true,
    d: 'M 1208 197 C 1250 197, 1290 197, 1324 197',
  },
  {
    id: 'redis-collector',
    from: 'redis',
    to: 'collector',
    rpm: 740,
    p95: 2,
    health: 'ok',
    telemetry: true,
    d: 'M 1208 687 C 1260 687, 1260 240, 1324 215',
  },
  {
    id: 'collector-indexer',
    from: 'collector',
    to: 'indexer',
    sides: ['bottom', 'top'],
    rpm: 19800,
    p95: 4,
    health: 'ok',
  },
  {
    id: 'indexer-dash',
    from: 'indexer',
    to: 'dashboards',
    sides: ['bottom', 'top'],
    rpm: 1120,
    p95: 40,
    health: 'ok',
  },
]

export const NODE_BY_ID = Object.fromEntries(NODES.map((node) => [node.id, node]))

export const LAYER_BY_ID = Object.fromEntries(LAYERS.map((layer) => [layer.id, layer]))

export function anchor(node, side) {
  const cx = node.x + NODE_W / 2
  const cy = node.y + NODE_H / 2
  if (side === 'top') return [cx, node.y]
  if (side === 'bottom') return [cx, node.y + NODE_H]
  if (side === 'left') return [node.x, cy]
  return [node.x + NODE_W, cy]
}

function buildPath(edge) {
  if (edge.d) return { d: edge.d, mid: null }

  const a = NODE_BY_ID[edge.from]
  const b = NODE_BY_ID[edge.to]
  const sideA = edge.sides?.[0] ?? 'right'
  const sideB = edge.sides?.[1] ?? 'left'
  const [sx, sy] = anchor(a, sideA)
  const [tx, ty] = anchor(b, sideB)

  let c1x = sx
  let c1y = sy
  let c2x = tx
  let c2y = ty

  if (sideA === 'right' || sideA === 'left') {
    if (sideB === 'right' || sideB === 'left') {
      const dx = Math.max(38, Math.abs(tx - sx) * 0.45)
      c1x = sx + (sideA === 'right' ? dx : -dx)
      c2x = tx + (sideB === 'left' ? -dx : dx)
    } else {
      const dy = Math.max(30, Math.abs(ty - sy) * 0.5)
      c1x = sx + 44
      c2y = ty + (sideB === 'top' ? -dy : dy)
    }
  } else {
    const dy = Math.max(30, Math.abs(ty - sy) * 0.5)
    c1y = sy + (sideA === 'bottom' ? dy : -dy)
    if (sideB === 'top' || sideB === 'bottom') {
      c2y = ty + (sideB === 'top' ? -dy : dy)
    } else {
      c2x = tx + (sideB === 'left' ? -44 : 44)
    }
  }

  const mid = [
    (sx + 3 * c1x + 3 * c2x + tx) / 8,
    (sy + 3 * c1y + 3 * c2y + ty) / 8,
  ]

  return {
    d: `M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${tx} ${ty}`,
    mid,
  }
}

export const EDGES = RAW_EDGES.map((edge) => {
  const geometry = buildPath(edge)
  return {
    ...edge,
    d: geometry.d,
    mid: geometry.mid,
    labelAt: edge.labelAt ?? geometry.mid,
    labelAnchor: edge.labelAnchor ?? 'middle',
  }
})

export function rate(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return `${n}`
}

export function formatRate(n) {
  return `${rate(n)}/min`
}

export function latency(ms) {
  if (ms >= 1000) return `${(ms / 1000).toFixed(1)} s`
  return `${ms} ms`
}

export function healthLabel(health) {
  if (health === 'crit') return 'Critical'
  if (health === 'warn') return 'Degraded'
  return 'Healthy'
}
