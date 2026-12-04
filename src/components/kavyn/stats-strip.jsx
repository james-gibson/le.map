import { Activity, Boxes, Gauge, Waypoints } from 'lucide-react'
import { rate } from '@/data/topology'

const SPARK = [7, 10, 9, 13, 12, 15, 14, 18, 16, 19, 18, 21, 20, 22, 21, 23]

function ThroughputSpark({ active }) {
  const width = 58
  const height = 16
  const max = Math.max(...SPARK)
  const points = SPARK.map((value, index) => {
    const x = (index / (SPARK.length - 1)) * width
    const y = height - (value / max) * (height - 3) - 1
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
  return (
    <svg
      className={`stat-spark ${active ? 'is-on' : ''}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export default function StatsStrip({
  nodesCount,
  nodesTotal,
  flowsCount,
  flowsTotal,
  throughput,
  signals,
  enabledCount,
  layerTotal,
}) {
  const critical = signals.filter((node) => node.health === 'crit').length
  const degraded = signals.filter((node) => node.health === 'warn').length
  const tone = critical ? 'crit' : degraded ? 'warn' : 'ok'
  const signalSub = critical
    ? `${critical} critical · ${degraded} degraded`
    : degraded
      ? `${degraded} degraded`
      : 'all clear'

  return (
    <div className="stats-strip">
      <div className="stat">
        <div className="stat-head">
          <span className="stat-label">Nodes</span>
          <Boxes size={10} className="text-faint" />
        </div>
        <div className="stat-value-row">
          <span className="stat-value">{nodesCount}</span>
          <span className="stat-total">/ {nodesTotal}</span>
        </div>
        <div className="stat-foot">
          <span className="stat-sub">
            {enabledCount} / {layerTotal} layers live
          </span>
          <span className="stat-meter" aria-hidden="true">
            {Array.from({ length: layerTotal }, (_, index) => (
              <span key={index} className={index < enabledCount ? 'is-on' : ''} />
            ))}
          </span>
        </div>
      </div>

      <div className="stat">
        <div className="stat-head">
          <span className="stat-label">Flows</span>
          <Waypoints size={10} className="text-faint" />
        </div>
        <div className="stat-value-row">
          <span className="stat-value">{flowsCount}</span>
          <span className="stat-total">/ {flowsTotal}</span>
        </div>
        <span className="stat-sub">routes drawn between live nodes</span>
      </div>

      <div className="stat">
        <div className="stat-head">
          <span className="stat-label">Throughput</span>
          <Gauge size={10} className="text-faint" />
        </div>
        <div className="stat-value-row">
          <span className="stat-value">{rate(throughput)}</span>
          <span className="stat-total">req/min</span>
        </div>
        <div className="stat-foot">
          <span className="stat-sub">from ingress</span>
          <ThroughputSpark active={throughput > 0} />
        </div>
      </div>

      <div className={`stat stat-signal ${tone}`}>
        <div className="stat-head">
          <span className="stat-label">Signals</span>
          <Activity size={10} className="text-faint" />
        </div>
        <div className="stat-value-row">
          <span className={`stat-value ${tone}`}>{signals.length}</span>
          <span className="stat-total">{signals.length === 1 ? 'node' : 'nodes'}</span>
          <span className={`signal-dot ${tone} ml-auto`} />
        </div>
        <span className="stat-sub">{signalSub}</span>
      </div>
    </div>
  )
}
