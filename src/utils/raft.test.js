/* eslint-env jest */
/* eslint-disable no-loop-func -- each callback runs before the next iteration */
import { createCluster, describe as summarize, step, toggleNode } from './raft'

const seeded = (seed) => {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

const run = (cluster, ms, random, check = () => {}) => {
  for (let t = 0; t < ms; t += 16) {
    step(cluster, 16, random)
    check()
  }
}

const leaders = (cluster) =>
  cluster.nodes.filter((node) => node.up && node.role === 'leader')

test('a healthy cluster keeps its leader', () => {
  const random = seeded(7)
  const cluster = createCluster(random)
  run(cluster, 120000, random)
  expect(leaders(cluster).map((node) => node.id)).toEqual([0])
  expect(cluster.nodes.every((node) => node.term === 1)).toBe(true)
})

test('a new leader takes over after a crash', () => {
  const random = seeded(11)
  const cluster = createCluster(random)
  toggleNode(cluster, 0, random)
  run(cluster, 60000, random)
  expect(leaders(cluster)).toHaveLength(1)
  expect(leaders(cluster)[0].term).toBeGreaterThan(1)
})

test('a minority cannot elect a leader', () => {
  const random = seeded(3)
  const cluster = createCluster(random)
  ;[0, 1, 2].forEach((id) => toggleNode(cluster, id, random))
  run(cluster, 60000, random, () => expect(leaders(cluster)).toHaveLength(0))
  expect(summarize(cluster)).toMatch(/No majority/)
})

test('no term ever has two leaders, whatever crashes', () => {
  for (let seed = 1; seed <= 40; seed += 1) {
    const random = seeded(seed)
    const cluster = createCluster(random)
    const leaderOf = {}
    let clashes = 0
    for (let i = 0; i < 40; i += 1) {
      toggleNode(cluster, Math.floor(random() * 5), random)
      run(cluster, random() * 9000, random, () => {
        leaders(cluster).forEach(({ id, term }) => {
          if (leaderOf[term] === undefined) leaderOf[term] = id
          if (leaderOf[term] !== id) clashes += 1
        })
      })
    }
    expect(clashes).toBe(0)
  }
})
