import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownLeft, ArrowUpRight, X } from 'lucide-react'
import {
  LAYER_BY_ID,
  NODE_BY_ID,
  formatRate,
  healthLabel,
  latency,
  rate,
} from '@/data/topology'
import { NodeIcon } from './node-icons'

function sparkSeries(node) {
  let seed = 0
  for (const ch of node.id) seed += ch.charCodeAt(0)
  return Array.from({ length: 22 }, (_, i) => {
    const t = seed * 0.13 + i * 1.7
    const v = 0.52 + 0.28 * Math.sin(t) + 0.13 * Math.cos(t * 0.42)
    return Math.max(0.08, Math.min(1, v))
  })
}

export default function NodeInspector({ node, edges, onSelect, onClose }) {
  return (
    <AnimatePresence>
      {node ? (
        <motion.aside
          initial={{ opacity: 0, x: 14, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 14, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }}
          className="node-inspector"
          aria-label={`${node.name} details`}
        >
          <div className="inspector-head">
            <div className={`inspector-icon health-bg-${node.health}`}>
              <NodeIcon name={node.icon} size={16} strokeWidth={1.7} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate text-[13.5px] font-semibold tracking-tight">{node.name}</h3>
                <span className={`signal-dot ${node.health}`} />
              </div>
              <p className="truncate text-[10px] text-mute">
                {node.role} · {LAYER_BY_ID[node.layer]?.name}
              </p>
            </div>
            <button type="button" className="icon-btn size-6" onClick={onClose} aria-label="Close details">
              <X size={13} />
            </button>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-mute">{node.desc}</p>

          <div className="mt-3 flex items-center justify-between">
            <span className={`health-pill ${node.health}`}>
              <span className="signal-dot" />
              {healthLabel(node.health)}
            </span>
            <span className="text-[9px] uppercase tracking-[0.14em] text-faint">last 30 min</span>
          </div>

          <div className="inspector-metrics">
            <div>
              <span>Ingress</span>
              <b>
                {rate(node.rpm)}
                <i>/min</i>
              </b>
            </div>
            <div>
              <span>p95</span>
              <b>{latency(node.p95)}</b>
            </div>
            <div>
              <span>Errors</span>
              <b>{node.err === 0 ? '0' : node.err}%</b>
            </div>
          </div>

          <div className={`inspector-spark ${node.health}`} aria-hidden="true">
            <svg viewBox="0 0 112 30" preserveAspectRatio="none">
              <path
                d={sparkSeries(node)
                  .map((v, i, all) => {
                    const x = (i / (all.length - 1)) * 112
                    const y = 28 - v * 26
                    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
                  })
                  .join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="mt-3.5">
            <div className="flex items-center justify-between">
              <span className="inspector-kicker">Connections</span>
              <span className="font-mono text-[9px] text-faint">
                {edges.filter((e) => e.from === node.id || e.to === node.id).length}
              </span>
            </div>
            <div className="inspector-connections">
              {edges
                .filter((e) => e.from === node.id || e.to === node.id)
                .map((edge) => {
                  const outgoing = edge.from === node.id
                  const peer = NODE_BY_ID[outgoing ? edge.to : edge.from]
                  return (
                    <button
                      key={edge.id}
                      type="button"
                      className="connection-row"
                      onClick={() => onSelect(peer.id)}
                      title={`Inspect ${peer.name}`}
                    >
                      <span className={`conn-arrow ${outgoing ? 'out' : 'in'}`}>
                        {outgoing ? <ArrowUpRight size={11} /> : <ArrowDownLeft size={11} />}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-left">{peer.name}</span>
                      <span className={`signal-dot ${edge.health}`} />
                      <span className="font-mono text-[9px] text-faint">{formatRate(edge.rpm)}</span>
                    </button>
                  )
                })}
              {edges.filter((e) => e.from === node.id || e.to === node.id).length === 0 ? (
                <p className="px-1 py-2 text-[10px] text-faint">
                  No live connections beneath the enabled layers.
                </p>
              ) : null}
            </div>
          </div>

          <p className="inspector-foot">Walk the map by picking a connection.</p>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
