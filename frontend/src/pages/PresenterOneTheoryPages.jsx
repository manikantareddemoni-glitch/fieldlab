import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Lock, ShieldAlert, XCircle } from 'lucide-react'
import { checkField, validateCipherKey } from '../api/client'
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
export function AlgebraIntroPage({ studentMode, onNavigate, onOpenNote }) {
  const [demoN, setDemoN] = useState(5)
  const [demoField, setDemoField] = useState(null)

  useEffect(() => {
    checkField(demoN).then(setDemoField).catch(() => {})
  }, [demoN])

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
          whileHover={{ y: -3 }}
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.06 }}
          whileHover={{ y: -3 }}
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
              LIVE MODULAR TESTER (SECTION 1 DEMO)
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
            className="rounded-xl border border-sky-200/80 dark:border-[#1b324e] bg-[#f2f9ff] dark:bg-[#08121e] p-4 space-y-3"
          >
            <p className="text-sm text-zinc-700 dark:text-zinc-200">{demoField.explanation}</p>
            <div className="flex flex-wrap gap-1.5">
              {demoField.elements.map((el, idx) => (
                <motion.span
                  key={`${demoN}-${el}`}
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.02 }}
                  className="px-2 py-0.5 rounded-md font-mono text-xs font-bold bg-white dark:bg-[#0e1c2f] border border-sky-200 dark:border-[#1b324e] text-zinc-800 dark:text-zinc-200"
                >
                  {el}
                </motion.span>
              ))}
            </div>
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
