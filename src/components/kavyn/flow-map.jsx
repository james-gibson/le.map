import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Layers, Maximize2, Minus, MousePointer2, Play, Plus } from 'lucide-react'
import {
  EDGES,
  LAYERS,
  NODES,
  NODE_BY_ID,
  NODE_H,
  NODE_W,
  RING,
  RING_START,
  RING_STEP,
  VIEW,
  ringArc,
  ringPoint,
  statusLabel,
} from '@/data/topology'
import { NodeIcon } from './node-icons'
import NodeInspector from './node-inspector'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function flowDuration(edge) {
  if (edge.kind === 'cut') return 2.5
  if (edge.kind === 'relation') return 2.15
  return 1.75
}

export default function FlowMap({ enabled, selected, onSelect, onDeselect, onReplay, replaying }) {
  const svgRef = useRef(null)
  const dragRef = useRef(null)
  const [view, setView] = useState({ k: 1, x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [hoverNode, setHoverNode] = useState(null)
  const [hoverEdge, setHoverEdge] = useState(null)

  const enabledSet = useMemo(() => new Set(enabled), [enabled])

  const activeNodes = useMemo(
    () => new Set(NODES.filter((node) => enabledSet.has(node.layer)).map((node) => node.id)),
    [enabledSet],
  )

  const activeEdges = useMemo(
    () => EDGES.filter((edge) => activeNodes.has(edge.from) && activeNodes.has(edge.to)),
    [activeNodes],
  )

  const layerRanges = useMemo(
    () =>
      LAYERS.map((layer) => {
        const indices = NODES.filter((node) => node.layer === layer.id).map((node) => node.index)
        const first = Math.min(...indices)
        const last = Math.max(...indices)
        const start = RING_START + first * RING_STEP - RING_STEP / 2 + 2.4
        const end = RING_START + last * RING_STEP + RING_STEP / 2 - 2.4
        return {
          layer,
          count: indices.length,
          on: enabledSet.has(layer.id),
          mid: (start + end) / 2,
          d: ringArc(start, end, 740, 390),
        }
      }),
    [enabledSet],
  )

  const focusNode = hoverNode ?? selected
  const focusEdge = hoverEdge ? EDGES.find((edge) => edge.id === hoverEdge) : null

  const neighbors = useMemo(() => {
    if (!focusNode) return new Set()
    const set = new Set([focusNode])
    for (const edge of activeEdges) {
      if (edge.from === focusNode) set.add(edge.to)
      if (edge.to === focusNode) set.add(edge.from)
    }
    return set
  }, [activeEdges, focusNode])

  const nodeDim = (id) => {
    if (focusEdge) return focusEdge.from !== id && focusEdge.to !== id
    if (!focusNode) return false
    return !neighbors.has(id)
  }

  const edgeDim = (edge) => {
    if (focusEdge) return edge.id !== focusEdge.id
    if (!focusNode) return false
    return edge.from !== focusNode && edge.to !== focusNode
  }

  const toUser = useCallback((event) => {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const matrix = svg.getScreenCTM()
    if (!matrix) return { x: 0, y: 0 }
    const point = svg.createSVGPoint()
    point.x = event.clientX
    point.y = event.clientY
    return point.matrixTransform(matrix.inverse())
  }, [])

  const zoomAt = useCallback((factor, cx = VIEW.w / 2, cy = VIEW.h / 2) => {
    setView((current) => {
      const k = clamp(current.k * factor, 0.7, 2.6)
      const ratio = k / current.k
      return {
        k,
        x: cx - (cx - current.x) * ratio,
        y: cy - (cy - current.y) * ratio,
      }
    })
  }, [])

  const resetView = useCallback(() => setView({ k: 1, x: 0, y: 0 }), [])

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return undefined

    const handleWheel = (event) => {
      event.preventDefault()
      const point = toUser(event)
      zoomAt(event.deltaY < 0 ? 1.12 : 0.893, point.x, point.y)
    }

    svg.addEventListener('wheel', handleWheel, { passive: false })
    return () => svg.removeEventListener('wheel', handleWheel)
  }, [toUser, zoomAt])

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onDeselect?.()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onDeselect])

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (event.target.closest('[data-node]')) return
    const point = toUser(event)
    dragRef.current = {
      sx: point.x,
      sy: point.y,
      ox: view.x,
      oy: view.y,
      moved: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    if (!drag) return
    const point = toUser(event)
    const dx = point.x - drag.sx
    const dy = point.y - drag.sy
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true
    setView((current) => ({ ...current, x: drag.ox + dx, y: drag.oy + dy }))
  }

  const endDrag = () => {
    const drag = dragRef.current
    dragRef.current = null
    setDragging(false)
    if (drag && !drag.moved) onDeselect?.()
  }

  const handleDoubleClick = (event) => {
    if (event.target.closest('[data-node]')) return
    resetView()
  }

  return (
    <div className="map-frame">
      <div className="map-toolbar">
        <div className="flex min-w-0 items-center gap-2">
          <span className="live-pip" />
          <span className="truncate text-[12.5px] font-medium tracking-tight">lab-topology</span>
          <a
            className="env-chip env-chip-link"
            href="https://james-gibson.github.io/le.plot/"
            target="_blank"
            rel="noreferrer"
            title="The source record: le.plot"
          >
            le.plot ↗
          </a>
          <span className="hidden text-[10px] text-faint md:inline">local · the machine</span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="mr-1.5 hidden text-[10px] text-faint lg:inline">
            drag · zoom · hover a line
          </span>
          <button
            type="button"
            className="zoom-btn"
            onClick={() => zoomAt(0.84)}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <Minus size={13} />
          </button>
          <button
            type="button"
            className="zoom-btn zoom-pct"
            onClick={resetView}
            aria-label="Reset zoom"
            title="Reset view"
          >
            {Math.round(view.k * 100)}%
          </button>
          <button
            type="button"
            className="zoom-btn"
            onClick={() => zoomAt(1.16)}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <Plus size={13} />
          </button>
          <button
            type="button"
            className="zoom-btn"
            onClick={resetView}
            aria-label="Fit map"
            title="Fit map"
          >
            <Maximize2 size={12.5} />
          </button>
        </div>
      </div>

      <div className="map-viewport">
        <svg
          ref={svgRef}
          className={`map-svg ${dragging ? 'is-dragging' : ''}`}
          viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
          preserveAspectRatio="xMidYMid meet"
          role="group"
          aria-label="The lab, as a dependency map"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDoubleClick={handleDoubleClick}
        >
          <defs>
            <pattern id="dot-grid" width="26" height="26" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" className="grid-dot" />
            </pattern>
          </defs>

          <rect width={VIEW.w} height={VIEW.h} fill="url(#dot-grid)" className="map-grid" />

          <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`} className="map-world">
            <g className="ring-layer" aria-hidden="true">
              <ellipse
                className="ring-orbit"
                cx={RING.cx}
                cy={RING.cy}
                rx={RING.rx}
                ry={RING.ry}
              />
              <ellipse
                className="ring-inner"
                cx={RING.cx}
                cy={RING.cy}
                rx={RING.rx * 0.62}
                ry={RING.ry * 0.62}
              />
              <ellipse
                className="ring-inner is-sm"
                cx={RING.cx}
                cy={RING.cy}
                rx={RING.rx * 0.28}
                ry={RING.ry * 0.28}
              />
              {layerRanges.map((range) => (
                <path
                  key={range.layer.id}
                  className={`ring-arc ${range.on ? 'is-on' : 'is-off'}`}
                  d={range.d}
                />
              ))}
              <circle className="ring-core" cx={RING.cx} cy={RING.cy} r={2.4} />
            </g>

            <g className="edge-layer">
              {EDGES.map((edge) => {
                const active = activeNodes.has(edge.from) && activeNodes.has(edge.to)
                const dim = active && edgeDim(edge)
                return (
                  <g
                    key={edge.id}
                    className={[
                      'edge',
                      `kind-${edge.kind}`,
                      active ? 'is-active' : 'is-ghost',
                      dim ? 'is-dim' : '',
                      hoverEdge === edge.id ? 'is-hovered' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{
                      '--edge-color': `var(--edge-${edge.kind})`,
                      '--flow-dur': `${flowDuration(edge)}s`,
                    }}
                  >
                    <path className="edge-ghost" d={edge.d} />
                    {active ? (
                      <>
                        <path className="edge-base" d={edge.d} />
                        <path className="edge-flow" d={edge.d} />
                        <path
                          className="edge-hit"
                          d={edge.d}
                          onPointerEnter={() => setHoverEdge(edge.id)}
                          onPointerLeave={() =>
                            setHoverEdge((current) => (current === edge.id ? null : current))
                          }
                        >
                          <title>
                            {`${NODE_BY_ID[edge.from].entity} → ${NODE_BY_ID[edge.to].entity} · ${edge.verb}`}
                          </title>
                        </path>
                      </>
                    ) : null}
                  </g>
                )
              })}
            </g>

            <g className="edge-label-layer" aria-hidden="true">
              {activeEdges
                .filter(
                  (edge) =>
                    edge.showLabel &&
                    edge.labelAt &&
                    (edge.always ||
                      hoverEdge === edge.id ||
                      (focusNode && (edge.from === focusNode || edge.to === focusNode))),
                )
                .map((edge) => {
                  const [x, y] = edge.labelAt
                  const dim = edgeDim(edge)
                  return (
                    <g
                      key={edge.id}
                      className={`edge-label kind-${edge.kind} ${dim ? 'is-dim' : ''} ${
                        hoverEdge === edge.id ? 'is-hovered' : ''
                      }`}
                    >
                      <text x={x} y={y + 3.5} textAnchor={edge.labelAnchor}>
                        <tspan className="edge-label-main">{edge.label || edge.verb}</tspan>
                      </text>
                    </g>
                  )
                })}
            </g>

            <g className="ring-tag-layer" aria-hidden="true">
              {layerRanges.map((range) => {
                const [x, y] = ringPoint(range.mid, 700, 360)
                return (
                  <text
                    key={range.layer.id}
                    className={`ring-tag ${range.on ? 'is-on' : 'is-off'}`}
                    x={x}
                    y={y}
                    textAnchor="middle"
                  >
                    {range.layer.name} · {range.count}
                  </text>
                )
              })}
            </g>

            <g className="node-layer">
              {NODES.map((node) => {
                const active = activeNodes.has(node.id)
                const dim = active && nodeDim(node.id)
                return (
                  <g
                    key={node.id}
                    data-node
                    transform={`translate(${node.x} ${node.y})`}
                    className={[
                      'node',
                      `status-${node.status}`,
                      active ? 'is-active' : 'is-ghost',
                      selected === node.id ? 'is-selected' : '',
                      dim ? 'is-dim' : '',
                      hoverNode === node.id ? 'is-hovered' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    role="button"
                    tabIndex={active ? 0 : -1}
                    aria-label={`${node.entity}, ${statusLabel(node.status)}`}
                    aria-pressed={selected === node.id}
                    onClick={(event) => {
                      event.stopPropagation()
                      if (active) onSelect(node.id)
                    }}
                    onPointerEnter={() => active && setHoverNode(node.id)}
                    onPointerLeave={() =>
                      setHoverNode((current) => (current === node.id ? null : current))
                    }
                    onKeyDown={(event) => {
                      if (!active) return
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onSelect(node.id)
                      }
                    }}
                  >
                    <title>{`${node.entity} — ${statusLabel(node.status)} · ${node.role}`}</title>
                    <rect className="node-shell" width={NODE_W} height={NODE_H} rx={15} />
                    <g className="node-content">
                      <rect className="node-icon-bg" x={10} y={21} width={26} height={26} rx={8} />
                      <g transform="translate(15 26)" className="node-icon">
                        <NodeIcon name={node.icon} size={16} strokeWidth={1.7} />
                      </g>
                      <text className="node-name" x={44} y={33}>
                        {node.name}
                      </text>
                      <text className="node-role" x={44} y={49}>
                        {node.role}
                      </text>
                      <circle
                        className={`node-dot ${node.status}`}
                        cx={NODE_W - 16}
                        cy={15}
                        r={3.3}
                      />
                    </g>
                  </g>
                )
              })}
            </g>
          </g>
        </svg>

        <div className="map-hint">
          <MousePointer2 size={10} />
          <span>drag to pan</span>
          <span className="opacity-40">·</span>
          <span>scroll to zoom</span>
        </div>

        {enabled.length === 0 && !replaying ? (
          <div className="map-empty" role="status">
            <div className="map-empty-card">
              <span className="map-empty-icon">
                <Layers size={15} strokeWidth={1.7} />
              </span>
              <div>
                <p className="text-[11.5px] font-medium text-tx">No layers live</p>
                <p className="mt-0.5 text-[9.5px] text-faint">
                  Turn one on, or replay the reveal from the start.
                </p>
              </div>
              <button type="button" className="map-empty-btn" onClick={onReplay}>
                <Play size={9.5} fill="currentColor" />
                Replay reveal
              </button>
            </div>
          </div>
        ) : null}

        <NodeInspector
          node={selected ? NODE_BY_ID[selected] : null}
          edges={activeEdges}
          onSelect={onSelect}
          onClose={onDeselect}
        />
      </div>
    </div>
  )
}
