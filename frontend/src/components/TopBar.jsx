import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, FileBarChart2, GraduationCap, Menu, Moon, Sun } from 'lucide-react'
import { STAGES } from './Sidebar'

export default function TopBar({
  activePage,
  onSelectPage,
  contextBadge,
  studentMode,
  onToggleStudentMode,
  darkMode,
  onToggleDarkMode,
  onOpenMobile,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const allItems = [
    { id: 'Dashboard', label: 'Home & Overview', sub: 'Unified command hub & 12-section roadmap' },
    ...STAGES.flatMap((s) =>
      s.items.map((item) => ({
        id: item.id,
        label: `${item.num} ${item.label}`,
        sub: item.subtitle,
      }))
    ),
  ]

  const currentIdx = Math.max(0, allItems.findIndex((i) => i.id === activePage))
  const currentObj = allItems[currentIdx] || allItems[0]
  const progressPct = activePage === 'Dashboard' ? 0 : Math.round((currentIdx / 12) * 100)

  return (
    <header className="sticky top-0 z-30 w-full h-16 border-b border-sky-200/70 dark:border-[#1b324e] bg-[#f2f9ff]/90 dark:bg-[#08121e]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between transition-colors">
      {/* Left: Mobile Trigger + Animated Section Switcher + Read-only Context Chip */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] text-zinc-700 dark:text-zinc-200 cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-2 text-left rounded-lg px-2 py-1 hover:bg-sky-50 dark:hover:bg-[#0e1c2f] transition-colors cursor-pointer"
          >
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                ACTIVE WORKSPACE
              </div>
              <div className="theme-text text-sm font-semibold flex items-center gap-1 truncate max-w-[190px] sm:max-w-xs">
                <span className="truncate">{currentObj.label}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </div>
            </div>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 mt-2 w-80 rounded-xl shadow-xl p-1.5 border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] z-50"
              >
                <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  Switch Section (1–12)
                </div>
                <div className="space-y-0.5 max-h-80 overflow-y-auto">
                  {allItems.map((item) => {
                    const active = item.id === activePage
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        whileHover={{ x: 3 }}
                        onClick={() => {
                          onSelectPage(item.id)
                          setDropdownOpen(false)
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                          active
                            ? 'bg-sky-50 dark:bg-[#132640] text-zinc-950 dark:text-white'
                            : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
                        <div className="text-xs font-semibold flex items-center justify-between">
                          <span>{item.label}</span>
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />}
                        </div>
                        <div className="text-[11px] text-zinc-400 truncate">{item.sub}</div>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          key={contextBadge}
          initial={{ opacity: 0.6, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/80 dark:bg-[#0e1c2f] border border-sky-200/80 dark:border-[#1b324e] text-zinc-600 dark:text-zinc-300 text-xs font-mono"
        >
          <span>{contextBadge}</span>
        </motion.div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={onToggleStudentMode}
          role="switch"
          aria-checked={studentMode}
          className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] hover:border-sky-400 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors cursor-pointer"
        >
          <GraduationCap className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
          <span className="hidden md:inline">Student Guide</span>
          <span
            className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
              studentMode ? 'bg-sky-500 dark:bg-sky-400' : 'bg-zinc-300 dark:bg-zinc-700'
            }`}
          >
            <span
              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                studentMode ? 'translate-x-3.5' : 'translate-x-0.5'
              }`}
            />
          </span>
        </button>

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onSelectPage('Executive Summary Report')}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] text-zinc-800 dark:text-zinc-100 hover:border-sky-500 dark:hover:border-sky-400 transition-colors cursor-pointer"
        >
          <FileBarChart2 className="theme-text w-3.5 h-3.5" />
          <span>Print Report</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ rotate: 14, scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={onToggleDarkMode}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="w-8 h-8 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] text-zinc-700 dark:text-zinc-300 hover:border-sky-500 dark:hover:border-sky-400 flex items-center justify-center transition-colors cursor-pointer"
        >
          {darkMode ? <Sun className="w-4 h-4 text-sky-300" /> : <Moon className="w-4 h-4 text-sky-600" />}
        </motion.button>
      </div>

      {/* Animated Section Progress Line Along Header Bottom */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-sky-400 via-sky-500 to-blue-500 pointer-events-none"
        initial={false}
        animate={{ width: `${progressPct}%` }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
      />
    </header>
  )
}
