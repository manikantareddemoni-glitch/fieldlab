import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Lock, ShieldAlert, XCircle } from 'lucide-react'
import { checkField, computeFieldLocal, gcdLocal, validateCipherKey } from '../api/client'
import { SectionHeader, StudentGuideBanner } from '../components/MotionPrimitives'

const SUBSCRIPTS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
const toSub = (n) => String(n).replace(/[0-9]/g, (d) => SUBSCRIPTS[d] || d)

const SEVEN_AXIOMS = [
  ['1. Closure', 'a + b ∈ F and a × b ∈ F', 'Results stay inside the finite set mod n.', true],
  ['2. Associativity', '(a + b) + c = a + (b + c)', 'Parentheses grouping never alters results.', true],
  ['3. Commutativity', 'a + b = b + a, a × b = b × a', 'Operand order can always be swapped safely.', true],
  ['4. Additive Identity', 'a + 0 ≡ a (mod n)', 'Element 0 acts as neutral additive identity.', true],
  ['5. Additive Inverse', 'a + (-a) ≡ 0 (mod n)', 'Every element has opposite (n - a) mod n.', true],
  ['6. Multiplicative Inverse', 'a × a⁻¹ ≡ 1 (mod n)', 'Requires gcd(a, n) = 1. Fails in composite ℤₙ!', false],
  ['7. Distributivity', 'a × (b + c) ≡ ab + ac', 'Multiplication distributes cleanly over addition.', true],
]

