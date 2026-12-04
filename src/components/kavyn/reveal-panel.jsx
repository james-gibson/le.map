import { Fragment } from 'react'
import { ArrowUpRight, ChevronRight, Play, RotateCcw } from 'lucide-react'
import { LAYERS, statusLabel } from '@/data/topology'
import { NODE_ICONS } from './node-icon-set'

const PRESETS = [
  {
    id: 'all',
    label: 'All',
    layers: LAYERS.map((layer) => layer.id),
    title: 'Reveal every layer',
  },
  {
    id: 'lab',
    label: 'Lab',
    layers: ['control', 'probes', 'trust', 'index'],
    title: 'Reveal the running lab, leave the sites hidden',
  },
  { id: 'none', label: 'None', layers: [], title: 'Hide every layer' },
]

function sameLayers(a, b) {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

export default function RevealPanel({
  enabled,
  onToggle,
  onPreset,
  onReplay,
  replaying,
  signals,
  onSelectSignal,
}) {
  return (
    <aside className="reveal-panel" aria-label="Layer controls">
      <div className="reveal-top">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="section-kicker">Reveal</p>
            <h2 className="mt-1 text-[17px] font-semibold tracking-[-0.02em]">Reveal the lab</h2>
            <p className="mt-1.5 max-w-[220px] text-[11px] leading-relaxed text-mute">
              Turn a layer on to draw its rows and the claims between them.
            </p>
          </div>
          <button
            type="button"
            className="replay-btn"
            onClick={onReplay}
            title="Replay the reveal, layer by layer"
          >
            {replaying ? (
              <RotateCcw size={11.5} className="animate-spin" />
            ) : (
              <Play size={11.5} fill="currentColor" />
            )}
            <span>{replaying ? 'Revealing' : 'Replay'}</span>
          </button>
        </div>

        <div className="layer-meter">
          <div className="flex flex-1 gap-1">
            {LAYERS.map((layer) => (
              <span
                key={layer.id}
                className={`meter-seg ${enabled.includes(layer.id) ? 'is-on' : ''}`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="font-mono text-[9.5px] text-faint">
            {enabled.length} / {LAYERS.length} live
          </span>
        </div>

        <div className="layer-list">
          {LAYERS.map((layer, index) => {
            const on = enabled.includes(layer.id)
            const Icon = NODE_ICONS[layer.icon]
            const showGroup = index === 0 || LAYERS[index - 1].group !== layer.group
            return (
              <Fragment key={layer.id}>
                {showGroup ? <div className="layer-group">{layer.group}</div> : null}
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  className={`layer-row ${on ? 'is-on' : ''}`}
                  onClick={() => onToggle(layer.id)}
                >
                  <span className="layer-icon">
                    <Icon size={14} strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="layer-name">{layer.name}</span>
                    <span className="layer-hint">{layer.hint}</span>
                  </span>
                  <span className="toggle" data-on={on} aria-hidden="true">
                    <span className="toggle-knob" />
                  </span>
                </button>
              </Fragment>
            )
          })}
        </div>

        <div className="preset-row" role="group" aria-label="Layer presets">
          {PRESETS.map((preset) => {
            const active = sameLayers([...enabled].sort(), [...preset.layers].sort())
            return (
              <button
                key={preset.id}
                type="button"
                className={`preset-btn ${active ? 'is-active' : ''}`}
                onClick={() => onPreset(preset.layers)}
                title={preset.title}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="reveal-bottom">
        <div>
          <div className="flex items-center justify-between">
            <p className="section-kicker">Open</p>
            <span className="font-mono text-[9px] text-faint">
              {signals.length === 0 ? 'clear' : `${signals.length} open`}
            </span>
          </div>
          <div className="mt-1.5 space-y-0.5">
            {signals.length === 0 ? (
              <p className="rounded-lg border border-line bg-panel2/40 px-2.5 py-2 text-[10px] text-mute">
                No local-only or proposed rows beneath the enabled layers.
              </p>
            ) : (
              signals.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  className="signal-row"
                  onClick={() => onSelectSignal(node.id)}
                  title={`Inspect ${node.entity} — ${statusLabel(node.status)}`}
                >
                  <span className={`signal-dot ${node.status}`} />
                  <span className="flex-1 truncate text-left text-[11px]">{node.entity}</span>
                  <span className="text-[9.5px] text-faint">{statusLabel(node.status)}</span>
                  <ChevronRight size={11} className="text-faint" />
                </button>
              ))
            )}
          </div>
        </div>

        <div className="legend">
          <p className="section-kicker">Surface</p>
          <div className="mt-1.5 grid grid-cols-2 gap-x-2 gap-y-1">
            <span className="legend-item">
              <span className="signal-dot live" /> Published
            </span>
            <span className="legend-item">
              <span className="signal-dot source" /> Source
            </span>
            <span className="legend-item">
              <span className="signal-dot local" /> Local only
            </span>
            <span className="legend-item">
              <span className="signal-dot proposal" /> Proposal
            </span>
          </div>

          <p className="section-kicker mt-3">Claims</p>
          <div className="mt-1.5 space-y-1">
            <div className="claim-item">
              <span className="legend-line is-cut" aria-hidden="true" />
              provenance · cut from
            </div>
            <div className="claim-item">
              <span className="legend-line is-depends" aria-hidden="true" />
              dependency · verb on hover
            </div>
            <div className="claim-item">
              <span className="legend-line is-relation" aria-hidden="true" />
              cross claim · relation
            </div>
          </div>
        </div>

        <p className="px-0.5 text-[9.5px] leading-relaxed text-faint">
          Select a node to inspect it. Every row links back to its record.
        </p>

        <a
          className="source-link"
          href="https://james-gibson.github.io/le.plot/"
          target="_blank"
          rel="noreferrer"
        >
          Source · le.plot
          <ArrowUpRight size={10} />
        </a>
      </div>
    </aside>
  )
}
