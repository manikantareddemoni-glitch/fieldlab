import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Cpu, Layers, Shield, Users } from 'lucide-react'
import { SectionHeader, StudentGuideBanner } from '../components/MotionPrimitives'

export default function AboutPage({ meta, teamInfo, studentMode, onNavigate, onOpenNote }) {
  const topics = meta?.syllabus_topics || []
  const stack = meta?.tech_stack || ['Python', 'NumPy', 'Starlette', 'React', 'Tailwind', 'Framer Motion', 'pytest']

  return (
    <div className="space-y-6">
      <SectionHeader
        title="11. About FIELDLAB — Project & Architecture"
        subtitle="Section 11 of 12 • Two-student presenter division, pure-Python & NumPy architecture, and complete syllabus map."
        onOpenNote={onOpenNote}
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 4 • SECTION 11: ABOUT PROJECT"
        explanation="Both presenters close here by summarizing how theoretical Module 1 mathematics connects directly to deterministic pure-Python and NumPy engines tested by pytest."
        goldenRule="Final Step: Continue to Section 12 (Executive Summary Report) to enter your two student names and print the official viva report."
        nextLabel="Section 12: Print Report"
        onNext={() => onNavigate('Executive Summary Report')}
      />

      <div className="theme-hero rounded-2xl p-6 sm:p-7 space-y-5">
        <div>
          <span className="theme-pill inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider">
            Two-Student Capstone Project • Module 1
          </span>
          <h2 className="theme-gradient-text mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
            {meta?.app_name || 'FIELDLAB'}
          </h2>
          <p className="text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-200 mt-1">
            {meta?.app_full_title || 'Finite Field Intelligence & Mathematical Exploration Platform'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Subject</div>
            <div className="font-semibold text-sm mt-1 text-zinc-950 dark:text-white">
              {meta?.subject_name || 'Mathematics – Field Lab'}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Academic Module</div>
            <div className="font-semibold text-sm mt-1 text-zinc-950 dark:text-white">
              {meta?.module_name || 'Module 1 – Foundations of Linear Algebra'}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Core Stack</div>
            <div className="font-semibold text-sm mt-1 text-zinc-950 dark:text-white">
              {[...new Set([...stack, 'React', 'Framer Motion'])].join(' • ')}
            </div>
          </div>
        </div>
      </div>

      {/* Two-Student Presentation Split */}
      <div className="clean-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 font-bold text-base text-zinc-950 dark:text-white">
          <Users className="theme-text w-4 h-4" />
          <span>Two-Student Presentation Guide (12 Sections)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl p-4 bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-zinc-950 dark:text-white">
                {teamInfo?.student1 || 'Student 1 (Presenter A)'}
              </span>
              <span className="theme-pill px-2 py-0.5 rounded-md text-[10px] font-bold">Sections 1–6</span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Presents Scalar Fields, Finite Field Checker (ℤₙ), Zero Divisors, Extended Euclidean Algorithm,
              Affine Cipher Encryption Lab, and Keyspace / AES GF(2⁸) Security.
            </p>
          </div>

          <div className="rounded-xl p-4 bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-zinc-950 dark:text-white">
                {teamInfo?.student2 || 'Student 2 (Presenter B)'}
              </span>
              <span className="theme-pill px-2 py-0.5 rounded-md text-[10px] font-bold">Sections 7–10 &amp; Close</span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Presents Scalars vs Vectors Theory, 2D/3D NumPy Geometry Explorer, Dot Products &amp; AI Cosine Similarity,
              Industry Applications + Viva Q&amp;A, then leads Sections 11–12 jointly with Student 1.
            </p>
          </div>
        </div>
      </div>

      <div className="clean-card rounded-2xl p-6 space-y-4">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          SYSTEM ARCHITECTURE FLOW
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          <div className="rounded-xl p-4 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 font-semibold text-sm text-zinc-950 dark:text-white">
              <Layers className="theme-text w-4 h-4" /> Animated 12-Section UI
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1">
              Clean Sky Light Blue React workspace with Framer Motion transitions &amp; 60fps 2D/3D Canvas plots.
            </p>
          </div>
          <div className="rounded-xl p-4 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 font-semibold text-sm text-zinc-950 dark:text-white">
              <ArrowRight className="theme-text w-4 h-4" /> Starlette JSON API
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1">
              Real-time REST endpoints powered by Uvicorn with ASGI integration test verification.
            </p>
          </div>
          <div className="rounded-xl p-4 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 font-semibold text-sm text-zinc-950 dark:text-white">
              <Cpu className="theme-text w-4 h-4" /> Python &amp; NumPy Core
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1">
              Exact ℤₙ axioms, Extended Euclidean inverses, and zero-guarded vector algebra.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-bold tracking-tight text-zinc-950 dark:text-white">
          Complete 12-Section Syllabus &amp; Feature Mapping
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topics.map((item, idx) => (
            <motion.div
              key={item.feature}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              whileHover={{ y: -3, scale: 1.01 }}
              className="clean-card rounded-2xl p-5"
            >
              <span className="text-[11px] font-mono font-semibold theme-text">
                {item.feature}
              </span>
              <h4 className="mt-1 font-semibold text-base text-zinc-950 dark:text-white">{item.topic}</h4>
              <p className="mt-1.5 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="clean-card rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2 font-bold text-base text-zinc-950 dark:text-white">
          <Shield className="theme-text w-4 h-4" />
          <span>Mathematical Rigor &amp; Verification Guarantees</span>
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
          {[
            'True Modular Computation: Every axiom in ℤₙ is verified programmatically in field_checker.py and gf_math.py.',
            'Extended Euclidean Algorithm: Modular inverses a⁻¹ mod m are solved via Extended Euclid with gcd(a, m) = 1.',
            'NumPy Linear Algebra: All vector operations use numpy with explicit zero-vector normalization protection.',
            'Automated Testing: Covered by 16 pytest cases across unit math, Starlette ASGI API, and UI smoke checks.',
          ].map((line) => (
            <li key={line} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