/* Section 1: Linear Algebra & Scalar Fields Foundation */
function ContinuousLineVisualizer({ scaleK, onChangeK }) {
  const kOptions = [-1, 0.5, 1, 1.5, 2]
  const baseV = 2
  const scaled = Number((scaleK * baseV).toFixed(2))
  // Map value in [-3, 5] to SVG x in [24, 336]
  const mapX = (val) => 24 + ((val - -3) / 8) * 312
  const xZero = mapX(0)
  const xBase = mapX(baseV)
  const xScaled = mapX(scaled)

  return (
    <div className="mt-3 pt-3 border-t border-sky-100 dark:border-[#1b324e] space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-zinc-600 dark:text-zinc-300">
          Interactive <code className="font-mono">k · v</code> Number Line (v = {baseV})
        </span>
        <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
          {scaleK} × {baseV} = {scaled} ∈ ℝ
        </span>
      </div>
      <svg viewBox="0 0 360 72" className="w-full h-[72px] rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e]">
        <line x1={20} y1={42} x2={340} y2={42} stroke="currentColor" className="text-zinc-300 dark:text-zinc-700" strokeWidth="1.5" />
        {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((tick) => {
          const tx = mapX(tick)
          return (
            <g key={tick}>
              <line x1={tx} y1={37} x2={tx} y2={47} stroke="currentColor" className="text-zinc-400 dark:text-zinc-600" strokeWidth="1.2" />
              <text x={tx} y={60} textAnchor="middle" className="font-mono text-[9px] fill-zinc-500 dark:fill-zinc-400">
                {tick}
              </text>
            </g>
          )
        })}
        {/* Base vector v = 2 */}
        <line x1={xZero} y1={31} x2={xBase} y2={31} stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="3 3" strokeLinecap="round" />
        <circle cx={xBase} cy={31} r={3.5} fill="#64748b" />
        <text x={xBase} y={22} textAnchor="middle" className="font-mono text-[9px] font-semibold fill-zinc-500 dark:fill-zinc-400">
          v=2
        </text>
        {/* Scaled vector k*v */}
        <motion.line
          animate={{ x1: xZero, x2: xScaled }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          y1={42}
          y2={42}
          stroke="#0EA5E9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <motion.circle
          animate={{ cx: xScaled }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          cy={42}
          r={5.5}
          fill="#0284C7"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <motion.text
          animate={{ x: xScaled }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          y={16}
          textAnchor="middle"
          className="font-mono text-[10px] font-bold fill-sky-600 dark:fill-sky-400"
        >
          k·v={scaled}
        </motion.text>
      </svg>
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mr-1">Scalar k:</span>
        {kOptions.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => onChangeK(k)}
            className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
              scaleK === k
                ? 'theme-btn-primary text-white'
                : 'bg-sky-50 dark:bg-[#08121e] text-zinc-600 dark:text-zinc-300 border border-sky-200 dark:border-[#1b324e] hover:border-sky-400'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  )
}

function ModularClockVisualizer({ n, stepJump, onChangeStep }) {
  const startVal = 1 % n
  const endVal = (startVal + stepJump) % n
  const cx = 86
  const cy = 62
  const r = 46
  const coords = Array.from({ length: n }, (_, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2
    return { val: i, x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
  })
  const pStart = coords[startVal]
  const pEnd = coords[endVal]

  return (
    <div className="mt-3 pt-3 border-t border-sky-100 dark:border-[#1b324e] space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-zinc-600 dark:text-zinc-300">
          Modular Clock Wrap-Around (ℤ{toSub(n)})
        </span>
        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
          ({startVal} + {stepJump}) mod {n} = {endVal}
        </span>
      </div>
      <div className="flex items-center gap-3 rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] px-3 py-1.5">
        <svg width="172" height="124" viewBox="0 0 172 124" className="shrink-0">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(14,165,233,0.28)" strokeWidth="1.5" strokeDasharray="3 3" />
          {pStart && pEnd && (
            <motion.path
              key={`jump-${n}-${stepJump}`}
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              d={`M ${pStart.x} ${pStart.y} Q ${cx} ${cy} ${pEnd.x} ${pEnd.y}`}
              fill="none"
              stroke="#059669"
              strokeWidth="2.2"
            />
          )}
          {coords.map((pt) => {
            const isStart = pt.val === startVal
            const isEnd = pt.val === endVal
            return (
              <g key={pt.val}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isEnd ? 9.5 : isStart ? 8.5 : 6.5}
                  fill={isEnd ? '#059669' : isStart ? '#0EA5E9' : '#FFFFFF'}
                  stroke={isEnd ? '#059669' : isStart ? '#0284C7' : '#94A3B8'}
                  strokeWidth="1.5"
                />
                {n <= 13 && (
                  <text
                    x={pt.x}
                    y={pt.y + 3}
                    textAnchor="middle"
                    className="font-mono text-[8.5px] font-bold"
                    fill={isEnd || isStart ? '#FFFFFF' : '#334155'}
                  >
                    {pt.val}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
        <div className="space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-300">
          <div className="font-semibold text-zinc-800 dark:text-zinc-100">Wrap-around Guarantee</div>
          <p className="leading-snug text-[11px]">
            No value ever overflows <code className="font-mono">{n - 1}</code>.
          </p>
          <div className="flex flex-wrap gap-1 pt-0.5">
            {[1, 2, 3, 5, 7].map((jump) => (
              <button
                key={jump}
                type="button"
                onClick={() => onChangeStep(jump)}
                className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold cursor-pointer transition-colors ${
                  stepJump === jump
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-[#0e1c2f] border border-sky-200 dark:border-[#1b324e] text-zinc-600 dark:text-zinc-300'
                }`}
              >
                +{jump}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function MultiplicationMapVisualizer({ n, multiplier, onChangeMultiplier }) {
  const safeMult = Math.max(1, Math.min(n - 1, multiplier))
  const g = gcdLocal(safeMult, n)
  const isBijection = g === 1
  const elements = Array.from({ length: n }, (_, i) => i)
  const outputs = elements.map((x) => (safeMult * x) % n)
  const hitCounts = {}
  outputs.forEach((out) => {
    hitCounts[out] = (hitCounts[out] || 0) + 1
  })

  const width = 620
  const height = 152
  const padX = 28
  const stepX = n > 1 ? (width - padX * 2) / (n - 1) : 0
  const posX = (idx) => (n === 1 ? width / 2 : padX + idx * stepX)

  return (
    <div className="rounded-xl border border-sky-200/80 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            MULTIPLICATION MAP: x → ({safeMult} · x) mod {n}
          </div>
          <div className="text-xs text-zinc-600 dark:text-zinc-300 mt-0.5">
            {isBijection
              ? `gcd(${safeMult}, ${n}) = 1 → Every input lands on a unique output (1-to-1 Bijection, reversible!).`
              : `gcd(${safeMult}, ${n}) = ${g} > 1 → Outputs COLLIDE! Multiple inputs map to the same residue, destroying inverses.`}
          </div>
        </div>
        <span
          className={`px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold border ${
            isBijection
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
              : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
          }`}
        >
          {isBijection ? 'BIJECTION (INVERTIBLE)' : `COLLISION (${Object.keys(hitCounts).length}/${n} HIT)`}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mr-1">
          Test multiplier <code className="font-mono">a</code>:
        </span>
        {elements.slice(1).map((a) => {
          const coprime = gcdLocal(a, n) === 1
          const selected = a === safeMult
          return (
            <button
              key={a}
              type="button"
              onClick={() => onChangeMultiplier(a)}
              className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-bold transition-colors cursor-pointer border ${
                selected
                  ? coprime
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-red-600 text-white border-red-600'
                  : coprime
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60'
                    : 'bg-red-50/60 dark:bg-red-950/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/60'
              }`}
            >
              a={a}
            </button>
          )
        })}
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto rounded-lg bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e]">
        <text x={10} y={24} className="font-mono text-[9px] font-bold fill-zinc-400">INPUT x</text>
        <text x={10} y={136} className="font-mono text-[9px] font-bold fill-zinc-400">OUTPUT (a·x)%n</text>

        {elements.map((x) => {
          const y = outputs[x]
          const x1 = posX(x)
          const x2 = posX(y)
          const collides = hitCounts[y] > 1
          const stroke = collides ? '#DC2626' : '#0EA5E9'
          return (
            <motion.path
              key={`arc-${n}-${safeMult}-${x}`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: collides ? 0.72 : 0.78 }}
              transition={{ duration: 0.35, delay: x * 0.02 }}
              d={`M ${x1} 36 C ${x1} 78, ${x2} 78, ${x2} 116`}
              fill="none"
              stroke={stroke}
              strokeWidth={collides ? 2 : 1.75}
            />
          )
        })}

        {elements.map((val) => {
          const xPos = posX(val)
          const hits = hitCounts[val] || 0
          const outFill = hits === 0 ? '#E2E8F0' : hits > 1 ? '#DC2626' : '#059669'
          const outText = hits === 0 ? '#64748B' : '#FFFFFF'
          return (
            <g key={`nodes-${val}`}>
              <circle cx={xPos} cy={32} r={10.5} fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.6" />
              <text x={xPos} y={35.5} textAnchor="middle" className="font-mono text-[9.5px] font-bold fill-zinc-800">
                {val}
              </text>
              <circle cx={xPos} cy={120} r={10.5} fill={outFill} stroke={hits === 0 ? '#94A3B8' : outFill} strokeWidth="1.5" />
              <text x={xPos} y={123.5} textAnchor="middle" className="font-mono text-[9.5px] font-bold" fill={outText}>
                {val}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function AlgebraIntroPage({ studentMode, onNavigate, onOpenNote }) {
  const [demoN, setDemoN] = useState(5)
  const [scaleK, setScaleK] = useState(1.5)
  const [clockStep, setClockStep] = useState(3)
  const [multiplier, setMultiplier] = useState(2)
  const [demoField, setDemoField] = useState(() => computeFieldLocal(5))

  useEffect(() => {
    setDemoField(computeFieldLocal(demoN))
    checkField(demoN).then(setDemoField).catch(() => {})
    setMultiplier((prev) => (prev >= demoN ? Math.max(1, demoN - 1) : prev))
  }, [demoN])

  const nonZeroCount = Math.max(1, demoN - 1)
  const invertibleCount = demoField
    ? demoField.inverse_records.filter((r) => r.element !== 0 && r.has_inverse).length
    : nonZeroCount
  const invertiblePct = Math.round((invertibleCount / nonZeroCount) * 100)

  return (
    <div className="space-y-6">
      <SectionHeader
        title="1. Linear Algebra & Finite Fields Intro"
        subtitle="Why Linear Algebra and modern cryptography depend on scalar fields (ℝ vs ℤₚ)."
        noteLabel="Section 1 Note"
        onOpenNote={onOpenNote}
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 1 • SECTION 1: FOUNDATIONAL CONCEPT"
        explanation="Every vector space (like 2D/3D space ℝⁿ) is built on top of a Scalar Field where you can safely add, subtract, multiply, and divide by any non-zero number."
        goldenRule="Key Insight: Real numbers ℝ have floating-point rounding; prime modular sets ℤₚ give exact lossless arithmetic for security."
        nextLabel="Section 2: Field Checker Lab"
        onNext={() => onNavigate('Field Checker')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="clean-card rounded-2xl p-6 space-y-2.5"
        >
          <span className="theme-pill inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold">
            CONTINUOUS FIELD: ℝ
          </span>
          <h3 className="text-lg font-bold text-zinc-950 dark:text-white">What is Linear Algebra?</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Linear Algebra studies vectors, vector spaces, and linear transformations. Whenever we scale a vector{' '}
            <code className="font-mono font-semibold">k · v</code>, the multiplier{' '}
            <code className="font-mono font-semibold">k</code> must come from a mathematical <b>Field</b>.
          </p>
          <ContinuousLineVisualizer scaleK={scaleK} onChangeK={setScaleK} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.06 }}
          className="clean-card rounded-2xl p-6 space-y-2.5"
        >
          <span className="theme-pill inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold">
            FINITE FIELD: GF(p) = ℤₚ
          </span>
          <h3 className="text-lg font-bold text-zinc-950 dark:text-white">Why Finite Fields?</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            A <b>Finite Field (Galois Field)</b> wraps integers cleanly using modulo{' '}
            <code className="font-mono font-semibold">n</code>. Every computation stays inside{' '}
            <code className="font-mono font-semibold">{'{0, 1, …, n - 1}'}</code> with exact inverses when{' '}
            <b>n is prime</b>.
          </p>
          <ModularClockVisualizer n={demoN} stepJump={clockStep} onChangeStep={setClockStep} />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.1 }}
        className="clean-card rounded-2xl p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="theme-text text-[11px] font-bold uppercase tracking-wider">
              LIVE MODULAR TESTER & BIJECTION LAB (SECTION 1 DEMO)
            </div>
            <h4 className="text-base font-bold text-zinc-950 dark:text-white">
              Compare Prime Fields vs Composite Rings (n = {demoN})
            </h4>
          </div>
          {demoField && (
            <motion.span
              key={`verdict-${demoN}-${demoField.is_field}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`px-2.5 py-1 rounded-md text-xs font-bold border ${
                demoField.is_field
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                  : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
              }`}
            >
              ℤ{toSub(demoN)} → {demoField.verdict}
            </motion.span>
          )}
        </div>

        <input
          type="range"
          min={2}
          max={17}
          value={demoN}
          onChange={(e) => setDemoN(Number(e.target.value))}
          className="theme-range w-full cursor-pointer"
        />

        {demoField && (
          <motion.div
            key={`box-${demoN}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-sky-200/80 dark:border-[#1b324e] bg-[#f2f9ff] dark:bg-[#08121e] p-4 space-y-4"
          >
            <p className="text-sm text-zinc-700 dark:text-zinc-200">{demoField.explanation}</p>

            {/* Invertibility Coverage Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="text-zinc-600 dark:text-zinc-300">
                  Invertible Non-Zero Elements ({invertibleCount} / {nonZeroCount})
                </span>
                <span className={invertiblePct === 100 ? 'text-emerald-600 dark:text-emerald-400 font-mono' : 'text-red-600 dark:text-red-400 font-mono'}>
                  {invertiblePct}%{invertiblePct === 100 ? ' — Full Field Coverage' : ' — Zero Divisors Present'}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${invertiblePct}%` }}
                  transition={{ duration: 0.35 }}
                  className={`h-full rounded-full ${invertiblePct === 100 ? 'bg-emerald-500' : 'bg-red-500'}`}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {demoField.inverse_records.map((rec, idx) => (
                <motion.span
                  key={`${demoN}-${rec.element}`}
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.015 }}
                  className={`px-2 py-0.5 rounded-md font-mono text-xs font-bold border ${
                    rec.element === 0
                      ? 'bg-zinc-100 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400'
                      : rec.has_inverse
                        ? 'bg-white dark:bg-[#0e1c2f] border-emerald-200 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-300'
                        : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800/70 text-red-700 dark:text-red-300'
                  }`}
                >
                  {rec.element}
                  {rec.element !== 0 && (
                    <span className="ml-1 text-[10px] opacity-75">
                      {rec.has_inverse ? `(×${rec.inverse})` : '(✗)'}
                    </span>
                  )}
                </motion.span>
              ))}
            </div>

            <MultiplicationMapVisualizer
              n={demoN}
              multiplier={multiplier}
              onChangeMultiplier={setMultiplier}
            />
          </motion.div>
        )}

        <motion.button
          type="button"
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('Field Checker')}
          className="theme-btn-primary inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
        >
          <span>Open Section 2: Interactive Field Checker</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.button>
      </motion.div>
    </div>
  )
}

/* Section 3: The 7 Field Axioms & Zero Divisors */
export function AxiomProofsPage({ studentMode, onNavigate, onOpenNote }) {
  const [n, setN] = useState(6)
  const [fieldRes, setFieldRes] = useState(null)

  useEffect(() => {
    checkField(n).then(setFieldRes).catch(() => {})
  }, [n])

  const zeroDivisors = []
  if (fieldRes?.multiplication_matrix) {
    const mat = fieldRes.multiplication_matrix
    for (let i = 1; i < n; i++) {
      for (let j = i; j < n; j++) {
        if (mat[i][j] === 0) {
          zeroDivisors.push([i, j])
        }
      }
    }
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="3. The 7 Field Axioms & Zero Divisors"
        subtitle="Detailed proof of which axioms always pass and why Axiom 6 breaks on composite moduli."
        noteLabel="Section 3 Note"
        onOpenNote={onOpenNote}
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 1 • SECTION 3: MATHEMATICAL PROOF"
        explanation="Composite rings (ℤ₆, ℤ₈) satisfy 6 out of 7 axioms yet fail Axiom 6 (Multiplicative Inverse) because of Zero Divisors—two non-zero numbers whose product wraps to 0."
        goldenRule="Exam Proof: If a × b ≡ 0 (mod n) for a, b ≠ 0, then division by a is impossible because multiplying by a⁻¹ would force b = 0."
        nextLabel="Section 4: Extended Euclid"
        onNext={() => onNavigate('Euclid Inverses')}
      />

      <div className="clean-card rounded-2xl divide-y divide-zinc-100 dark:divide-zinc-800 overflow-hidden">
        {SEVEN_AXIOMS.map(([title, formula, desc, alwaysHolds], idx) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.035 }}
            whileHover={{ x: 4 }}
            className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-transform"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="theme-text font-bold text-sm">{title}</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                    alwaysHolds
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                      : 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800'
                  }`}
                >
                  {alwaysHolds ? 'HOLDS FOR ALL n' : 'REQUIRES n PRIME'}
                </span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{desc}</p>
            </div>
            <div className="font-mono text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e] shrink-0">
              {formula}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="clean-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="theme-text text-[11px] font-bold uppercase tracking-wider">
              ZERO-DIVISOR COUNTEREXAMPLE FINDER
            </div>
            <h3 className="text-base font-bold text-zinc-950 dark:text-white">
              Inspect Collisions in ℤ{toSub(n)}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[4, 5, 6, 7, 8, 9, 10, 12].map((val) => (
              <motion.button
                key={val}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setN(val)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                  n === val
                    ? 'theme-btn-primary'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                ℤ{toSub(val)}
              </motion.button>
            ))}
          </div>
        </div>

        {zeroDivisors.length > 0 ? (
          <motion.div
            key={`zd-${n}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-800/70 p-4 space-y-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-red-700 dark:text-red-300">
              <ShieldAlert className="w-4 h-4" />
              <span>ZERO DIVISORS FOUND IN ℤ{toSub(n)} (AXIOM 6 FAILS)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {zeroDivisors.map(([i, j], idx) => (
                <motion.span
                  key={`${i}-${j}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-[#0e1c2f] border border-red-200 dark:border-red-800 font-mono text-xs font-bold text-red-700 dark:text-red-300"
                >
                  {i} × {j} ≡ 0 (mod {n})
                </motion.span>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`ok-${n}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Zero divisors absent in ℤ{toSub(n)}! Because {n} is prime, no non-zero product equals 0 mod {n}.
            </span>
          </motion.div>
        )}
      </div>
    </div>
  )
}

/* Section 4: Extended Euclidean Algorithm & Coprime Keys */
export function EuclidInversesPage({ studentMode, onNavigate, onOpenNote }) {
  const [a, setA] = useState(3)
  const [m, setM] = useState(26)
  const [valRes, setValRes] = useState(null)

  useEffect(() => {
    validateCipherKey(a, 5, m === 26 ? '26' : '29').then(setValRes).catch(() => {})
  }, [a, m])

  const steps = []
  let r0 = Math.max(1, m)
  let r1 = Math.abs(a) % r0
  while (r1 > 0 && steps.length < 10) {
    const q = Math.floor(r0 / r1)
    const rem = r0 % r1
    steps.push(`${r0} = ${q} × ${r1} + ${rem}`)
    r0 = r1
    r1 = rem
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="4. Extended Euclidean Algorithm & Coprime Keys"
        subtitle="How Extended Euclid solves gcd(a, m) = 1 to unlock Affine Cipher decryption."
        noteLabel="Section 4 Note"
        onOpenNote={onOpenNote}
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 2 • SECTION 4: INVERTIBILITY BRIDGE"
        explanation="Even composite alphabets like m = 26 still support valid encryption—as long as key 'a' is coprime to m so gcd(a, 26) = 1."
        goldenRule="Bézout Identity: a·s + m·t = gcd(a, m) = 1 guarantees a unique inverse a⁻¹ ≡ s (mod m)."
        nextLabel="Section 5: Cipher Lab"
        onNext={() => onNavigate('Secret Message Cipher')}
      />

      <div className="clean-card rounded-2xl p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">
              Alphabet Modulus (m)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[26, 29].map((modVal) => (
                <motion.button
                  key={modVal}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setM(modVal)}
                  className={`py-2 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                    m === modVal ? 'theme-btn-primary' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  m = {modVal} {modVal === 29 ? '(Prime)' : '(Composite)'}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="md:col-span-4">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">
              Test Multiplier Key (a)
            </label>
            <input
              type="number"
              min={1}
              max={100}
              value={a}
              onChange={(e) => setA(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-3.5 py-2 font-mono text-sm font-bold text-slate-900 dark:text-white"
            />
          </div>
          <div className="md:col-span-4 flex flex-wrap gap-2">
            {[
              { lbl: 'Valid (a=3, m=26)', aVal: 3, mVal: 26 },
              { lbl: 'Fail (a=2, m=26)', aVal: 2, mVal: 26 },
              { lbl: 'Valid (a=5, m=29)', aVal: 5, mVal: 29 },
            ].map((p) => (
              <motion.button
                key={p.lbl}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setA(p.aVal)
                  setM(p.mVal)
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] hover:border-sky-500 cursor-pointer"
              >
                {p.lbl}
              </motion.button>
            ))}
          </div>
        </div>

        {valRes && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
              key={`${valRes.is_valid}-${a}-${m}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`rounded-xl p-4 border ${
                valRes.is_valid
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  : 'bg-red-50/70 dark:bg-red-950/30 border-red-200 dark:border-red-800'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-xs mb-1.5">
                {valRes.is_valid ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-600" />
                )}
                <span>gcd({a}, {m}) = {valRes.gcd_value}</span>
              </div>
              <div className="font-mono text-sm font-bold text-zinc-900 dark:text-white">
                {valRes.is_valid ? `Inverse exists: a⁻¹ = ${valRes.a_inverse}` : 'No Inverse — Letters Collide!'}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1">{valRes.message}</p>
            </motion.div>

            <div className="rounded-xl border border-sky-200 dark:border-[#1b324e] bg-[#f2f9ff] dark:bg-[#08121e] p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                EUCLIDEAN DIVISION TRACE
              </div>
              <div className="font-mono text-xs space-y-1 text-zinc-800 dark:text-zinc-200">
                {steps.length ? (
                  steps.map((st, idx) => (
                    <motion.div
                      key={`${st}-${idx}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      {idx + 1}. {st}
                    </motion.div>
                  ))
                ) : (
                  <div>Exact divisor step.</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* Section 6: Cipher Security, Totient Keyspace & GF(2^8) */
export function CipherSecurityPage({ studentMode, onNavigate, onOpenNote }) {
  const [sampleMod, setSampleMod] = useState(29)
  const validA = sampleMod === 29 ? 28 : 12
  const totalKeys = validA * sampleMod
  const pct = Math.round((totalKeys / 812) * 100)

  return (
    <div className="space-y-6">
      <SectionHeader
        title="6. Cipher Security, Keyspaces & AES GF(2⁸)"
        subtitle="How Euler's totient bounds Affine keys and scales up to modern AES."
        noteLabel="Section 6 Note"
        onOpenNote={onOpenNote}
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 2 • SECTION 6: CRYPTANALYSIS & AES BRIDGE"
        explanation="Examine the key-space size φ(m) × m, why frequency analysis breaks single-letter ciphers, and how AES uses GF(2⁸) finite fields for modern security."
        goldenRule="Transition: Next up in Stage 3, explore how scalar fields power Linear Algebra vectors, 3D spaces, and AI similarity."
        nextLabel="Section 7: Vectors Theory"
        onNext={() => onNavigate('Scalars Vectors Theory')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          className="clean-card rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="theme-text text-[11px] font-bold uppercase tracking-wider">KEYSPACE SIZE CALCULATOR</span>
            <div className="inline-flex gap-1">
              {[26, 29].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSampleMod(m)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold cursor-pointer ${
                    sampleMod === m ? 'theme-btn-primary' : 'bg-zinc-100 dark:bg-zinc-800'
                  }`}
                >
                  m={m}
                </button>
              ))}
            </div>
          </div>
          <div className="font-mono text-3xl font-extrabold text-zinc-950 dark:text-white">
            {totalKeys} <span className="text-sm font-medium text-zinc-500">total key pairs</span>
          </div>
          <div className="h-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-600"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            />
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            For <code className="font-mono">m = {sampleMod}</code>, there are{' '}
            <code className="font-mono font-bold">φ({sampleMod}) = {validA}</code> invertible choices for{' '}
            <code className="font-mono">a</code> × <code className="font-mono">{sampleMod}</code> shifts for{' '}
            <code className="font-mono">b</code>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          whileHover={{ y: -3 }}
          className="clean-card rounded-2xl p-6 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 dark:text-white">
            <Lock className="theme-text w-4 h-4" />
            <span>From Classical Affine to AES-128</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Because a classical Affine cipher maps each single letter identically, <b>2 known ciphertext-plaintext pairs</b>{' '}
            (<code className="font-mono">y₁ - y₂ ≡ a(x₁ - x₂) mod m</code>) recover both keys. Modern <b>AES</b> solves
            this by replacing <code className="font-mono">ℤ₂₆</code> with the 256-byte finite field{' '}
            <code className="font-mono font-bold">GF(2⁸)</code>.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
