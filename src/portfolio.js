const about = {
  name: 'Tanay Raj',
  headline: 'I work on distributed systems and machine learning.',
}

const links = [
  { label: 'GitHub', url: 'https://github.com/tanay13' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/tanay-raj' },
  { label: 'X', url: 'https://x.com/tanayhere' },
  // { label: 'Resume', url: '' },
]

const projects = [
  {
    name: 'Distributed Video Search',
    description:
      'Search hours of video in plain English and get back the exact moment. On a team of three, I built the API, the job queue and the worker pipeline. Kill a worker mid-job and another takes over its segment within about five seconds, with stored results identical to a run that never crashed.',
    stack: ['Python', 'FastAPI', 'RabbitMQ', 'PostgreSQL', 'Docker'],
    links: [
      {
        label: 'Code',
        url: 'https://github.com/tanay13/distributed-video-search',
      },
      { label: 'Demo video', url: 'https://youtu.be/fcFqwr2wwvo' },
    ],
  },
  {
    name: 'SemEval-2027 DiCo-NLI',
    description:
      'Given two phrases, predict whether they mean the same thing or which one implies the other. On a team of three, I fine-tuned Qwen2.5 (1.5B and 7B) with LoRA and compared it with prompting. The 7B model reached 0.835 weighted F1 on the development set, against 0.537 with 8-shot prompting. A variant trained for consistency is part of our final 0.847 ensemble.',
    stack: ['Python', 'LoRA', 'Qwen2.5', 'Slurm'],
    links: [{ label: 'Code', url: 'https://github.com/tanay13/NLP-SemEval' }],
  },
  {
    name: 'GlitchMesh',
    description:
      'A fault-injection proxy for finding out how microservices fail. It adds latency, errors and dropped connections at the HTTP layer, and packet loss or blocked hosts in the kernel through tc/netem and iptables. Network rules are journaled to disk, so a crash mid-experiment is cleaned up on restart.',
    stack: ['Go', 'Linux networking', 'Docker'],
    links: [{ label: 'Code', url: 'https://github.com/tanay13/GlitchMesh' }],
  },
  {
    name: 'Raft consensus',
    description:
      'Leader election, log replication, persistence and snapshotting, written for the labs of MIT 6.5840, Distributed Systems. The same repository has my MapReduce and a key/value server with a distributed lock on top.',
    stack: ['Go', 'Concurrency', 'RPC'],
    links: [{ label: 'Code', url: 'https://github.com/tanay13/MIT-6.5840' }],
  },
  {
    name: 'Raven',
    description:
      'A chess engine written from scratch, with bitboards, alpha-beta search and a Zobrist-hashed transposition table. In 50-game matches against Stockfish limited to Elo 1400, its wins went from 7 to 15 with better move ordering, then to 22 with the transposition table.',
    stack: ['C++', 'Bitboards', 'UCI'],
    links: [
      { label: 'Code', url: 'https://github.com/tanay13/raven' },
      { label: 'Write-up', url: '/blog/chess-engine' },
    ],
  },
  {
    name: 'CostGuard',
    description:
      'Compares the CPU and memory a Kubernetes workload requests with its p95 usage, works out better values, and opens a GitHub pull request with the change.',
    stack: ['Go', 'Kubernetes', 'TypeScript'],
    links: [{ label: 'Code', url: 'https://github.com/tanay13/costguard' }],
  },
]

const smallerProjects = [
  {
    name: 'CareFlow',
    description:
      'A hackathon agent that plans church care visits. Code checks every plan, and a person approves it.',
    url: 'https://github.com/tanay13/careflow-gloo-hack',
  },
  {
    name: 'Codetropy',
    description:
      'Plagiarism monitoring for hackathons: an npm package, a Redis-backed server and a dashboard.',
    url: 'https://github.com/tanay13/codetropy',
  },
]

const blogs = [
  {
    title: 'Building Raven: Notes from Writing a Chess Engine',
    description:
      'Bitboards, alpha-beta pruning, move ordering and transposition tables, and the mistakes I made along the way.',
    url: '/blog/chess-engine',
    date: '2026-05-26',
    platform: 'Personal Blog',
    isExternal: false,
    featured: true,
  },
  {
    title: 'Understanding SIMD: Guide to Vectorized Computing',
    description:
      'How one instruction can work on many values at once, and how to use that for faster code.',
    url: 'https://baremetalbytes.hashnode.dev/understanding-simd-guide-to-vectorized-computing',
    date: '2025-03-24',
    platform: 'Hashnode',
    isExternal: true,
    featured: true,
  },
]

const contact = {
  email: 'tanay.raj76@gmail.com',
}

export { about, links, projects, smallerProjects, blogs, contact }
