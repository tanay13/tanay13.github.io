/* eslint-disable no-param-reassign -- the simulation mutates its own state every frame */
/**
 * A small simulation of Raft leader election (no log, no partitions).
 * Time is in simulated milliseconds, slowed down enough to watch.
 */
export const NODE_COUNT = 5
export const MAJORITY = Math.floor(NODE_COUNT / 2) + 1

const HEARTBEAT_INTERVAL = 1900
const LATENCY = 750
const TIMEOUT_MIN = 4200
const TIMEOUT_SPREAD = 3200

const resetTimer = (node, random) => {
  node.timeout = TIMEOUT_MIN + random() * TIMEOUT_SPREAD
  node.remaining = node.timeout
}

const broadcast = (cluster, from, type) => {
  cluster.nodes.forEach((peer) => {
    if (peer.id === from.id) return
    cluster.messages.push({
      id: cluster.nextMessageId,
      type,
      from: from.id,
      to: peer.id,
      term: from.term,
      elapsed: 0,
      progress: 0,
    })
    cluster.nextMessageId += 1
  })
}

const becomeFollower = (node, term) => {
  node.role = 'follower'
  if (term > node.term) {
    node.term = term
    node.votedFor = null
  }
}

const sendHeartbeats = (cluster, node) => {
  node.heartbeatIn = HEARTBEAT_INTERVAL
  broadcast(cluster, node, 'heartbeat')
}

const startElection = (cluster, node, random) => {
  node.role = 'candidate'
  node.term += 1
  node.votedFor = node.id
  node.votes = [node.id]
  resetTimer(node, random)
  broadcast(cluster, node, 'vote-request')
}

const deliver = (cluster, message, random) => {
  const node = cluster.nodes[message.to]
  if (!node.up) return
  if (message.term > node.term) becomeFollower(node, message.term)
  if (message.term < node.term) return

  if (message.type === 'heartbeat') {
    becomeFollower(node, message.term)
    resetTimer(node, random)
  } else if (message.type === 'vote-request') {
    if (node.votedFor === null || node.votedFor === message.from) {
      node.votedFor = message.from
      resetTimer(node, random)
      cluster.messages.push({
        id: cluster.nextMessageId,
        type: 'vote',
        from: node.id,
        to: message.from,
        term: node.term,
        elapsed: 0,
        progress: 0,
      })
      cluster.nextMessageId += 1
    }
  } else if (node.role === 'candidate' && !node.votes.includes(message.from)) {
    node.votes.push(message.from)
    if (node.votes.length >= MAJORITY) {
      node.role = 'leader'
      sendHeartbeats(cluster, node)
    }
  }
}

export const createCluster = (random = Math.random) => {
  const cluster = { nodes: [], messages: [], nextMessageId: 0 }
  for (let id = 0; id < NODE_COUNT; id += 1) {
    const node = {
      id,
      up: true,
      role: id === 0 ? 'leader' : 'follower',
      term: 1,
      votedFor: 0,
      votes: [],
      heartbeatIn: 400,
    }
    resetTimer(node, random)
    cluster.nodes.push(node)
  }
  return cluster
}

export const step = (cluster, dt, random = Math.random) => {
  cluster.nodes.forEach((node) => {
    if (!node.up) return
    if (node.role === 'leader') {
      node.heartbeatIn -= dt
      if (node.heartbeatIn <= 0) sendHeartbeats(cluster, node)
      return
    }
    node.remaining -= dt
    if (node.remaining <= 0) startElection(cluster, node, random)
  })

  const inFlight = cluster.messages
  cluster.messages = []
  inFlight.forEach((message) => {
    message.elapsed += dt
    message.progress = message.elapsed / LATENCY
    if (message.progress >= 1) deliver(cluster, message, random)
    else cluster.messages.push(message)
  })
}

/** Crash or restart a node. Term and vote survive, as Raft requires. */
export const toggleNode = (cluster, id, random = Math.random) => {
  const node = cluster.nodes[id]
  node.up = !node.up
  node.role = 'follower'
  node.votes = []
  resetTimer(node, random)
  if (!node.up) {
    cluster.messages = cluster.messages.filter((m) => m.from !== id)
  }
}

export const describe = (cluster) => {
  const up = cluster.nodes.filter((node) => node.up)
  if (!up.length) return 'Every node is down.'
  const leader = up
    .filter((node) => node.role === 'leader')
    .sort((a, b) => b.term - a.term)[0]
  if (up.length < MAJORITY) {
    return leader
      ? `Node ${leader.id + 1} has lost its majority and can’t commit.`
      : 'No majority, so no one can be elected.'
  }
  if (leader) return `Node ${leader.id + 1} leads term ${leader.term}.`
  return up.some((node) => node.role === 'candidate')
    ? 'Election in progress.'
    : 'Leader lost. Waiting for a timeout.'
}
