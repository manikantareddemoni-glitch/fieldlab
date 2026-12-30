import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  FileBarChart2,
  GitBranch,
  GraduationCap,
  KeyRound,
  Layers,
  LayoutGrid,
  MoveUpRight,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'

export const STAGES = [
  {
    title: 'STAGE 1: ALGEBRAIC STRUCTURES',
    items: [
      {
        id: 'Algebra Intro',
        num: '1.',
        label: 'Linear Algebra & Fields',
        subtitle: 'Vector spaces over scalar fields',
        icon: Sparkles,
      },
      {
        id: 'Field Checker',
        num: '2.',
        label: 'Field Checker (ℤₙ)',
        subtitle: 'Interactive 7-axiom & Cayley lab',
        icon: ShieldCheck,
      },
      {
        id: 'Axiom Proofs',
        num: '3.',
        label: 'Field Axioms & Proofs',
        subtitle: 'Zero divisors & composite rings',
        icon: Scale,
      },
    ],
  },
  {
    title: 'STAGE 2: MODULAR CRYPTOGRAPHY',
    items: [
      {
        id: 'Euclid Inverses',
        num: '4.',
        label: 'Extended Euclid & Inverses',
        subtitle: 'Bézout & gcd(a,m)=1 keyspace',
        icon: GitBranch,
      },
      {
        id: 'Secret Message Cipher',
        num: '5.',
        label: 'Secret Message Cipher',
        subtitle: 'Live Affine encryption animator',
        icon: KeyRound,
      },
      {
        id: 'Cipher Security',
        num: '6.',
        label: 'Cipher Security & GF(2⁸)',
        subtitle: 'Attacks, totient & AES bridge',
        icon: ShieldAlert,
      },
    ],
  },
  {
    title: 'STAGE 3: LINEAR ALGEBRA & AI',
    items: [
      {
        id: 'Scalars Vectors Theory',
        num: '7.',
        label: 'Scalars vs Vectors Theory',
        subtitle: 'Magnitude, direction & scaling',
        icon: Layers,
      },
      {
        id: 'Scalars & Vectors',
        num: '8.',
        label: 'Scalars & Vectors 3D Lab',
        subtitle: 'NumPy 2D/3D canvas simulator',
        icon: MoveUpRight,
      },
      {
        id: 'Cosine & ML',
        num: '9.',
        label: 'Dot Product & AI Cosine',
        subtitle: 'Orthogonality & embedding search',
        icon: Cpu,
      },
    ],
  },
  {
    title: 'STAGE 4: PROJECT & REPORTS',
    items: [
      {
        id: 'Viva & Applications',
        num: '10.',
        label: 'Applications & Viva Q&A',
        subtitle: 'AES, ECC, QR codes & defense QA',
        icon: Briefcase,
      },
      {
        id: 'About Project',
        num: '11.',
        label: 'About Project',
        subtitle: 'Team flow, stack & syllabus map',
        icon: Compass,
      },
      {
        id: 'Executive Summary Report',
        num: '12.',
        label: 'Executive Summary Report',
        subtitle: 'Full audit sheet & Print/PDF',
        icon: FileBarChart2,
      },
    ],
  },
]

