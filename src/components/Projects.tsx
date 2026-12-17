'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { CircularGallery, type GalleryItem } from '@/components/ui/circular-gallery'
import GlowCard from '@/components/GlowCard'
import SectionHeader from '@/components/SectionHeader'

const PROJECTS = [
  {
    index: '01',
    status: 'DEPLOYED',
    title: 'LLM Gateway: Multi-Provider Proxy',
    problem: 'Managing OpenAI, Anthropic, and Gemini separately created fragmented infra with inconsistent latency and no fault isolation.',
    action: 'Built a FastAPI gateway routing OpenAI, Claude, and Gemini traffic with Redis caching, circuit-breaker failover, and model cost tracking.',
    result: 'Repeated-request latency cut from 4.1s to 45ms, with latency, cost, and errors tracked in Prometheus and Grafana.',
    tags: ['FASTAPI', 'REDIS', 'PROMETHEUS', 'GRAFANA', 'DOCKER'],
    href: 'https://github.com/dhanush1-2/LLM-Gateway',
    imageUrl: '/projects/llm_gateway.png',
  },
  {
    index: '02',
    status: 'STABLE',
    title: 'Order Book: C++20 Matching Engine',
    problem: 'A matching engine has to be fast and exactly right: every fill must respect price-time priority, with no allocation on the hot path.',
    action: 'Built a C++20 engine with preallocated pools and a blocked-hash order index, then checked it with 222 tests, fuzzing, and sanitizers.',
    result: '28.8 ns per operation (34.8M ops/s) with zero divergence from a reference engine over 10M operations.',
    tags: ['C++20', 'CMAKE', 'NINJA', 'LIBFUZZER'],
    href: 'https://github.com/dhanush1-2/orderbook-cpp',
    imageUrl: '/projects/order_book.svg',
  },
  {
    index: '03',
    status: 'DEPLOYED',
    title: 'OrgMind: Multi-Agent Knowledge System',
    problem: 'Teams using Slack, Notion, and GitHub had no shared memory, so context was siloed and conflicts went undetected.',
    action: 'Orchestrated 12 LangGraph agents across Neo4j and ChromaDB, with a React and D3 interface showing entity relationships and retrieved evidence.',
    result: 'Golden-set evaluation with per-agent scoring catches accuracy regressions before release, backed by 84 async tests.',
    tags: ['LANGGRAPH', 'NEO4J', 'CHROMADB', 'FASTAPI', 'REACT'],
    href: 'https://github.com/dhanush1-2/OrgMind',
    imageUrl: '/projects/orgmind.png',
  },
  {
    index: '04',
    status: 'STABLE',
    title: 'ITCH Feed Handler: NASDAQ Market Data',
    problem: 'A full NASDAQ day is 268.7M messages, and a single lost packet can corrupt the order books built from them.',
    action: 'Built a C++20 handler for ITCH 5.0 and MoldUDP64 with loss recovery, cross-checked against a separate Python reference.',
    result: '14.41M msgs/s on one thread, with bit-identical state after recovering from 11.1M simulated losses.',
    tags: ['C++20', 'CMAKE', 'LIBFUZZER', 'PYTHON'],
    href: 'https://github.com/dhanush1-2/ITCH-Feed-Handler',
    imageUrl: '/projects/itch_feed.svg',
  },
  {
    index: '05',
    status: 'DEPLOYED',
    title: 'CRDT Workspace: Real-Time Collaboration',
    problem: 'When several people edit the same board or document at once, their changes conflict and work gets overwritten.',
    action: 'Built a Kanban and rich-text workspace on Yjs with a hand-rolled WebSocket sync server and role enforcement.',
    result: 'Real-time CRDT sync across boards and docs, saved to PostgreSQL through write-behind persistence and snapshots.',
    tags: ['NEXT.JS', 'TYPESCRIPT', 'YJS', 'POSTGRESQL', 'PRISMA'],
    href: 'https://crdt-web.onrender.com/',
    linkLabel: 'Live demo',
    imageUrl: '/projects/crdt.svg',
  },
  {
    index: '06',
    status: 'STABLE',
    title: 'PDF RAG: Cited Document Chat',
    problem: 'Chat over PDFs is hard to trust when answers carry no sources and personal data reaches the model.',
    action: 'Built hybrid retrieval from scratch (BM25, FAISS, RRF fusion, reranking) with PII masking, prompt-injection guardrails, and Gemma streaming.',
    result: 'Deterministic citations, with Hit@K and answer accuracy measured on a golden set.',
    tags: ['GEMMA', 'FAISS', 'FASTAPI', 'NEXT.JS'],
    href: 'https://github.com/dhanush1-2/RAG',
    imageUrl: '/projects/pdf_rag.svg',
  },
  {
    index: '07',
    status: 'STABLE',
    title: 'Market-Making Backtester: Avellaneda-Stoikov',
    problem: 'Backtests flatter a strategy when fills are optimistic or future data leaks in.',
    action: 'Built a C++20 backtester on NASDAQ order-level data with queue-position fills and a look-ahead audit that catches a peeking test strategy.',
    result: '5.17M events/s with byte-identical reruns. It shows the AAPL strategy losing out of sample under every fill model and seed.',
    tags: ['C++20', 'PYTHON', 'CMAKE', 'BACKTESTING'],
    href: 'https://github.com/dhanush1-2/market-making-backtester',
    imageUrl: '/projects/backtester.svg',
  },
  {
    index: '08',
    status: 'STABLE',
    title: 'Transformer: Neural Machine Translator',
    problem: 'Off-the-shelf NMT models are opaque: hard to study attention or customize training without abstraction layers in the way.',
    action: 'Implemented an 82M-parameter encoder-decoder in PyTorch with cross-attention, causal masking, weight tying, Noam scheduling, and beam search.',
    result: 'Trained on WMT14, with beam search benchmarked at 1.8x greedy latency on CPU.',
    tags: ['PYTORCH', 'ATTENTION', 'BEAM SEARCH', 'WMT14'],
    href: 'https://github.com/dhanush1-2/Transformer-model',
    imageUrl: '/projects/transformer.png',
  },
]

