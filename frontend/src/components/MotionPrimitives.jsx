import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, Lightbulb, Sparkles, X } from 'lucide-react'

const FLOATING_GLYPHS = [
  { text: 'ℤₚ', top: '14%', left: '78%', dur: 11 },
  { text: 'gcd=1', top: '34%', left: '88%', dur: 14 },
  { text: 'û = v/‖v‖', top: '62%', left: '82%', dur: 12 },
  { text: 'cos θ', top: '78%', left: '22%', dur: 13 },
  { text: 'ℝ³', top: '26%', left: '26%', dur: 15 },
]

export function AnimatedAmbientBackground() {
  /* Live floating sky-blue aurora orbs + drifting mathematical glyphs over dot-grid */
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.38] dark:opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(rgba(14, 165, 233, 0.24) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        className="animate-ambient-slow absolute -top-28 -right-24 w-[460px] h-[460px] rounded-full blur-3xl opacity-35 dark:opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, transparent 70%)' }}
      />
      <div
        className="animate-ambient-reverse absolute -bottom-32 left-48 w-[420px] h-[420px] rounded-full blur-3xl opacity-25 dark:opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, transparent 70%)' }}
      />
      {FLOATING_GLYPHS.map((g, idx) => (
        <motion.span
          key={g.text}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.05, 0.14, 0.05],
            y: [0, -18, 0],
            x: [0, idx % 2 === 0 ? 10 : -10, 0],
          }}
          transition={{ duration: g.dur, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.9 }}
          style={{ top: g.top, left: g.left }}
          className="hidden md:block absolute font-mono font-bold text-2xl text-sky-600 dark:text-sky-400 select-none"
        >
          {g.text}
        </motion.span>
      ))}
    </div>
  )
}

export function AnimatedNumber({ value, decimals = 0, suffix = '' }) {
  const numeric = typeof value === 'number' && Number.isFinite(value)
  const [display, setDisplay] = useState(numeric ? value : 0)

  useEffect(() => {
    if (!numeric) return
    const start = display
    const end = value
    if (Math.abs(start - end) < 1e-6) {
      setDisplay(end)
      return
    }
    const duration = 380
    const startTime = performance.now()
    let rafId = 0

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(start + (end - start) * eased)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [value])

  if (!numeric) {
    return <span>{value}{suffix}</span>
  }
  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString()
  return <span>{formatted}{suffix}</span>
}

export function SectionHeader({ title, subtitle, noteLabel = 'Textbook Note', onOpenNote, rightContent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between mb-6"
    >
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {title}
          </h1>
          {onOpenNote && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenNote}
              className="no-print inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-white dark:bg-[#0e1c2f] border border-sky-200 dark:border-[#1b324e] text-zinc-700 dark:text-zinc-200 hover:border-sky-500 dark:hover:border-sky-400 transition-colors cursor-pointer shadow-2xs"
            >
              <BookOpen className="theme-text w-3.5 h-3.5" />
              <span>{noteLabel}</span>
            </motion.button>
          )}
        </div>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {subtitle}
        </p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 h-[2px] w-16 origin-left rounded-full bg-gradient-to-r from-sky-400 to-sky-600"
        />
      </div>
      {rightContent && <div className="shrink-0">{rightContent}</div>}
    </motion.div>
  )
}

export function StudentGuideBanner({
  visible,
  stageLabel,
  explanation,
  goldenRule,
  nextLabel,
  onNext,
}) {
  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="student-guide"
          initial={{ opacity: 0, height: 0, y: -6 }}
          animate={{ opacity: 1, height: 'auto', y: 0 }}
          exit={{ opacity: 0, height: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden mb-6 no-print"
        >
          <div className="rounded-2xl border border-sky-200 dark:border-[#1b324e] border-l-4 border-l-sky-500 dark:border-l-sky-400 bg-white dark:bg-[#0e1c2f] p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 flex-1">
              <motion.div
                animate={{ rotate: [0, -6, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 4 }}
                className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/60 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0"
              >
                <Lightbulb className="w-4 h-4" />
              </motion.div>
              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  {stageLabel}
                </div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {explanation}
                </p>
                <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 pt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400 shrink-0" />
                  <span>{goldenRule}</span>
                </div>
              </div>
            </div>
            {nextLabel && onNext && (
              <motion.button
                type="button"
                whileHover={{ x: 4, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onNext}
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-sky-200 dark:border-[#1b324e] bg-[#f2f9ff] dark:bg-[#08121e] hover:border-sky-500 dark:hover:border-sky-400 text-zinc-900 dark:text-zinc-100 text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{nextLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 theme-text" />
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function KpiCard({ label, value, icon: Icon, caption, accentClass = 'text-zinc-950 dark:text-zinc-50', badge, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ duration: 0.28, delay, ease: [0.22, 1, 0.36, 1] }}
      className="clean-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between group"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {label}
        </span>
        {badge || (
          Icon && (
            <motion.div
              whileHover={{ rotate: 8, scale: 1.1 }}
              className="w-7 h-7 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-[#1b324e] flex items-center justify-center theme-text transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
            </motion.div>
          )
        )}
      </div>
      <div className={`font-mono text-2xl sm:text-[28px] font-bold mt-2 tracking-tight ${accentClass}`}>
        {value}
      </div>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-snug">
        {caption}
      </p>
    </motion.div>
  )
}

export function TextbookNoteModal({ note, onClose }) {
  useEffect(() => {
    if (!note) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [note, onClose])

  return (
    <AnimatePresence>
      {note && (
        <motion.div
          key="textbook-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-xs"
        >
          <motion.div
            key="textbook-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
              <span className="theme-pill inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{note.badge}</span>
              </span>
              <motion.button
                type="button"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="p-6 max-h-[72vh] overflow-y-auto space-y-5">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {note.title}
                </h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {note.definition}
                </p>
              </div>

              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Core Mathematical Formula
                </div>
                <div className="rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-4 py-3 font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  {note.formula}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(note.variables || []).map((v) => (
                    <span
                      key={v}
                      className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-sky-200 dark:border-[#1b324e] border-l-4 border-l-sky-500 dark:border-l-sky-400 bg-sky-50/80 dark:bg-sky-950/35 p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 mb-1">
                  Worked Example
                </div>
                <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {note.example}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Key Viva Takeaways
                </div>
                <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300 list-disc pl-5">
                  {(note.takeaways || []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-3.5 border-t border-zinc-200 dark:border-zinc-800 flex justify-end bg-zinc-50/70 dark:bg-zinc-900/50">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="theme-btn-primary px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer"
              >
                Got it, continue
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
