import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronDown, Globe, Shield, Sparkles } from 'lucide-react'
import { analyzeVectors, fmtVec } from '../api/client'
import { SectionHeader, StudentGuideBanner } from '../components/MotionPrimitives'

const VIVA_QA = [
  {
    group: 'fields',
    badge: 'Sec 1–3',
    q: 'Why is ℤ₅ a finite field while ℤ₆ is NOT a field?',
    a: '5 is prime, so every non-zero element {1, 2, 3, 4} satisfies gcd(a, 5) = 1 and has a multiplicative inverse. In ℤ₆, 2 × 3 ≡ 0 (mod 6), creating zero divisors {2, 3, 4} that have no inverse.',
  },
  {
    group: 'fields',
    badge: 'Sec 4–5',
    q: 'Can we encrypt messages when alphabet size m = 26 is composite?',
    a: 'Yes! Decryption succeeds if and only if key a satisfies gcd(a, 26) = 1 (for example a = 3 has inverse 9 because 3 × 9 ≡ 1 mod 26). Only keys sharing factors with 26 (like a = 2 or 13) fail.',
  },
  {
    group: 'fields',
    badge: 'Sec 4–6',
    q: 'Which algorithm finds a⁻¹ mod m inside Cipher Engine?',
    a: 'The Extended Euclidean Algorithm solves Bézout’s identity a·s + m·t = 1 in O(log m) division steps cleanly in gf_math.py.',
  },
  {
    group: 'vectors',
    badge: 'Sec 8–9',
    q: 'What is the geometric meaning of A · B = 0?',
    a: 'When non-zero vectors satisfy A · B = ‖A‖‖B‖ cos θ = 0, cos θ = 0, proving that A and B are orthogonal (perpendicular at 90°) — zero correlation.',
  },
  {
    group: 'vectors',
    badge: 'Sec 7–8',
    q: 'How does FIELDLAB handle normalizing the zero vector (0, 0, 0)?',
    a: 'vector_operations.py checks ‖v‖ = 0 explicitly before division and returns is_zero = True with an undefined unit vector guard instead of crashing or returning NaN.',
  },
  {
    group: 'vectors',
    badge: 'Sec 9–10',
    q: 'How do AI LLMs use Dot Products and Unit Vectors?',
    a: 'Word and document embeddings are vectors in ℝⁿ. Normalizing both to unit vectors û and d̂ makes Cosine Similarity simply û · d̂ ∈ [-1, 1], independent of text length.',
  },
]

