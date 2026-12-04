import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import FlowMap from '@/components/kavyn/flow-map'
import RevealPanel from '@/components/kavyn/reveal-panel'
import StatsStrip from '@/components/kavyn/stats-strip'
import { GithubGlyph } from '@/components/kavyn/github-glyph'
import { EDGES, LAYERS, NODES, NODE_BY_ID, isOpen, statusLabel } from '@/data/topology'

const INITIAL_LAYERS = ['sites', 'seeds', 'control', 'probes']
const OPEN_ORDER = { proposal: 0, local: 1 }

function ordered(layers) {
  return LAYERS.filter((layer) => layers.includes(layer.id)).map((layer) => layer.id)
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M6.6 12h5.9M12.5 12l5-4.7M12.5 12l5 4.7" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="6" cy="12" r="2.1" fill="currentColor" opacity="0.55" />
        <circle cx="18.2" cy="6.8" r="2.1" fill="currentColor" opacity="0.55" />
        <circle cx="18.2" cy="17.2" r="2.1" className="brand-accent" />
      </svg>
    </span>
  )
}

export default function App() {
  const [enabled, setEnabled] = useState(INITIAL_LAYERS)
  const [selected, setSelected] = useState(null)
  const [light, setLight] = useState(false)
  const [replaying, setReplaying] = useState(false)
  const timers = useRef([])

  const activeNodes = useMemo(
    () => NODES.filter((node) => enabled.includes(node.layer)),
    [enabled],
  )
  const activeNodeIds = useMemo(() => new Set(activeNodes.map((node) => node.id)), [activeNodes])
  const activeEdges = useMemo(
    () => EDGES.filter((edge) => activeNodeIds.has(edge.from) && activeNodeIds.has(edge.to)),
    [activeNodeIds],
  )
  const openNodes = useMemo(
    () => activeNodes.filter(isOpen).sort((a, b) => OPEN_ORDER[a.status] - OPEN_ORDER[b.status]),
    [activeNodes],
  )
  const portsCount = useMemo(
    () => activeNodes.reduce((total, node) => total + (node.ports?.length ?? 0), 0),
    [activeNodes],
  )

  const proposals = openNodes.filter((node) => node.status === 'proposal').length
  const locals = openNodes.filter((node) => node.status === 'local').length
  const tone = proposals ? 'crit' : locals ? 'warn' : 'ok'

  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', light ? '#ffffff' : '#000000')
  }, [light])

  useEffect(
    () => () => {
      timers.current.forEach((timer) => clearTimeout(timer))
      timers.current = []
    },
    [],
  )

  const cancelReplay = useCallback(() => {
    timers.current.forEach((timer) => clearTimeout(timer))
    timers.current = []
    setReplaying(false)
  }, [])

  const toggleLayer = useCallback(
    (id) => {
      cancelReplay()
      setEnabled((current) =>
        ordered(current.includes(id) ? current.filter((layer) => layer !== id) : [...current, id]),
      )
      setSelected((current) =>
        current && NODE_BY_ID[current].layer === id ? null : current,
      )
    },
    [cancelReplay],
  )

  const applyPreset = useCallback(
    (layers) => {
      cancelReplay()
      setEnabled(ordered(layers))
      setSelected((current) =>
        current && layers.includes(NODE_BY_ID[current].layer) ? current : null,
      )
    },
    [cancelReplay],
  )

  const replayReveal = useCallback(() => {
    timers.current.forEach((timer) => clearTimeout(timer))
    timers.current = []
    setSelected(null)
    setEnabled([])
    setReplaying(true)

    LAYERS.forEach((layer, index) => {
      const timer = setTimeout(() => {
        setEnabled((current) => ordered([...current, layer.id]))
        if (index === LAYERS.length - 1) {
          setReplaying(false)
          timers.current = []
        }
      }, 380 + index * 560)
      timers.current.push(timer)
    })
  }, [])

  const selectNode = useCallback((id) => setSelected(id), [])
  const deselectNode = useCallback(() => setSelected(null), [])

  const statusText = openNodes.length === 0 ? 'all clear' : `${openNodes.length} open`

  return (
    <div className="app-shell">
      <h1 className="sr-only">le.map — the lab, as a map</h1>

      <header className="app-header">
        <div className="flex min-w-0 items-center gap-3">
          <a className="brand" href="./" aria-label="le.map home">
            <BrandMark />
            <span className="wordmark">
              le<span className="wordmark-dot">.</span>map
            </span>
          </a>
          <span className="header-rule hidden sm:block" />
          <span className="hidden text-[11px] text-mute sm:inline">the lab, as a map</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={`status-pill ${tone}`}
            title={
              openNodes.length === 0
                ? 'Nothing local or proposed beneath the enabled layers'
                : openNodes
                    .map((node) => `${node.entity}: ${statusLabel(node.status)}`)
                    .join(' · ')
            }
          >
            <span className={`signal-dot ${tone} pulse`} />
            <span>{statusText}</span>
          </span>
          <a
            className="icon-btn"
            href="https://github.com/james-gibson/le.map"
            target="_blank"
            rel="noreferrer"
            aria-label="View source on GitHub"
            title="View source on GitHub"
          >
            <GithubGlyph size={15} />
          </a>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setLight((value) => !value)}
            aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
            title={light ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {light ? <Moon size={14} /> : <Sun size={14} />}
          </button>
        </div>
      </header>

      <main className="app-main">
        <RevealPanel
          enabled={enabled}
          onToggle={toggleLayer}
          onPreset={applyPreset}
          onReplay={replayReveal}
          replaying={replaying}
          signals={openNodes}
          onSelectSignal={selectNode}
        />

        <section className="board" aria-label="The lab dependency map">
          <FlowMap
            enabled={enabled}
            selected={selected}
            onSelect={selectNode}
            onDeselect={deselectNode}
            onReplay={replayReveal}
            replaying={replaying}
          />
          <StatsStrip
            nodesCount={activeNodes.length}
            nodesTotal={NODES.length}
            linesCount={activeEdges.length}
            linesTotal={EDGES.length}
            portsCount={portsCount}
            openNodes={openNodes}
            enabledCount={enabled.length}
            layerTotal={LAYERS.length}
          />
        </section>
      </main>
    </div>
  )
}
