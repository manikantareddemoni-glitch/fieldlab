import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Hash, KeyRound, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react'
import { checkField } from '../api/client'
import { AnimatedNumber, KpiCard, SectionHeader, StudentGuideBanner } from '../components/MotionPrimitives'

const SUBSCRIPTS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
const toSub = (n) => String(n).replace(/[0-9]/g, (d) => SUBSCRIPTS[d] || d)

function ModularInverseRing({ result, darkMode }) {
  const n = result.modulus
  if (n > 20) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 text-center text-xs text-zinc-500">
        Circular inverse graph is shown for n ≤ 20 to keep element nodes readable (current n = {n}).
      </div>
    )
  }

  const size = 276
  const cx = size / 2
  const cy = size / 2
  const radius = 100
  const coords = Array.from({ length: n }, (_, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2
    return {
      val: i,
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    }
  })

  const inversePairs = []
  const seen = new Set()
  const nonInv = new Set(result.non_invertible_elements || [])

  for (const rec of result.inverse_records || []) {
    if (rec.has_inverse && rec.inverse !== null) {
      const a = rec.element
      const b = rec.inverse
      const pairKey = a <= b ? `${a}-${b}` : `${b}-${a}`
      if (!seen.has(pairKey)) {
        seen.add(pairKey)
        inversePairs.push([a, b])
      }
    }
  }

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        <motion.circle
          cx={cx}
          cy={cy}
          r={radius + 19}
          fill="none"
          stroke={darkMode ? 'rgba(56,189,248,0.18)' : 'rgba(14,165,233,0.22)'}
          strokeWidth="1.25"
          strokeDasharray="6 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          style={{ originX: `${cx}px`, originY: `${cy}px` }}
        />
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={darkMode ? 'rgba(161,161,170,0.22)' : 'rgba(113,113,122,0.22)'}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {inversePairs.map(([a, b], idx) => {
          const p1 = coords[a]
          const p2 = coords[b]
          if (!p1 || !p2) return null
          if (a === b) {
            return (
              <motion.circle
                key={`self-${a}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.85 }}
                transition={{ delay: idx * 0.04 }}
                cx={p1.x}
                cy={p1.y}
                r={17}
                fill="none"
                stroke="#059669"
                strokeWidth="2"
              />
            )
          }
          return (
            <motion.path
              key={`inv-${a}-${b}`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              d={`M ${p1.x} ${p1.y} Q ${cx} ${cy} ${p2.x} ${p2.y}`}
              fill="none"
              stroke="#059669"
              strokeWidth="2"
            />
          )
        })}

        {Array.from(nonInv).map((a, idx) => {
          const p1 = coords[a]
          const p0 = coords[0]
          if (!p1 || !p0) return null
          return (
            <motion.line
              key={`zd-${a}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.78 }}
              transition={{ delay: 0.08 + idx * 0.04 }}
              x1={p1.x}
              y1={p1.y}
              x2={p0.x}
              y2={p0.y}
              stroke="#DC2626"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />
          )
        })}

        {coords.map((pt) => {
          const isZero = pt.val === 0
          const isMissing = nonInv.has(pt.val)
          const fill = isZero
            ? darkMode ? '#1B324E' : '#E0F2FE'
            : isMissing
              ? '#DC2626'
              : darkMode ? '#38BDF8' : '#0EA5E9'
          const strokeCol = isZero
            ? darkMode ? '#64748B' : '#475569'
            : darkMode ? '#0E1C2F' : '#FFFFFF'
          const textColor = isZero
            ? darkMode ? '#F0F9FF' : '#0C2340'
            : '#FFFFFF'

          return (
            <g key={pt.val}>
              <motion.circle
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20, delay: pt.val * 0.025 }}
                cx={pt.x}
                cy={pt.y}
                r={13}
                fill={fill}
                stroke={strokeCol}
                strokeWidth="2"
              />
              <text
                x={pt.x}
                y={pt.y + 4}
                textAnchor="middle"
                className="font-mono text-[11px] font-bold"
                fill={textColor}
              >
                {pt.val}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="flex flex-wrap justify-center gap-4 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mt-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-500 dark:bg-sky-400" /> Invertible
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Inverse Pair
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600" /> No Inverse
        </span>
      </div>
    </div>
  )
}