function SidebarBody({
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapse,
  mobileClose,
}) {
  const isHome = activePage === 'Dashboard'
  const [openStages, setOpenStages] = useState({
    'STAGE 1: ALGEBRAIC STRUCTURES': true,
    'STAGE 2: MODULAR CRYPTOGRAPHY': true,
    'STAGE 3: LINEAR ALGEBRA & AI': true,
    'STAGE 4: PROJECT & REPORTS': true,
  })

  const toggleStage = (title) => {
    setOpenStages((prev) => ({ ...prev, [title]: !prev[title] }))
  }

  let animOrder = 0

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header (64px brand bar) */}
      <div className="h-16 px-4 border-b border-sky-200/70 dark:border-[#1b324e] flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={() => {
            onSelectPage('Dashboard')
            mobileClose?.()
          }}
          className="flex items-center gap-3 text-left cursor-pointer group"
        >
          <motion.div
            whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
            transition={{ duration: 0.4 }}
            className="theme-btn-primary w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          >
            <GraduationCap className="w-4 h-4" />
          </motion.div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="flex items-center gap-2 leading-none">
                <span className="font-bold text-base tracking-tight text-zinc-950 dark:text-white">
                  Field<span className="theme-text">Lab</span>
                </span>
                <span className="theme-pill text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                  12 Sections
                </span>
              </div>
              <div className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 mt-1 truncate">
                Linear Algebra Hub
              </div>
            </div>
          )}
        </button>

        {mobileClose ? (
          <motion.button
            type="button"
            whileHover={{ rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={mobileClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </motion.button>
        ) : (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:flex p-1.5 rounded-lg text-zinc-400 hover:text-sky-600 dark:hover:text-sky-300 hover:bg-sky-50 dark:hover:bg-[#0e1c2f] transition-colors cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </motion.button>
        )}
      </div>

      {/* Spacious, Smoothly Animated Scrollable Navigation */}
      <div className="flex-1 min-h-0 overflow-y-auto px-3.5 py-3 space-y-2.5">
        <motion.button
          type="button"
          whileHover={{ x: collapsed ? 0 : 4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            onSelectPage('Dashboard')
            mobileClose?.()
          }}
          title={collapsed ? 'Home & Overview' : undefined}
          className={`w-full flex items-center ${
            collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3.5 py-2.5'
          } rounded-xl text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
            isHome
              ? 'theme-btn-primary'
              : 'text-zinc-600 dark:text-zinc-300 hover:bg-sky-50/70 dark:hover:bg-[#0e1c2f] hover:text-zinc-950 dark:hover:text-white'
          }`}
        >
          <LayoutGrid className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Home &amp; Overview</span>}
        </motion.button>

        {/* 4 Smooth Accordion Stages Containing 12 Spaced Sections */}
        {STAGES.map((stage) => {
          const isStageOpen = collapsed || openStages[stage.title] !== false
          return (
            <div key={stage.title} className="space-y-1">
              {!collapsed && (
                <button
                  type="button"
                  onClick={() => toggleStage(stage.title)}
                  className="w-full flex items-center justify-between px-2.5 pt-2.5 pb-1 text-[10px] uppercase font-bold tracking-wider text-zinc-400 hover:text-sky-600 dark:text-zinc-500 dark:hover:text-sky-400 transition-colors cursor-pointer"
                >
                  <span>{stage.title}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isStageOpen ? 'rotate-0' : '-rotate-90'
                    }`}
                  />
                </button>
              )}

              <AnimatePresence initial={false}>
                {isStageOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden space-y-1"
                  >
                    {stage.items.map((item) => {
                      const Icon = item.icon
                      const isActive = activePage === item.id
                      const idx = animOrder++
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.22, delay: idx * 0.025 }}
                          whileHover={{ x: collapsed ? 0 : 4 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={() => {
                            onSelectPage(item.id)
                            mobileClose?.()
                          }}
                          title={collapsed ? `${item.num} ${item.label}` : undefined}
                          className={`group relative w-full flex items-start ${
                            collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5'
                          } rounded-xl text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'text-zinc-950 dark:text-white'
                              : 'text-zinc-600 dark:text-zinc-400 hover:bg-sky-50/70 dark:hover:bg-[#0e1c2f]/80 hover:text-zinc-950 dark:hover:text-zinc-100'
                          }`}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="sidebarActivePill"
                              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                              className="absolute inset-0 rounded-xl bg-sky-50/90 dark:bg-[#0e1c2f] border border-sky-200 dark:border-[#1b324e] shadow-xs pointer-events-none"
                            >
                              <span className="absolute left-0 top-2 bottom-2 w-[3.5px] rounded-r-full bg-sky-500 dark:bg-sky-400" />
                            </motion.div>
                          )}
                          <Icon
                            className={`w-4 h-4 shrink-0 mt-0.5 relative z-10 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${
                              isActive ? 'theme-text' : ''
                            }`}
                          />
                          {!collapsed && (
                            <div className="min-w-0 flex-1 relative z-10">
                              <div className="flex items-center justify-between gap-2">
                                <span className={`text-[12.5px] leading-snug truncate ${isActive ? 'font-bold' : 'font-semibold'}`}>
                                  {item.num} {item.label}
                                </span>
                                <ChevronRight
                                  className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                                    isActive
                                      ? 'opacity-100 translate-x-0 theme-text'
                                      : 'opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0'
                                  }`}
                                />
                              </div>
                              <div className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5 truncate">
                                {item.subtitle}
                              </div>
                            </div>
                          )}
                        </motion.button>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      {/* Opaque Footer Reference Card */}
      {!collapsed && (
        <div className="p-3 border-t border-sky-200/70 dark:border-[#1b324e] bg-[#eef7ff] dark:bg-[#08121e] shrink-0">
          <div className="rounded-xl bg-white dark:bg-[#0e1c2f] border border-sky-200/70 dark:border-[#1b324e] p-3 text-xs text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
              <BookOpen className="theme-text w-3.5 h-3.5" />
              <span>Reference Formulas</span>
            </div>
            <div className="text-[11px] leading-relaxed space-y-0.5 font-mono">
              <div>• ℤₙ field iff <b className="text-zinc-900 dark:text-zinc-200">n prime</b></div>
              <div>• Key valid iff <b className="text-zinc-900 dark:text-zinc-200">gcd(a, m) = 1</b></div>
              <div>• Unit vector: <b className="text-zinc-900 dark:text-zinc-200">û = v / ‖v‖</b></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Sidebar({
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 320 }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        style={{ backgroundColor: 'var(--bg-sidebar)', borderColor: 'var(--border-color)' }}
        className="hidden lg:flex fixed top-0 bottom-0 left-0 z-40 flex-col border-r"
      >
        <SidebarBody
          activePage={activePage}
          onSelectPage={onSelectPage}
          collapsed={collapsed}
          onToggleCollapse={onToggleCollapse}
        />
      </motion.aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseMobile}
            className="lg:hidden fixed inset-0 z-50 bg-zinc-950/50 backdrop-blur-xs"
          >
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: 'var(--bg-sidebar)', borderColor: 'var(--border-color)' }}
              className="w-80 h-full border-r shadow-2xl"
            >
              <SidebarBody
                activePage={activePage}
                onSelectPage={onSelectPage}
                collapsed={false}
                mobileClose={onCloseMobile}
              />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
