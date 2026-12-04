import { Activity, Boxes, Gauge, Waypoints } from 'lucide-react'

export default function StatsStrip({
  nodesCount,
  nodesTotal,
  linesCount,
  linesTotal,
  portsCount,
  openNodes,
  enabledCount,
  layerTotal,
}) {
  const proposals = openNodes.filter((node) => node.status === 'proposal').length
  const locals = openNodes.filter((node) => node.status === 'local').length
  const tone = proposals ? 'crit' : locals ? 'warn' : 'ok'
  const openSub = proposals
    ? `${proposals} proposal${proposals === 1 ? '' : 's'} · ${locals} local`
    : locals
      ? `${locals} local only`
      : 'nothing local or proposed'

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
          <span className="stat-label">Claims</span>
          <Waypoints size={10} className="text-faint" />
        </div>
        <div className="stat-value-row">
          <span className="stat-value">{linesCount}</span>
          <span className="stat-total">/ {linesTotal}</span>
        </div>
        <span className="stat-sub">lines between live rows</span>
      </div>

      <div className="stat">
        <div className="stat-head">
          <span className="stat-label">Ports</span>
          <Gauge size={10} className="text-faint" />
        </div>
        <div className="stat-value-row">
          <span className="stat-value">{portsCount}</span>
          <span className="stat-total">sockets</span>
        </div>
        <span className="stat-sub">declared by live rows</span>
      </div>

      <div className={`stat stat-signal ${tone}`}>
        <div className="stat-head">
          <span className="stat-label">Open</span>
          <Activity size={10} className="text-faint" />
        </div>
        <div className="stat-value-row">
          <span className={`stat-value ${tone}`}>{openNodes.length}</span>
          <span className="stat-total">{openNodes.length === 1 ? 'row' : 'rows'}</span>
          <span className={`signal-dot ${tone} ml-auto`} />
        </div>
        <span className="stat-sub">{openSub}</span>
      </div>
    </div>
  )
}