function InteractiveCayleyMatrix({ matrix, symbol, modulus, highlightOnes }) {
  const [hovered, setHovered] = useState(null)

  if (!matrix) {
    return (
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 text-sm text-zinc-500">
        Cayley matrices are hidden for n &gt; 20 to keep the table readable (all 7 axioms remain exact).
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
          {symbol === '+' ? 'Addition' : 'Multiplication'} Table (mod {modulus})
        </span>
        <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200">
          {hovered
            ? `${hovered.i} ${symbol} ${hovered.j} ≡ ${hovered.val} (mod ${modulus})`
            : 'Hover any cell'}
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] shadow-xs">
        <table className="w-full border-collapse font-mono text-xs text-center">
          <thead>
            <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
              <th className="theme-text py-2.5 px-3 font-bold">{symbol}</th>
              {matrix.map((_, j) => (
                <th
                  key={j}
                  className={`py-2.5 px-3 font-semibold transition-colors ${
                    hovered?.j === j ? 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-950 dark:text-white' : ''
                  }`}
                >
                  {j}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
            {matrix.map((row, i) => (
              <tr key={i}>
                <th
                  className={`py-2 px-3 bg-zinc-50 dark:bg-zinc-900 font-semibold transition-colors ${
                    hovered?.i === i ? 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-950 dark:text-white' : 'text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  {i}
                </th>
                {row.map((val, j) => {
                  const isOne = highlightOnes && val === 1
                  const isZeroOff = val === 0 && i !== 0
                  const isCross = hovered && (hovered.i === i || hovered.j === j)
                  const isExact = hovered && hovered.i === i && hovered.j === j
                  return (
                    <td
                      key={j}
                      onMouseEnter={() => setHovered({ i, j, val })}
                      onMouseLeave={() => setHovered(null)}
                      className={`py-2 px-3 cursor-crosshair transition-colors ${
                        isExact
                          ? 'bg-sky-500 dark:bg-sky-500 text-white font-bold'
                          : isOne
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                            : isZeroOff
                              ? 'bg-red-50/80 dark:bg-red-950/40 text-red-700 dark:text-red-300'
                              : isCross
                                ? 'bg-zinc-100/80 dark:bg-zinc-800/50'
                                : 'text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {val}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function FieldCheckerPage({
  modulus,
  onChangeModulus,
  result,
  onUpdateResult,
  studentMode,
  darkMode,
  onNavigate,
  onOpenNote,
  onLog,
}) {
  const [activeTab, setActiveTab] = useState('axioms')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let ignore = false
    setLoading(true)
    checkField(modulus)
      .then((res) => {
        if (!ignore) {
          onUpdateResult(res)
          onLog('Field Checker', `Verified ℤ${toSub(res.modulus)}`, `Verdict: ${res.verdict}`)
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [modulus])

  const presets = [
    { label: 'ℤ₅ (Field)', val: 5 },
    { label: 'ℤ₆ (Not Field)', val: 6 },
    { label: 'ℤ₇ (Field)', val: 7 },
    { label: 'ℤ₈ (Not Field)', val: 8 },
    { label: 'ℤ₁₁ (Field)', val: 11 },
  ]

  const passedCount = result ? result.axioms.filter((a) => a.passed).length : 0
  const missingCount = result ? result.non_invertible_elements.length : 0
  const modClass = !result
    ? '...'
    : result.is_prime_modulus
      ? 'Prime'
      : result.modulus === 1
        ? 'Trivial'
        : 'Composite'

  return (
    <div className="space-y-6">
      <SectionHeader
        title="2. Field Checker Laboratory (ℤₙ)"
        subtitle="Test whether (ℤₙ, +, ×) forms a mathematical field across all seven axioms."
        onOpenNote={onOpenNote}
        rightContent={
          <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              SELECT MODULUS n:
            </span>
            <input
              id="fc-modulus-input"
              name="modulus"
              type="number"
              min={1}
              max={50}
              value={modulus}
              onChange={(e) => {
                const v = Math.max(1, Math.min(50, Number(e.target.value) || 1))
                onChangeModulus(v)
              }}
              className="w-16 bg-[#f2f9ff] dark:bg-[#08121e] font-mono font-bold text-sm text-slate-900 dark:text-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400/45 text-center border border-sky-200 dark:border-slate-700 rounded-lg py-1"
            />
          </div>
        }
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 1 • SECTION 2: FINITE FIELD CHECKER LAB"
        explanation="A field allows addition, subtraction, multiplication, and division by any non-zero element. Modular integers ℤₙ always satisfy addition and distributivity rules, so primality decides whether every non-zero element has a multiplicative inverse."
        goldenRule="Exam Golden Rule: ℤₙ is a field if and only if n is prime. For composite n (like ℤ₆), elements sharing a factor > 1 with n fail!"
        nextLabel="Section 3: Axiom Proofs"
        onNext={() => onNavigate('Axiom Proofs')}
      />

      {/* Quick Presets */}
      <div className="clean-card rounded-2xl p-2.5 sm:p-3 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 px-2">
          Presets:
        </span>
        {presets.map((p) => {
          const active = modulus === p.val
          return (
            <button
              key={p.val}
              type="button"
              onClick={() => onChangeModulus(p.val)}
              className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold leading-normal transition-colors cursor-pointer ${
                active
                  ? 'text-white'
                  : 'text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="fcPresetPill"
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="theme-btn-primary absolute inset-0 rounded-lg"
                />
              )}
              <span className={`relative z-10 ${active ? 'text-white' : ''}`}>{p.label}</span>
            </button>
          )
        })}
      </div>

      {/* Central Verdict Card */}
      {result && (
        <motion.div
          key={`verdict-${result.modulus}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="clean-card rounded-2xl p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                FIELD VERIFICATION VERDICT
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  ℤ{toSub(result.modulus)} → {result.verdict}
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold border ${
                    result.is_field
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                      : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
                  }`}
                >
                  {result.is_field ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                  {result.verdict}
                </span>
              </div>
              <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {result.modulus <= 25
                  ? `ℤ${toSub(result.modulus)} = { ${result.elements.join(', ')} }`
                  : `ℤ${toSub(result.modulus)} = { 0, 1, 2, …, ${result.modulus - 1} } (${result.modulus} elements)`}
              </div>
            </div>
            <div className="lg:col-span-7 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {loading ? 'Verifying modular axioms...' : result.explanation}
            </div>
          </div>
        </motion.div>
      )}

      {/* Uniform KPI Row */}
      {result && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <KpiCard
            label="AXIOMS PASSED"
            value={<><AnimatedNumber value={passedCount} /> / 7</>}
            icon={ShieldCheck}
            caption="Verified directly across modular operations"
            delay={0.04}
          />
          <KpiCard
            label="MODULUS CLASSIFICATION"
            value={modClass}
            icon={Hash}
            caption={`Modulus n = ${result.modulus} (${result.elements.length} elements)`}
            delay={0.08}
          />
          <KpiCard
            label="MISSING INVERSES"
            value={<AnimatedNumber value={missingCount} />}
            icon={missingCount === 0 ? KeyRound : ShieldAlert}
            accentClass={missingCount === 0 ? 'text-zinc-950 dark:text-zinc-50' : 'text-red-600 dark:text-red-400'}
            caption={
              missingCount
                ? `Non-invertible: { ${result.non_invertible_elements.join(', ')} }`
                : 'Every non-zero element is invertible'
            }
            delay={0.12}
          />
        </div>
      )}

      {/* Anchored Segmented Tab Bar */}
      <div className="inline-flex p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 gap-1">
        {[
          { id: 'axioms', label: '7 Field Axioms & Ring Map' },
          { id: 'inverses', label: 'Multiplicative Inverses' },
          { id: 'tables', label: 'Cayley Matrices' },
        ].map((t) => {
          const active = activeTab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`relative px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                active ? 'text-zinc-950 dark:text-white' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="fcTabPill"
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 shadow-2xs"
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      {result && (
        <AnimatePresence mode="wait">
          {activeTab === 'axioms' && (
            <motion.div
              key="tab-axioms"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
            >
              {/* Crisp 7-row Axioms Checklist (zero orphan 7th card) */}
              <div className="lg:col-span-7 clean-card rounded-2xl divide-y divide-zinc-100 dark:divide-zinc-800/80 overflow-hidden">
                {result.axioms.map((ax, idx) => (
                  <motion.div
                    key={ax.name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035 }}
                    whileHover={{ x: 4 }}
                    className="p-4 flex items-start justify-between gap-4 transition-transform"
                  >
                    <div>
                      <div className="font-semibold text-sm text-zinc-950 dark:text-white">
                        {idx + 1}. {ax.name}
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                        {ax.details}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                        ax.passed
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
                      }`}
                    >
                      {ax.summary}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="lg:col-span-5 clean-card rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    MODULAR INVERSE GRAPH
                  </div>
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white mt-0.5 mb-2">
                    Element Pairing in ℤ{toSub(result.modulus)}
                  </h3>
                </div>
                <ModularInverseRing result={result} darkMode={darkMode} />
              </div>
            </motion.div>
          )}

          {activeTab === 'inverses' && (
            <motion.div
              key="tab-inverses"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5"
            >
              <div className="lg:col-span-8 overflow-x-auto rounded-2xl border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] shadow-xs">
                <table className="w-full border-collapse font-mono text-xs text-center">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                      <th className="py-3 px-4">a</th>
                      <th className="py-3 px-4">gcd(a, {result.modulus})</th>
                      <th className="py-3 px-4">a⁻¹</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-left">Mathematical Reason</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                    {result.inverse_records.map((rec) => (
                      <tr key={rec.element} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-2.5 px-4 font-bold">{rec.element}</td>
                        <td className="py-2.5 px-4">{rec.gcd_with_n}</td>
                        <td className="theme-text py-2.5 px-4 font-bold">
                          {rec.has_inverse ? rec.inverse : 'None'}
                        </td>
                        <td className="py-2.5 px-4">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                              rec.has_inverse
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                                : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
                            }`}
                          >
                            {rec.has_inverse ? 'EXISTS' : 'NONE'}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-left font-sans text-zinc-600 dark:text-zinc-300">
                          {rec.reason}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-4">
                <div className="clean-card rounded-2xl p-5">
                  <span
                    className={`inline-flex px-2.5 py-0.5 rounded-md text-[10px] font-semibold border ${
                      missingCount > 0
                        ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                    }`}
                  >
                    {missingCount > 0 ? 'NON-INVERTIBLE ELEMENTS' : 'ALL NON-ZERO INVERTIBLE'}
                  </span>
                  <h4 className="mt-3 text-base font-bold text-zinc-950 dark:text-white">
                    {missingCount > 0
                      ? `Missing Inverses: { ${result.non_invertible_elements.join(', ')} }`
                      : 'Complete Inverse Structure'}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {missingCount > 0
                      ? `An element a ∈ ℤ${toSub(result.modulus)} has an inverse iff gcd(a, ${result.modulus}) = 1. Elements sharing factors > 1 produce multiples of that factor—never 1 mod ${result.modulus}.`
                      : result.modulus === 1
                        ? 'ℤ₁ has no non-zero elements.'
                        : `Every non-zero element {1, …, ${result.modulus - 1}} is coprime to ${result.modulus} and has a unique inverse.`}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'tables' && (
            <motion.div
              key="tab-tables"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 xl:grid-cols-2 gap-6"
            >
              <InteractiveCayleyMatrix
                matrix={result.addition_matrix}
                symbol="+"
                modulus={result.modulus}
                highlightOnes={false}
              />
              <InteractiveCayleyMatrix
                matrix={result.multiplication_matrix}
                symbol="×"
                modulus={result.modulus}
                highlightOnes={true}
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  )
}
