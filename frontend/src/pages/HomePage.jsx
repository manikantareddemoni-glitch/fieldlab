import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  BookOpen,
  Briefcase,
  Compass,
  Cpu,
  FileBarChart2,
  GitBranch,
  KeyRound,
  Layers,
  MoveUpRight,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import HeroManifoldCanvas from '../components/HeroManifoldCanvas'
import { AnimatedNumber, KpiCard } from '../components/MotionPrimitives'

const SUBSCRIPTS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
const toSub = (n) => String(n).replace(/[0-9]/g, (d) => SUBSCRIPTS[d] || d)

const SECTION_CARDS = [
  { id: 'Algebra Intro', num: '01', group: 'fields', stage: 'Stage 1 • Foundations', title: 'Linear Algebra & Fields', desc: 'Why vector spaces rely on scalar fields ℝ and prime modular Galois fields ℤₚ.', icon: Sparkles },
  { id: 'Field Checker', num: '02', group: 'fields', stage: 'Stage 1 • Interactive Lab', title: 'Field Checker (ℤₙ)', desc: 'Verify all 7 axioms, inspect Cayley addition/multiplication matrices, and ring graphs.', icon: ShieldCheck },
  { id: 'Axiom Proofs', num: '03', group: 'fields', stage: 'Stage 1 • Proof Deep-Dive', title: 'Field Axioms & Proofs', desc: 'Inspect each axiom individually and detect zero divisors in composite rings like ℤ₆.', icon: Scale },
  { id: 'Euclid Inverses', num: '04', group: 'fields', stage: 'Stage 2 • Inverse Theory', title: 'Extended Euclid & Inverses', desc: 'Step through Bézout identity proofs and test gcd(a, m) = 1 coprime key rules.', icon: GitBranch },
  { id: 'Secret Message Cipher', num: '05', group: 'fields', stage: 'Stage 2 • Crypto Lab', title: 'Secret Message Cipher', desc: 'Encrypt and decrypt text over 29- or 26-symbol alphabets with animated character traces.', icon: KeyRound },
  { id: 'Cipher Security', num: '06', group: 'fields', stage: 'Stage 2 • Cryptanalysis', title: 'Cipher Security & GF(2⁸)', desc: 'Analyze Euler totient keyspace size, attacks, and the bridge into AES-128 finite fields.', icon: ShieldAlert },
  { id: 'Scalars Vectors Theory', num: '07', group: 'vectors', stage: 'Stage 3 • Foundations', title: 'Scalars vs Vectors Theory', desc: 'Compare 0-D scalars vs n-D vectors, negative direction flips, and origin collapse.', icon: Layers },
  { id: 'Scalars & Vectors', num: '08', group: 'vectors', stage: 'Stage 3 • Linear Algebra', title: 'Scalars & Vectors 3D Lab', desc: 'Explore NumPy sums, sweeps, dot products, norms, and unit vectors on a 2D/3D canvas.', icon: MoveUpRight },
  { id: 'Cosine & ML', num: '09', group: 'vectors', stage: 'Stage 3 • Machine Learning', title: 'Dot Product & AI Cosine', desc: 'Measure orthogonality (90°) and neural document similarity via unit dot products.', icon: Cpu },
  { id: 'Viva & Applications', num: '10', group: 'vectors', stage: 'Stage 4 • Defense Prep', title: 'Applications & Viva Q&A', desc: 'AES, ECC, 3D lighting normals, QR codes, and interactive examiner Q&A flashcards.', icon: Briefcase },
  { id: 'About Project', num: '11', group: 'report', stage: 'Stage 4 • Architecture', title: 'About Project', desc: 'Two-student presentation guide, Starlette + NumPy stack, and 12-section syllabus map.', icon: Compass },
  { id: 'Executive Summary Report', num: '12', group: 'report', stage: 'Stage 4 • Print & Export', title: 'Executive Summary Report', desc: 'Customizable dual-presenter lab report with one-click Print-to-PDF, HTML, and MD export.', icon: FileBarChart2 },
]