const GALLERY_ITEMS: GalleryItem[] = PROJECTS.map((p) => ({
  id: p.index,
  image: p.imageUrl,
  title: p.title.split(':')[0],
  caption: p.title.split(':')[1]?.trim() ?? '',
  meta: p.status,
  href: p.href,
}))

const STEP = 360 / PROJECTS.length

export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // Scrolling through the pinned track turns the ring from the first project to the last
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const target = useTransform(scrollYProgress, [0, 1], [0, STEP * (PROJECTS.length - 1)])
  const rotation = useSpring(target, { stiffness: 140, damping: 28, mass: 0.5 })

  useMotionValueEvent(rotation, 'change', (r) => {
    const i = Math.min(PROJECTS.length - 1, Math.max(0, Math.round(r / STEP)))
    setActive((prev) => (prev === i ? prev : i))
  })

  // Jump the page scroll to the point where project i faces the front
  const select = (i: number) => {
    const track = trackRef.current
    if (!track) return
    const top = track.getBoundingClientRect().top + window.scrollY
    const travel = track.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (travel * i) / (PROJECTS.length - 1), behavior: 'smooth' })
  }

  const project = PROJECTS[active]

  return (
    <div>
      <SectionHeader
        index="01"
        label="selected work"
        title="Featured Projects"
        description="LLM systems, low-latency C++ engines, and full-stack apps. Scroll to turn the ring; each card links to its code or live demo."
      />

      <div ref={trackRef} className="relative overflow-x-clip" style={{ height: `${PROJECTS.length * 45 + 100}vh` }}>
        <div className="sticky top-0 flex h-svh flex-col justify-center gap-6 pb-6 pt-28 sm:pt-24 lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center lg:gap-10 lg:pb-0">
          {/* Ring */}
          <div className="relative flex flex-col items-center gap-5">
            <CircularGallery items={GALLERY_ITEMS} rotation={rotation} activeIndex={active} onSelect={select} />

            <div className="flex items-center gap-4 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-neutral-500">
              <button
                type="button"
                onClick={() => select(Math.max(0, active - 1))}
                disabled={active === 0}
                aria-label="Previous project"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-neutral-300 transition-colors hover:border-white/30 disabled:opacity-30"
              >
                ←
              </button>
              <span className="min-w-[64px] text-center">
                <span className="text-neutral-200">{project.index}</span> / {String(PROJECTS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => select(Math.min(PROJECTS.length - 1, active + 1))}
                disabled={active === PROJECTS.length - 1}
                aria-label="Next project"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-neutral-300 transition-colors hover:border-white/30 disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>

          {/* Details for the project in front */}
          <GlowCard className="shrink-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.index}
                className="relative z-20 flex flex-col gap-4 p-5 md:p-7"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.2em]">
                  <span className="text-neutral-500">Project {project.index}</span>
                  <span className="flex items-center gap-1.5 text-neutral-400">
                    <span className={project.status === 'DEPLOYED' ? 'h-1.5 w-1.5 rounded-full bg-emerald-400' : 'h-1.5 w-1.5 rounded-full bg-neutral-400'} />
                    {project.status}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-normal leading-snug text-white">{project.title}</h3>

                <dl className="flex flex-col gap-3 text-[0.82rem] font-extralight leading-relaxed">
                  {(['problem', 'action', 'result'] as const).map((key) => (
                    <div key={key} className={key === 'result' ? 'grid grid-cols-[64px_1fr] gap-3' : 'hidden grid-cols-[64px_1fr] gap-3 sm:grid'}>
                      <dt className={key === 'result' ? 'pt-[3px] font-mono text-[0.6rem] uppercase tracking-[0.15em] text-neutral-300' : 'pt-[3px] font-mono text-[0.6rem] uppercase tracking-[0.15em] text-neutral-600'}>
                        {key}
                      </dt>
                      <dd className={key === 'result' ? 'font-light text-neutral-200' : 'text-neutral-500'}>{project[key]}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.05] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span key={t} className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[0.58rem] tracking-[0.08em] text-neutral-500">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-lg bg-neutral-100 px-3.5 py-2 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-white"
                  >
                    {project.linkLabel ?? 'GitHub'} ↗
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </GlowCard>
        </div>
      </div>
    </div>
  )
}
