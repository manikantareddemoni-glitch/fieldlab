import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Lock, Pause, Play, RotateCcw, Unlock, XCircle } from 'lucide-react'
import { runCipher, validateCipherKey } from '../api/client'
import { SectionHeader, StudentGuideBanner } from '../components/MotionPrimitives'

const formatBadge = (ch) => (ch === ' ' ? '␣' : ch)

function IndexShiftChart({ steps, modulus, palette }) {
  if (!steps || steps.length === 0) return null
  const shown = steps.slice(0, 18)

  return (
    <div className="clean-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            INDEX TRANSFORMATION BAR CHART
          </span>
          <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
            Plaintext Index (x) vs Transformed Index (y) mod {modulus}
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: palette.primary }}>
            <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: palette.primary }} /> Input x
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: palette.tertiary }}>
            <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: palette.tertiary }} /> Output y
          </span>
        </div>
      </div>

      <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${shown.length}, minmax(0, 1fr))` }}>
        {shown.map((s, idx) => {
          const hIn = Math.max(8, (s.input_index / Math.max(1, modulus - 1)) * 120)
          const hOut = Math.max(8, (s.output_index / Math.max(1, modulus - 1)) * 120)
          return (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div className="h-[126px] w-full flex items-end justify-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: hIn }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                  title={`Input ${formatBadge(s.input_char)}: ${s.input_index}`}
                  className="w-2.5 rounded-t-md"
                  style={{ backgroundColor: palette.primary }}
                />
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: hOut }}
                  transition={{ duration: 0.4, delay: idx * 0.03 + 0.08 }}
                  title={`Output ${formatBadge(s.output_char)}: ${s.output_index}`}
                  className="w-2.5 rounded-t-md"
                  style={{ backgroundColor: palette.tertiary }}
                />
              </div>
              <span className="font-mono text-[10px] font-bold text-zinc-500 dark:text-zinc-400 truncate">
                {formatBadge(s.input_char)}→{formatBadge(s.output_char)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function CipherPage({
  cipherState,
  onUpdateCipherState,
  studentMode,
  palette,
  onNavigate,
  onOpenNote,
  onLog,
}) {
  const { alphabetMode, a, b, text, encryptRes, decryptRes } = cipherState
  const [keyInfo, setKeyInfo] = useState(null)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('enc')
  const [playIdx, setPlayIdx] = useState(-1)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    let ignore = false
    validateCipherKey(a, b, alphabetMode)
      .then((res) => {
        if (!ignore) setKeyInfo(res)
      })
      .catch(() => {})
    return () => {
      ignore = true
    }
  }, [a, b, alphabetMode])

  const stepsForAnim = encryptRes?.steps || decryptRes?.steps || []

  useEffect(() => {
    if (!isPlaying || stepsForAnim.length === 0) return
    const timer = setInterval(() => {
      setPlayIdx((prev) => {
        if (prev + 1 >= stepsForAnim.length) {
          setIsPlaying(false)
          return stepsForAnim.length - 1
        }
        return prev + 1
      })
    }, 360)
    return () => clearInterval(timer)
  }, [isPlaying, stepsForAnim.length])

  const handleRun = async (mode) => {
    setError(null)
    try {
      const data = await runCipher(mode, text, a, b, alphabetMode)
      onUpdateCipherState({
        encryptRes: data.encrypt,
        decryptRes: data.decrypt,
      })
      setPlayIdx(0)
      setIsPlaying(true)
      setActiveTab(mode === 'encrypt' ? 'enc' : 'dec')
      const target = data.encrypt || data.decrypt
      onLog(
        'Secret Message Cipher',
        `${mode === 'encrypt' ? 'Encrypted' : 'Decrypted'} ${target.input_text.length} chars (mod ${target.modulus})`,
        `a=${target.a}, b=${target.b}, a^-1=${target.a_inverse}`
      )
    } catch (err) {
      setError(err.message)
    }
  }

  const m = Number(alphabetMode)

  return (
    <div className="space-y-6">
      <SectionHeader
        title="5. Secret Message Cipher (Affine Engine)"
        subtitle="Encrypt and decrypt messages using E(x) = (a·x + b) mod m and D(y) = a⁻¹·(y - b) mod m."
        onOpenNote={onOpenNote}
        rightContent={
          <div className="inline-flex p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            {[
              { id: '29', label: '29-Symbol (A-Z, ., ?)' },
              { id: '26', label: '26-Symbol (A-Z)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onUpdateCipherState({ alphabetMode: opt.id })}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  alphabetMode === opt.id
                    ? 'theme-btn-primary'
                    : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        }
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 2 • SECTION 5: AFFINE ENCRYPTION LAB"
        explanation="Encryption maps each symbol index x via (a·x + b) mod m. To decrypt uniquely, we need the modular inverse a⁻¹ mod m so no two letters collide."
        goldenRule="Exam Golden Rule: Even when modulus m = 26 is composite, key 'a' works if and only if gcd(a, m) = 1 (e.g. a = 3 works, a = 2 fails)."
        nextLabel="Section 6: Cipher Security"
        onNext={() => onNavigate('Cipher Security')}
      />

      {/* Key Config & Validation Card */}
      <div className="clean-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
              Multiplicative Key (a)
            </label>
            <input
              type="number"
              min={0}
              max={500}
              value={a}
              onChange={(e) => onUpdateCipherState({ a: Number(e.target.value) })}
              className="w-full rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-3.5 py-2 font-mono text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-400/45"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
              Additive Shift (b)
            </label>
            <input
              type="number"
              min={0}
              max={500}
              value={b}
              onChange={(e) => onUpdateCipherState({ b: Number(e.target.value) })}
              className="w-full rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-3.5 py-2 font-mono text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-400/45"
            />
          </div>
          <div className="md:col-span-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onUpdateCipherState({ alphabetMode: '29', a: 5, b: 8, text: 'HELLO FIELDLAB?' })}
              className="px-3 py-2 rounded-lg text-xs font-semibold border border-sky-200 dark:border-[#1b324e] bg-[#f2f9ff] dark:bg-[#08121e] hover:border-sky-500 dark:hover:border-sky-400 text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              Valid m=29 (a=5, b=8)
            </button>
            <button
              type="button"
              onClick={() => onUpdateCipherState({ alphabetMode: '26', a: 3, b: 7, text: 'LINEARALGEBRA' })}
              className="px-3 py-2 rounded-lg text-xs font-semibold border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 cursor-pointer"
            >
              Valid m=26 (a=3)
            </button>
            <button
              type="button"
              onClick={() => onUpdateCipherState({ alphabetMode: '26', a: 2, b: 5, text: 'SECRET' })}
              className="px-3 py-2 rounded-lg text-xs font-semibold border border-red-200 dark:border-red-800 bg-red-50/70 dark:bg-red-950/50 text-red-700 dark:text-red-300 cursor-pointer"
            >
              Invalid m=26 (a=2)
            </button>
          </div>
        </div>

        {keyInfo && (
          <motion.div
            key={`${keyInfo.is_valid}-${keyInfo.a}-${m}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-xl p-4 border ${
              keyInfo.is_valid
                ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70'
                : 'bg-red-50/60 dark:bg-red-950/30 border-red-200 dark:border-red-800/70'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                    keyInfo.is_valid
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
                      : 'bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800'
                  }`}
                >
                  {keyInfo.is_valid ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                  {keyInfo.is_valid ? 'VALID KEY' : 'INVALID KEY'}
                </span>
                <span className="font-mono text-zinc-900 dark:text-zinc-100">
                  m = {m} • a = {keyInfo.a} • b = {keyInfo.b}
                  {keyInfo.is_valid ? ` • a⁻¹ = ${keyInfo.a_inverse}` : ''}
                </span>
              </div>
              <span
                className={`font-mono text-xs font-bold ${
                  keyInfo.is_valid ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'
                }`}
              >
                gcd({keyInfo.a}, {m}) = {keyInfo.gcd_value} {keyInfo.is_valid ? '' : '≠ 1'}
              </span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1.5">{keyInfo.message}</p>
          </motion.div>
        )}
      </div>

      {/* Input Box & Actions */}
      <div className="clean-card rounded-2xl p-5 sm:p-6 space-y-4">
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Message Input ({m}-Symbol Alphabet)
        </label>
        <textarea
          rows={3}
          value={text}
          onChange={(e) => onUpdateCipherState({ text: e.target.value })}
          placeholder="Enter message using characters from the selected alphabet..."
          className="w-full rounded-xl border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] p-3.5 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-400/45"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.985 }}
            onClick={() => handleRun('encrypt')}
            className="theme-btn-primary inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>Encrypt →</span>
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.985 }}
            onClick={() => handleRun('decrypt')}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] hover:border-sky-500 dark:hover:border-sky-400 text-zinc-800 dark:text-zinc-100 text-sm font-semibold cursor-pointer"
          >
            <Unlock className="w-4 h-4" />
            <span>← Decrypt</span>
          </motion.button>
          <button
            type="button"
            onClick={() => {
              setError(null)
              setIsPlaying(false)
              setPlayIdx(-1)
              onUpdateCipherState({ text: '', encryptRes: null, decryptRes: null })
            }}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear</span>
          </button>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 px-4 py-3 text-xs sm:text-sm font-medium text-red-700 dark:text-red-300"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Animated Pipeline Results */}
      {(encryptRes || decryptRes) && (
        <div className="space-y-5">
          {stepsForAnim.length > 0 && (
            <div className="clean-card rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    LIVE MODULAR CHARACTER ANIMATOR
                  </span>
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                    Step-by-Step Symbol Transformation
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isPlaying && playIdx >= stepsForAnim.length - 1) setPlayIdx(0)
                      setIsPlaying((p) => !p)
                    }}
                    className="theme-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pause' : 'Play Trace'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlayIdx(0)
                      setIsPlaying(true)
                    }}
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 cursor-pointer"
                    title="Replay"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {stepsForAnim.map((st, idx) => {
                  const active = idx === playIdx
                  const passed = idx <= playIdx
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false)
                        setPlayIdx(idx)
                      }}
                      animate={{ scale: active ? 1.05 : 1 }}
                      style={
                        active
                          ? { background: 'var(--btn-bg)', borderColor: 'var(--accent-2)', color: 'var(--btn-text)' }
                          : undefined
                      }
                      className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs cursor-pointer transition-colors ${
                        active
                          ? 'shadow-sm'
                          : passed
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                            : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500'
                      }`}
                    >
                      {formatBadge(st.input_char)} → {formatBadge(st.output_char)}
                    </motion.button>
                  )
                })}
              </div>

              {playIdx >= 0 && stepsForAnim[playIdx] && (
                <motion.div
                  key={playIdx}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs sm:text-sm"
                >
                  <span>
                    Char #{playIdx + 1}: <b>'{formatBadge(stepsForAnim[playIdx].input_char)}'</b> (x ={' '}
                    {stepsForAnim[playIdx].input_index})
                  </span>
                  <span className="theme-text inline-flex items-center gap-2 font-bold">
                    <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.1, repeat: Infinity }}>
                      <ArrowRight className="w-4 h-4" />
                    </motion.span>
                    {stepsForAnim[playIdx].formula}
                    <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.1, repeat: Infinity, delay: 0.2 }}>
                      <ArrowRight className="w-4 h-4" />
                    </motion.span>
                    <b>'{formatBadge(stepsForAnim[playIdx].output_char)}'</b>
                  </span>
                </motion.div>
              )}
            </div>
          )}

          {encryptRes && decryptRes ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="clean-card rounded-2xl p-5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  1. ORIGINAL MESSAGE
                </div>
                <div className="font-mono text-lg font-bold text-zinc-950 dark:text-white mt-2 break-words">
                  {encryptRes.input_text}
                </div>
                <div className="font-mono text-[11px] text-zinc-400 mt-2">
                  x = [{encryptRes.input_indices.join(', ')}]
                </div>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  2. ENCRYPTED CIPHERTEXT
                </div>
                <div className="theme-text font-mono text-lg font-bold mt-2 break-words">
                  {encryptRes.output_text}
                </div>
                <div className="font-mono text-[11px] text-zinc-400 mt-2">
                  y = [{encryptRes.output_indices.join(', ')}]
                </div>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  3. RECOVERED ORIGINAL
                </div>
                <div className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-2 break-words">
                  {decryptRes.output_text}
                </div>
                <div className="font-mono text-[11px] text-zinc-400 mt-2">
                  Using a⁻¹ = {decryptRes.a_inverse} mod {decryptRes.modulus}
                </div>
              </div>
            </div>
          ) : (
            decryptRes && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="clean-card rounded-2xl p-5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">INPUT CIPHERTEXT</div>
                  <div className="font-mono text-lg font-bold mt-2 break-words">{decryptRes.input_text}</div>
                </div>
                <div className="clean-card rounded-2xl p-5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">RECOVERED MESSAGE</div>
                  <div className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-2 break-words">
                    {decryptRes.output_text}
                  </div>
                </div>
              </div>
            )
          )}

          {/* Anchored Tab Bar */}
          <div className="inline-flex p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 gap-1">
            {[
              ...(encryptRes ? [{ id: 'enc', label: 'Encryption Steps E(x)' }] : []),
              ...(decryptRes ? [{ id: 'dec', label: 'Decryption Steps D(y)' }] : []),
              { id: 'chart', label: 'Index Bar Chart' },
            ].map((t) => {
              const active = activeTab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`relative px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    active ? 'text-zinc-950 dark:text-white' : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cipherTab"
                      transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              )
            })}
          </div>

          {activeTab === 'chart' ? (
            <IndexShiftChart steps={(encryptRes || decryptRes).steps} modulus={(encryptRes || decryptRes).modulus} palette={palette} />
          ) : (
            (() => {
              const res = activeTab === 'enc' && encryptRes ? encryptRes : decryptRes
              if (!res) return null
              return (
                <div className="overflow-x-auto rounded-2xl border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] shadow-xs">
                  <table className="w-full border-collapse font-mono text-xs text-center">
                    <thead>
                      <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                        <th className="py-3 px-4">#</th>
                        <th className="py-3 px-4">Input</th>
                        <th className="py-3 px-4">Index</th>
                        <th className="py-3 px-4 text-left">Modular Calculation (mod {res.modulus})</th>
                        <th className="py-3 px-4">Result Index</th>
                        <th className="py-3 px-4">Output</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                      {res.steps.map((s) => (
                        <tr key={s.position} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                          <td className="py-2.5 px-4">{s.position + 1}</td>
                          <td className="py-2.5 px-4 font-bold">{formatBadge(s.input_char)}</td>
                          <td className="py-2.5 px-4">{s.input_index}</td>
                          <td className="py-2.5 px-4 text-left">{s.formula}</td>
                          <td className="py-2.5 px-4">{s.output_index}</td>
                          <td className="py-2.5 px-4 font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/40">
                            {formatBadge(s.output_char)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            })()
          )}
        </div>
      )}
    </div>
  )
}
