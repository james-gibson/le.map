import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Layers, Maximize2, Minus, MousePointer2, Play, Plus } from 'lucide-react'
import {
  EDGES,
  NODES,
  NODE_BY_ID,
  NODE_H,
  NODE_W,
  VIEW,
  ZONES,
  healthLabel,
  latency,
  rate,
} from '@/data/topology'
import { NodeIcon } from './node-icons'
import NodeInspector from './node-inspector'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function flowDuration(edge) {
  if (edge.telemetry) return 3.4
  if (edge.rpm > 12000) return 1.05
  if (edge.rpm > 4000) return 1.35
  return 1.85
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

  const orderedEdges = useMemo(
    () => [...EDGES].sort((a, b) => Number(Boolean(b.telemetry)) - Number(Boolean(a.telemetry))),
    [],
  )

  return (
    <div className="map-frame">
      <div className="map-toolbar">
        <div className="flex min-w-0 items-center gap-2">
          <span className="live-pip" />
          <span className="truncate text-[12.5px] font-medium tracking-tight">storefront-path</span>
          <span className="env-chip">prod</span>
          <span className="hidden text-[10px] text-faint md:inline">us-east-1</span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="mr-1.5 hidden text-[10px] text-faint lg:inline">
            drag to pan · scroll to zoom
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
          aria-label="Live service flow map"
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
            {ZONES.map((zone) => {
              const zoneActive = zone.layers.some((layer) => enabledSet.has(layer))
              const zoneNodes = NODES.filter(
                (node) => zone.layers.includes(node.layer) && activeNodes.has(node.id),
              ).length
              const zoneTotal = NODES.filter((node) => zone.layers.includes(node.layer)).length
              return (
                <g key={zone.id} className={`zone ${zoneActive ? 'is-live' : 'is-off'}`}>
                  <rect
                    className="zone-rect"
                    x={zone.x}
                    y={zone.y}
                    width={zone.w}
                    height={zone.h}
                    rx={22}
                  />
                  <text className="zone-label" x={zone.x + 22} y={zone.y + 32}>
                    {zone.label}
                  </text>
                  <text className="zone-count" x={zone.x + zone.w - 22} y={zone.y + 32}>
                    {zoneActive
                      ? zoneNodes === zoneTotal
                        ? `${zoneTotal} live`
                        : `${zoneNodes} live · ${zoneTotal - zoneNodes} hidden`
                      : 'layer off'}
                  </text>
                </g>
              )
            })}

            <g className="edge-layer">
              {orderedEdges.map((edge) => {
                const active = activeNodes.has(edge.from) && activeNodes.has(edge.to)
                const dim = active && edgeDim(edge)
                const color = edge.telemetry ? 'var(--tel)' : `var(--h-${edge.health})`
                return (
                  <g
                    key={edge.id}
                    className={[
                      'edge',
                      active ? 'is-active' : 'is-ghost',
                      edge.telemetry ? 'is-telemetry' : '',
                      dim ? 'is-dim' : '',
                      hoverEdge === edge.id ? 'is-hovered' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ '--edge-color': color, '--flow-dur': `${flowDuration(edge)}s` }}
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
                            {`${NODE_BY_ID[edge.from].name} → ${NODE_BY_ID[edge.to].name} · ${rate(
                              edge.rpm,
                            )}/min · ${latency(edge.p95)}`}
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
                .filter((edge) => !edge.telemetry && edge.labelAt)
                .map((edge) => {
                  const [x, y] = edge.labelAt
                  const dim = edgeDim(edge)
                  return (
                    <g
                      key={edge.id}
                      className={`edge-label ${dim ? 'is-dim' : ''} ${
                        hoverEdge === edge.id ? 'is-hovered' : ''
                      }`}
                    >
                      <text x={x} y={y - 2} textAnchor={edge.labelAnchor}>
                        <tspan className="edge-label-main">{rate(edge.rpm)}</tspan>
                        <tspan x={x} dy={11} className="edge-label-sub">
                          {latency(edge.p95)}
                        </tspan>
                      </text>
                    </g>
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
                      active ? 'is-active' : 'is-ghost',
                      selected === node.id ? 'is-selected' : '',
                      dim ? 'is-dim' : '',
                      hoverNode === node.id ? 'is-hovered' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    role="button"
                    tabIndex={active ? 0 : -1}
                    aria-label={`${node.name}, ${healthLabel(node.health)}`}
                    aria-pressed={selected === node.id}
                    onClick={(event) => {
                      event.stopPropagation()
                      if (active) onSelect(node.id)
                    }}
                    onPointerEnter={() => active && setHoverNode(node.id)}
                    onPointerLeave={() => setHoverNode((current) => (current === node.id ? null : current))}
                    onKeyDown={(event) => {
                      if (!active) return
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onSelect(node.id)
                      }
                    }}
                  >
                    <title>{`${node.name} — ${healthLabel(node.health)} · ${latency(node.p95)}`}</title>
                    <rect className="node-shell" width={NODE_W} height={NODE_H} rx={15} />
                    <g className="node-content">
                      <rect className="node-icon-bg" x={12} y={19} width={30} height={30} rx={9} />
                      <g transform="translate(19 26)" className="node-icon">
                        <NodeIcon name={node.icon} size={16} strokeWidth={1.7} />
                      </g>
                      <text className="node-name" x={53} y={33}>
                        {node.name}
                      </text>
                      <text className="node-role" x={53} y={50}>
                        {node.role}
                      </text>
                      <circle className={`node-dot ${node.health}`} cx={NODE_W - 16} cy={15} r={3.3} />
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
