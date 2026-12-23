import { useEffect, useReducer, useRef } from 'react'
import { createCluster, describe, step, toggleNode } from '../../utils/raft'
import './RaftCluster.css'

const CENTER = 150
const ORBIT = 108
const RADIUS = 21
const RING = 27
const RING_LENGTH = 2 * Math.PI * RING

const POINTS = Array.from({ length: 5 }, (_, i) => {
  const angle = (i / 5) * 2 * Math.PI - Math.PI / 2
  return {
    x: CENTER + ORBIT * Math.cos(angle),
    y: CENTER + 8 + ORBIT * Math.sin(angle),
  }
})

const EDGES = POINTS.flatMap((a, i) =>
  POINTS.slice(i + 1).map((b, j) => ({ id: `${i}-${i + j + 1}`, a, b }))
)

const RaftCluster = () => {
  const clusterRef = useRef(null)
  const figureRef = useRef(null)
  const [, redraw] = useReducer((n) => n + 1, 0)

  if (!clusterRef.current) clusterRef.current = createCluster()
  const cluster = clusterRef.current

  useEffect(() => {
    let frame
    let last = null

    const tick = (now) => {
      // Clamp so a sleeping tab resumes where it left off.
      if (last !== null) step(clusterRef.current, Math.min(now - last, 50))
      last = now
      redraw()
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = null
      if (entry.isIntersecting) frame = requestAnimationFrame(tick)
    })
    observer.observe(figureRef.current)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  const toggle = (id) => {
    toggleNode(clusterRef.current, id)
    redraw()
  }

  return (
    <figure className="raft" ref={figureRef}>
      <svg viewBox="0 0 300 300" role="group" aria-label="Raft cluster">
        {EDGES.map(({ id, a, b }) => (
          <line
            key={id}
            className="raft__edge"
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
          />
        ))}

        {cluster.messages.map(({ id, type, from, to, progress }) => (
          <circle
            key={id}
            className={`raft__message raft__message--${type}`}
            r="3.5"
            cx={POINTS[from].x + (POINTS[to].x - POINTS[from].x) * progress}
            cy={POINTS[from].y + (POINTS[to].y - POINTS[from].y) * progress}
          />
        ))}

        {cluster.nodes.map((node) => {
          const { x, y } = POINTS[node.id]
          const state = node.up ? node.role : 'down'
          const left = Math.max(node.remaining / node.timeout, 0)
          return (
            <g
              key={node.id}
              className={`raft__node raft__node--${state}`}
              transform={`translate(${x} ${y})`}
              role="button"
              tabIndex={0}
              aria-label={`Node ${node.id + 1}, ${state}. ${
                node.up ? 'Take down' : 'Bring back'
              }`}
              onClick={() => toggle(node.id)}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return
                event.preventDefault()
                toggle(node.id)
              }}
            >
              <circle className="raft__hit" r="34" />
              <circle className="raft__body" r={RADIUS} />
              {node.up && node.role !== 'leader' && (
                <circle
                  className="raft__timer"
                  r={RING}
                  transform="rotate(-90)"
                  strokeDasharray={`${left * RING_LENGTH} ${RING_LENGTH}`}
                />
              )}
              <text textAnchor="middle" dy="0.35em">
                {node.id + 1}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption>
        <span className="raft__status" aria-live="polite">
          {describe(cluster)}
        </span>
        <span>A live Raft cluster. Click a node to take it down.</span>
      </figcaption>
    </figure>
  )
}

export default RaftCluster