export default function HomePage({
  darkMode,
  palette,
  fieldModulus,
  activities,
  onNavigate,
  onOpenNote,
}) {
  const [filter, setFilter] = useState('All')

  const visibleCards = SECTION_CARDS.filter((c) => {
    if (filter === 'fields') return c.group === 'fields'
    if (filter === 'vectors') return c.group === 'vectors'
    if (filter === 'report') return c.group === 'report'
    return true
  })

  return (
    <div className="space-y-6">
      {/* Animated Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="theme-hero rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="theme-pill text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Module 1 • Foundations of Linear Algebra
          </span>
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenNote}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#0e1c2f] border border-sky-200 dark:border-[#1b324e] text-zinc-700 dark:text-zinc-200 hover:border-sky-500 dark:hover:border-sky-400 transition-colors cursor-pointer"
          >
            <BookOpen className="theme-text w-3.5 h-3.5" />
            <span>Presentation Overview</span>
          </motion.button>
        </div>

        <h1 className="mt-3.5 text-3xl sm:text-[42px] font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.12]">
          Explore the Mathematics Behind{' '}
          <span className="theme-gradient-text">Security.</span>
        </h1>
        <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-300 max-w-3xl leading-relaxed">
          Interactive 12-section workspace for <b className="text-zinc-950 dark:text-white">FIELDLAB</b>. Sections 1–10
          explain finite fields, modular cryptography, vectors &amp; AI similarity, followed by{' '}
          <b className="text-zinc-950 dark:text-white">11. About Project</b> and{' '}
          <b className="text-zinc-950 dark:text-white">12. Executive Summary Report</b> for printing.
        </p>

        {/* Live Status Bar */}
        <div className="mt-5 rounded-xl bg-zinc-50/90 dark:bg-[#08121e]/80 border border-sky-200/80 dark:border-[#1b324e] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <span className="theme-pill inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-sky-500 dark:bg-sky-400 animate-pulse" />
              ALL 12 SECTIONS READY
            </span>
            <span className="text-zinc-600 dark:text-zinc-300 font-medium">
              Active Modulus: <span className="theme-text font-mono font-semibold">ℤ{toSub(fieldModulus)}</span>
              <span className="mx-2 text-zinc-300 dark:text-zinc-700">•</span>
              <span className="font-mono">{activities.length}</span> Session Ops
            </span>
          </div>
          <motion.button
            type="button"
            whileHover={{ x: 3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('Algebra Intro')}
            className="theme-btn-primary inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <span>Start Section 1: Algebra Intro</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.section>

      {/* Balanced 2-Column Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          whileHover={{ y: -2 }}
          className="lg:col-span-6 clean-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Core Mathematical Engines
              </span>
              <span className="font-mono text-[11px] text-zinc-400">Python + NumPy</span>
            </div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Every axiom proof, modular inverse, and vector norm is computed live without hardcoded values.
            </p>
            <div className="grid grid-cols-2 gap-2.5 mt-4">
              {['GF(p) = ℤₚ', 'E(x) = (ax + b) mod m', 'gcd(a, m) = 1', 'û = v / ‖v‖'].map((eq, idx) => (
                <motion.div
                  key={eq}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + idx * 0.04 }}
                  whileHover={{ scale: 1.03, y: -1 }}
                  className="px-3 py-2 rounded-lg font-mono text-xs font-medium bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200/80 dark:border-[#1b324e] text-zinc-800 dark:text-zinc-200 truncate"
                >
                  {eq}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mt-5">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('Field Checker')}
              className="px-3.5 py-2 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] hover:border-sky-500 dark:hover:border-sky-400 text-zinc-800 dark:text-zinc-100 text-xs font-semibold transition-colors cursor-pointer"
            >
              2. Field Checker Lab →
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('Scalars & Vectors')}
              className="px-3.5 py-2 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] hover:border-sky-500 dark:hover:border-sky-400 text-zinc-800 dark:text-zinc-100 text-xs font-semibold transition-colors cursor-pointer"
            >
              8. Vector Space 3D →
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          whileHover={{ y: -2 }}
          className="lg:col-span-6 clean-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Interactive 3D Geometric Manifold
            </span>
            <span className="text-[11px] font-mono text-zinc-400">Drag to orbit ℝ³</span>
          </div>
          <HeroManifoldCanvas darkMode={darkMode} palette={palette} />
        </motion.div>
      </div>

      {/* Crisp 4-Column KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="TOTAL SECTIONS" value={<AnimatedNumber value={12} />} icon={Layers} caption="4 Stages • Complete Guide" delay={0.04} />
        <KpiCard label="PROJECT EXPLAINERS" value={<AnimatedNumber value={10} />} icon={ShieldCheck} caption="Theory & Interactive Labs" delay={0.08} />
        <KpiCard label="CIPHER MODULI" value="29 / 26" icon={KeyRound} caption="Extended Euclid Verified" delay={0.12} />
        <KpiCard label="ABOUT & PRINT PDF" value="11 & 12" icon={FileBarChart2} caption="Architecture & Final Report" delay={0.16} />
      </div>

      {/* Full-Width 3x4 Grid for All 12 Sections + Compact Bottom Session & Quick Actions Bar */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Complete Curriculum Roadmap (12 Sections)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Sections 1–10 explain &amp; simulate the project • Sections 11–12 cover About Project &amp; Report Print
            </p>
          </div>
          <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white dark:bg-[#0e1c2f] border border-sky-200 dark:border-[#1b324e]">
            {[
              { id: 'All', label: 'All 12' },
              { id: 'fields', label: 'Fields & Crypto (1–6)' },
              { id: 'vectors', label: 'Vectors & ML (7–10)' },
              { id: 'report', label: 'About & Print (11–12)' },
            ].map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                    active ? 'text-white' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="homeFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="theme-btn-primary absolute inset-0 rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {visibleCards.map((card, idx) => {
            const Icon = card.icon
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: idx * 0.025 }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onNavigate(card.id)}
                className="clean-card rounded-xl p-4 text-left flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-semibold text-zinc-400">
                      {card.num} • {card.stage}
                    </span>
                    <Icon className="w-4 h-4 text-zinc-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 group-hover:scale-110 transition-all" />
                  </div>
                  <h3 className="mt-2 font-semibold text-sm text-zinc-950 dark:text-zinc-50">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="theme-text mt-3 inline-flex items-center gap-1 text-xs font-semibold">
                  <span>Open section {card.num}</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Balanced Bottom Strip: Session Activity + Final Report Quick Launch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 clean-card rounded-2xl p-5 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5">
                <Activity className="theme-text w-4 h-4" />
                <span>Live Session Activity</span>
              </h2>
              <span className="font-mono text-xs text-zinc-400">{activities.length} ops logged</span>
            </div>

            {activities.length === 0 ? (
              <div className="rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200/70 dark:border-[#1b324e] p-4 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Run verifications in <b>2. Field Checker</b>, encrypt messages in <b>5. Secret Message Cipher</b>,
                or test vectors in <b>8. Scalars &amp; Vectors 3D Lab</b> to stream live activity here.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto">
                {activities.slice(0, 6).map((item, idx) => (
                  <motion.div
                    key={`${item.time}-${item.action}-${idx}`}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-lg border border-sky-200/80 dark:border-[#1b324e] bg-[#f2f9ff]/60 dark:bg-[#08121e]/70 p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider theme-text">
                        {item.module}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400">{item.time}</span>
                    </div>
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5 truncate">
                      {item.action}
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono truncate">
                      {item.detail}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 clean-card rounded-2xl p-5 flex flex-col justify-between space-y-3">
            <div>
              <div className="theme-text text-[10px] font-bold uppercase tracking-wider">
                SECTIONS 11 &amp; 12
              </div>
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white mt-0.5">
                Project Summary &amp; Print Handout
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Review architecture or open the printable two-student report for PDF export.
              </p>
            </div>
            <div className="space-y-2">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('About Project')}
                className="w-full py-2 px-3 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] hover:border-sky-500 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer"
              >
                Open 11. About Project →
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('Executive Summary Report')}
                className="theme-btn-primary w-full py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Open 12. Print Report &amp; PDF →
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