/* Section 7: Scalars vs Vectors Conceptual Foundation */
export function ScalarsVectorsTheoryPage({ studentMode, onNavigate, onOpenNote }) {
  const [kDemo, setKDemo] = useState(2)
  const [demoRes, setDemoRes] = useState(null)

  useEffect(() => {
    analyzeVectors([3, 4], [1, -2], kDemo).then(setDemoRes).catch(() => {})
  }, [kDemo])

  // Animated 2D preview coordinates centered at (110, 80) for base [3, 4]
  const ox = 110
  const oy = 80
  const scalePx = 9
  const bx = ox + 3 * scalePx
  const by = oy - 4 * scalePx
  const sx = ox + 3 * kDemo * scalePx
  const sy = oy - 4 * kDemo * scalePx

  return (
    <div className="space-y-6">
      <SectionHeader
        title="7. Scalars vs Vectors Theory"
        subtitle="Magnitude vs direction, negative scalar flips, and zero-vector safety."
        noteLabel="Section 7 Note"
        onOpenNote={onOpenNote}
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 3 • SECTION 7: VECTOR ALGEBRA INTRODUCTION"
        explanation="Contrast 0-D scalars against 1-D ordered vectors and watch the live vector diagram below stretch and flip 180° when scalar k becomes negative."
        goldenRule="Key Distinction: A scalar scales magnitude only; a vector requires both magnitude ‖v‖ and direction angles."
        nextLabel="Section 8: 3D Vector Lab"
        onNext={() => onNavigate('Scalars & Vectors')}
      />

      <div className="overflow-x-auto clean-card rounded-2xl">
        <table className="w-full border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-sky-50/70 dark:bg-[#08121e] text-zinc-700 dark:text-zinc-200 border-b border-sky-200/80 dark:border-[#1b324e]">
              <th className="py-3 px-4 text-left">Property</th>
              <th className="py-3 px-4 text-left">Scalar (e.g. k = 2)</th>
              <th className="py-3 px-4 text-left">Vector (e.g. v = [3, 4, 2])</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
            <tr><td className="py-3 px-4 font-bold">Definition</td><td className="py-3 px-4">Single number from field ℝ</td><td className="py-3 px-4">Ordered n-tuple of field numbers</td></tr>
            <tr><td className="py-3 px-4 font-bold">Information</td><td className="py-3 px-4">Magnitude only (0-D)</td><td className="py-3 px-4">Magnitude + Direction (ℝ² / ℝ³)</td></tr>
            <tr><td className="py-3 px-4 font-bold">Physics Analogy</td><td className="py-3 px-4">Speed = 60 km/h, Mass = 5 kg</td><td className="py-3 px-4">Velocity = (60, 0) km/h East</td></tr>
            <tr><td className="py-3 px-4 font-bold">Algebra Effect</td><td className="py-3 px-4">Stretches, shrinks, or flips vectors</td><td className="py-3 px-4">Combines tip-to-tail in space</td></tr>
          </tbody>
        </table>
      </div>

      <div className="clean-card rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="theme-text text-[11px] font-bold uppercase tracking-wider">LIVE SCALAR ANIMATOR</span>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Scale Base Vector A = [3, 4] by k = {kDemo}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[-2, -1, 0, 1, 2.5].map((kv) => (
                <motion.button
                  key={kv}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setKDemo(kv)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                    kDemo === kv ? 'theme-btn-primary' : 'bg-zinc-100 dark:bg-zinc-800'
                  }`}
                >
                  k = {kv}
                </motion.button>
              ))}
            </div>
          </div>

          {demoRes && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="rounded-xl p-3.5 bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e]">
                <div className="text-zinc-400 text-[10px]">SCALED RESULT (k · A)</div>
                <div className="text-base font-bold text-zinc-950 dark:text-white mt-1">{fmtVec(demoRes.scaled_a)}</div>
              </div>
              <div className="rounded-xl p-3.5 bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e]">
                <div className="text-zinc-400 text-[10px]">ORIENTATION</div>
                <div className="text-base font-bold theme-text mt-1">
                  {kDemo > 0 ? 'Same Direction' : kDemo < 0 ? 'Reversed 180°' : 'Origin (0, 0)'}
                </div>
              </div>
              <div className="rounded-xl p-3.5 bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e]">
                <div className="text-zinc-400 text-[10px]">UNIT VECTOR û_A</div>
                <div className="text-base font-bold text-zinc-950 dark:text-white mt-1">{fmtVec(demoRes.norm_a.unit_vector)}</div>
              </div>
            </div>
          )}
        </div>

        {/* Live Spring Animated Vector SVG */}
        <div className="lg:col-span-4 flex justify-center">
          <svg
            width="220"
            height="160"
            viewBox="0 0 220 160"
            className="rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200/80 dark:border-[#1b324e]"
          >
            <line x1="15" y1={oy} x2="205" y2={oy} stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
            <line x1={ox} y1="12" x2={ox} y2="148" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
            {/* Base A dashed */}
            <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="2" />
            {/* Animated k*A vector */}
            <motion.line
              x1={ox}
              y1={oy}
              animate={{ x2: sx, y2: sy }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              stroke="#0EA5E9"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <motion.circle
              animate={{ cx: sx, cy: sy }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              r="5"
              fill="#0284C7"
            />
            <circle cx={ox} cy={oy} r="3.5" fill="#64748B" />
          </svg>
        </div>
      </div>
    </div>
  )
}

/* Section 9: Dot Product, Orthogonality & AI Cosine Similarity */
export function CosineMLPage({ studentMode, darkMode, palette, onNavigate, onOpenNote }) {
  const [angleU, setAngleU] = useState(25)
  const [angleD, setAngleD] = useState(65)

  const radU = (angleU * Math.PI) / 180
  const radD = (angleD * Math.PI) / 180
  const cosSim = Math.cos(radU - radD)
  const isOrtho = Math.abs(cosSim) < 0.03

  const uX = 105 + 78 * Math.cos(-radU)
  const uY = 105 + 78 * Math.sin(-radU)
  const dX = 105 + 78 * Math.cos(-radD)
  const dY = 105 + 78 * Math.sin(-radD)

  return (
    <div className="space-y-6">
      <SectionHeader
        title="9. Dot Product, Orthogonality & AI Cosine Similarity"
        subtitle="Connecting inner product geometry directly to neural search and LLM embeddings."
        noteLabel="Section 9 Note"
        onOpenNote={onOpenNote}
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 3 • SECTION 9: AI & MACHINE LEARNING LAB"
        explanation="Rotate Query Vector u and Document Vector d below. Setting a 90° gap drops Cosine Similarity to 0.0000 (orthogonal / unrelated), while 0° gives +1.0000."
        goldenRule="ML Formula: cos(u, d) = (u · d) / (‖u‖‖d‖) = û · d̂ (dot product of normalized unit vectors)."
        nextLabel="Section 10: Applications & Viva QA"
        onNext={() => onNavigate('Viva & Applications')}
      />

      <div className="clean-card rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="theme-text text-[11px] font-bold uppercase tracking-wider">
                INTERACTIVE COSINE EMBEDDING LAB
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white mt-0.5">
                Query Vector u vs Document Vector d
              </h3>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setAngleU(0)
                  setAngleD(90)
                }}
                className="px-2.5 py-1 rounded-md text-xs font-semibold border border-sky-200 dark:border-[#1b324e] hover:border-sky-500 cursor-pointer"
              >
                90° Orthogonal
              </button>
              <button
                type="button"
                onClick={() => {
                  setAngleU(45)
                  setAngleD(45)
                }}
                className="px-2.5 py-1 rounded-md text-xs font-semibold border border-sky-200 dark:border-[#1b324e] hover:border-sky-500 cursor-pointer"
              >
                0° Match
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Query Angle (u)</span>
              <span className="theme-text font-mono">{angleU}°</span>
            </div>
            <input type="range" min={0} max={360} value={angleU} onChange={(e) => setAngleU(Number(e.target.value))} className="theme-range w-full" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Document Angle (d)</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{angleD}°</span>
            </div>
            <input type="range" min={0} max={360} value={angleD} onChange={(e) => setAngleD(Number(e.target.value))} className="theme-range w-full" />
          </div>

          <div className="rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-zinc-500">Cosine Similarity = û · d̂</div>
                <div className="text-[11px] font-mono text-zinc-400">
                  {isOrtho ? 'Orthogonal (~90° independent)' : cosSim > 0.7 ? 'Strong Semantic Match' : cosSim < -0.5 ? 'Opposite Meaning' : 'Moderate Alignment'}
                </div>
              </div>
              <span className={`font-mono text-2xl font-bold ${cosSim >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                {cosSim.toFixed(4)}
              </span>
            </div>
            <div className="h-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-500"
                animate={{ width: `${Math.round(((cosSim + 1) / 2) * 100)}%` }}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center">
          <svg width="220" height="220" viewBox="0 0 210 210">
            <circle cx="105" cy="105" r="78" fill="none" stroke={darkMode ? '#1B324E' : '#BAE6FD'} strokeWidth="2" />
            <line x1="15" y1="105" x2="195" y2="105" stroke={darkMode ? '#1B324E' : '#E2E8F0'} strokeWidth="1" />
            <line x1="105" y1="15" x2="105" y2="195" stroke={darkMode ? '#1B324E' : '#E2E8F0'} strokeWidth="1" />
            <motion.line
              x1="105"
              y1="105"
              animate={{ x2: uX, y2: uY }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              stroke={palette.primary}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <motion.line
              x1="105"
              y1="105"
              animate={{ x2: dX, y2: dY }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              stroke={palette.tertiary}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="105" cy="105" r="4.5" fill={darkMode ? '#F0F9FF' : '#0C2340'} />
          </svg>
        </div>
      </div>
    </div>
  )
}

/* Section 10: Real-World Applications & Interactive Viva Q&A Defense */
export function VivaApplicationsPage({ studentMode, onNavigate, onOpenNote }) {
  const [filter, setFilter] = useState('All')
  const [openIdx, setOpenIdx] = useState(0)

  const filtered = VIVA_QA.filter((item) => filter === 'All' || item.group === filter)

  return (
    <div className="space-y-6">
      <SectionHeader
        title="10. Real-World Applications & Viva Q&A"
        subtitle="Industry systems powered by FIELDLAB mathematics plus interactive oral exam flashcards."
        noteLabel="Section 10 Note"
        onOpenNote={onOpenNote}
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 4 • SECTION 10: APPLICATIONS & VIVA READINESS"
        explanation="Review real-world applications and rehearse key viva questions before moving into the final two project summary and report printing pages."
        goldenRule="Next Up: Section 11 presents About Project & Team Architecture; Section 12 opens your Printable Report."
        nextLabel="Section 11: About Project"
        onNext={() => onNavigate('About Project')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Shield, tag: 'GF(2⁸)', title: 'AES Encryption', desc: 'Matrix mixing & finite field inverses secure HTTPS & banking traffic.' },
          { icon: Sparkles, tag: 'ℤₚ Curves', title: 'Elliptic Curves (ECC)', desc: 'Compact prime-field modular arithmetic powers TLS & mobile keys.' },
          { icon: Globe, tag: 'ℝ³ Normals', title: '3D Game Lighting', desc: 'Unit normal vectors û = v/‖v‖ compute realistic shading and reflections.' },
          { icon: CheckCircle2, tag: 'Reed-Solomon', title: 'QR Codes & 5G', desc: 'Finite-field polynomial codes reconstruct damaged barcode regions.' },
        ].map((app, idx) => {
          const Icon = app.icon
          return (
            <motion.div
              key={app.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="clean-card rounded-2xl p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="theme-pill px-2 py-0.5 rounded-md text-[10px] font-bold">{app.tag}</span>
                <Icon className="theme-text w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-zinc-950 dark:text-white pt-1">{app.title}</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{app.desc}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="clean-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="theme-text text-[11px] font-bold uppercase tracking-wider">COLLEGE VIVA PREP</div>
            <h3 className="text-base font-bold text-zinc-950 dark:text-white">Interactive Examiner Q&amp;A Flashcards</h3>
          </div>
          <div className="flex gap-1.5">
            {[
              { id: 'All', label: 'All Topics' },
              { id: 'fields', label: 'Fields & Crypto (1–6)' },
              { id: 'vectors', label: 'Vectors & ML (7–10)' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id)
                  setOpenIdx(0)
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  filter === f.id ? 'theme-btn-primary' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={item.q}
                className="rounded-xl border border-sky-200/80 dark:border-[#1b324e] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left bg-[#f2f9ff]/60 dark:bg-[#08121e]/70 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="theme-pill px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0">
                      {item.badge}
                    </span>
                    <span className="font-semibold text-xs sm:text-sm text-zinc-950 dark:text-white">{item.q}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-white dark:bg-[#0e1c2f]"
                    >
                      <p className="px-4 py-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-sky-100 dark:border-[#1b324e]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <div className="flex justify-end pt-1">
          <motion.button
            type="button"
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('About Project')}
            className="theme-btn-primary inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
          >
            <span>Continue to Section 11: About Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
