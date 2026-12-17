'use client'

import { motion } from 'framer-motion'
import {
  siApachespark,
  siClaude,
  siCmake,
  siCplusplus,
  siDocker,
  siExpress,
  siFastapi,
  siFirebase,
  siGithubactions,
  siGooglecloud,
  siGooglegemini,
  siGrafana,
  siHuggingface,
  siJavascript,
  siLanggraph,
  siLinux,
  siNeo4j,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrometheus,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siTypescript,
} from 'simple-icons'
import { TechStack, type TechItem } from '@/components/ui/tech-stack'
import SectionHeader from '@/components/SectionHeader'

// Tools without a simple-icons logo get a short text mark instead
const SKILL_GROUPS: { category: string; items: TechItem[] }[] = [
  {
    category: 'AI / ML',
    items: [
      { name: 'PyTorch', path: siPytorch.path },
      { name: 'Hugging Face', path: siHuggingface.path },
      { name: 'LangGraph', path: siLanggraph.path },
      { name: 'RAG', mark: 'RAG' },
      { name: 'LoRA / PEFT', mark: 'LoRA' },
      { name: 'LLM Evaluation', mark: 'EVAL' },
      { name: 'Embeddings & Reranking', mark: 'EMB' },
      { name: 'OpenAI', mark: 'OAI' },
      { name: 'Claude', path: siClaude.path },
      { name: 'Gemini', path: siGooglegemini.path },
    ],
  },
  {
    category: 'Languages',
    items: [
      { name: 'Python', path: siPython.path },
      { name: 'C++20', path: siCplusplus.path },
      { name: 'TypeScript', path: siTypescript.path },
      { name: 'JavaScript', path: siJavascript.path },
      { name: 'SQL', mark: 'SQL' },
    ],
  },
  {
    category: 'Full Stack',
    items: [
      { name: 'React', path: siReact.path },
      { name: 'Next.js', path: siNextdotjs.path },
      { name: 'Node.js', path: siNodedotjs.path },
      { name: 'Express', path: siExpress.path },
      { name: 'FastAPI', path: siFastapi.path },
      { name: 'WebSockets', mark: 'WS' },
    ],
  },
  {
    category: 'Data',
    items: [
      { name: 'PostgreSQL', path: siPostgresql.path },
      { name: 'Redis', path: siRedis.path },
      { name: 'Firestore', path: siFirebase.path },
      { name: 'Neo4j', path: siNeo4j.path },
      { name: 'FAISS', mark: 'FAISS' },
      { name: 'ChromaDB', mark: 'CHR' },
      { name: 'Spark', path: siApachespark.path },
    ],
  },
  {
    category: 'Systems & Quant',
    items: [
      { name: 'ITCH 5.0 / MoldUDP64', mark: 'ITCH' },
      { name: 'Avellaneda-Stoikov market making', mark: 'A-S' },
      { name: 'Backtesting', mark: 'BT' },
      { name: 'libFuzzer', mark: 'FUZZ' },
      { name: 'ASan / UBSan / TSan', mark: 'SAN' },
      { name: 'GoogleTest', mark: 'GTEST' },
      { name: 'CMake', path: siCmake.path },
    ],
  },
  {
    category: 'Cloud & Tools',
    items: [
      { name: 'GCP', path: siGooglecloud.path },
      { name: 'AWS', mark: 'AWS' },
      { name: 'Docker', path: siDocker.path },
      { name: 'GitHub Actions', path: siGithubactions.path },
      { name: 'Prometheus', path: siPrometheus.path },
      { name: 'Grafana', path: siGrafana.path },
      { name: 'Playwright', mark: 'PW' },
      { name: 'Linux', path: siLinux.path },
    ],
  },
]

export default function Skills() {
  return (
    <div>
      <SectionHeader index="02" label="tech stack" title="Skills & Tools" />

      <div className="flex flex-col">
        {SKILL_GROUPS.map((group, gIdx) => (
          <motion.div
            key={group.category}
            className="grid items-center gap-2 border-t border-white/[0.06] py-6 last:border-b md:grid-cols-[220px_1fr] md:gap-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: gIdx * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[0.6rem] tracking-[0.2em] text-neutral-600">
                {String(gIdx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-heading text-base font-light uppercase tracking-[0.12em] text-neutral-200">
                {group.category}
              </h3>
            </div>
            <TechStack items={group.items} className="justify-start py-5 md:py-6" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
