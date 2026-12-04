import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownLeft, ArrowUpRight, X } from 'lucide-react'
import {
  LAYER_BY_ID,
  NODE_BY_ID,
  RUNG_LABEL,
  isSeed,
  kindLabel,
  recordUrl,
  repoUrl,
  statusLabel,
} from '@/data/topology'
import { NodeIcon } from './node-icons'

export default function NodeInspector({ node, edges, onSelect, onClose }) {
  const connections = node
    ? edges.filter((edge) => edge.from === node.id || edge.to === node.id)
    : []
  const record = node ? recordUrl(node) : null

  return (
    <AnimatePresence>
      {node ? (
        <motion.aside
          initial={{ opacity: 0, x: 14, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 14, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }}
          className="node-inspector"
          aria-label={`${node.entity} details`}
        >
          <div className="inspector-head">
            <div className={`inspector-icon status-bg-${node.status}`}>
              <NodeIcon name={node.icon} size={16} strokeWidth={1.7} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate text-[13.5px] font-semibold tracking-tight">
                  {node.entity}
                </h3>
                <span className={`signal-dot ${node.status}`} />
              </div>
              <p className="truncate text-[10px] text-mute">
                {node.role} · {LAYER_BY_ID[node.layer]?.name}
              </p>
            </div>
            <button type="button" className="icon-btn size-6" onClick={onClose} aria-label="Close details">
              <X size={13} />
            </button>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-mute">{node.note}</p>

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className={`health-pill ${node.status}`}>
              <span className="signal-dot" />
              {statusLabel(node.status)}
            </span>
            <span className="truncate text-[9px] uppercase tracking-[0.14em] text-faint">
              since {node.since ?? '—'}
            </span>
          </div>

          <div className="inspector-metrics">
            <div>
              <span>Kind</span>
              <b>{kindLabel(node)}</b>
            </div>
            <div>
              <span>{isSeed(node) ? 'Rung' : 'Language'}</span>
              <b>
                {isSeed(node)
                  ? node.rung
                    ? `${node.rung} · ${RUNG_LABEL[node.rung]}`
                    : '—'
                  : node.language}
              </b>
            </div>
            <div>
              <span>{isSeed(node) ? 'Front' : 'Ports'}</span>
              <b
                title={
                  isSeed(node)
                    ? node.front ?? undefined
                    : node.ports?.length
                      ? node.ports.map((entry) => entry.port).join(', ')
                      : undefined
                }
              >
                {isSeed(node)
                  ? node.front ?? '—'
                  : node.ports?.length
                    ? node.ports.length
                    : '—'}
              </b>
            </div>
          </div>

          {!isSeed(node) && node.ports?.length ? (
            <div className="inspector-ports">
              {node.ports.map((entry) => (
                <span key={entry.port} title={entry.purpose}>
                  <b>{entry.port}</b> {entry.purpose}
                </span>
              ))}
            </div>
          ) : null}

          {isSeed(node) && node.ships?.length ? (
            <div className="inspector-ships">
              <span className="inspector-kicker">Ships</span>
              <span>{node.ships.join(' · ')}</span>
            </div>
          ) : null}

          {node.provides ? <p className="inspector-provides">{node.provides}</p> : null}

          <div className="inspector-source">
            {record ? (
              <a href={record} target="_blank" rel="noreferrer">
                le.plot record ↗
              </a>
            ) : null}
            {node.live && node.live !== (record ? record.replace(/\/$/, '') : '') ? (
              <a href={node.live} target="_blank" rel="noreferrer">
                site ↗
              </a>
            ) : null}
            {repoUrl(node) ? (
              <a href={repoUrl(node)} target="_blank" rel="noreferrer">
                source ↗
              </a>
            ) : null}
            {node.localOnly ? <span>local only</span> : null}
          </div>

          <div className="mt-3.5">
            <div className="flex items-center justify-between">
              <span className="inspector-kicker">Connections</span>
              <span className="font-mono text-[9px] text-faint">{connections.length}</span>
            </div>
            <div className="inspector-connections">
              {connections.map((edge) => {
                const outgoing = edge.from === node.id
                const peer = NODE_BY_ID[outgoing ? edge.to : edge.from]
                return (
                  <button
                    key={edge.id}
                    type="button"
                    className="connection-row"
                    onClick={() => onSelect(peer.id)}
                    title={`Inspect ${peer.entity}`}
                  >
                    <span className={`conn-arrow ${outgoing ? 'out' : 'in'}`}>
                      {outgoing ? <ArrowUpRight size={11} /> : <ArrowDownLeft size={11} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-left">{peer.entity}</span>
                      <span className="block truncate text-left text-[9px] text-faint">
                        {edge.verb}
                      </span>
                    </span>
                    <span className={`edge-dot ${edge.kind}`} />
                  </button>
                )
              })}
              {connections.length === 0 ? (
                <p className="px-1 py-2 text-[10px] text-faint">
                  No live claims beneath the enabled layers.
                </p>
              ) : null}
            </div>
          </div>

          <p className="inspector-foot">Every row links back to its record.</p>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
