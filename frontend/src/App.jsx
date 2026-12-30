import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { analyzeVectors, analyzeVectorsLocal, checkField, computeFieldLocal, fetchMeta } from './api/client'
import { AnimatedAmbientBackground, TextbookNoteModal } from './components/MotionPrimitives'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import AboutPage from './pages/AboutPage'
import CipherPage from './pages/CipherPage'
import FieldCheckerPage from './pages/FieldCheckerPage'
import HomePage from './pages/HomePage'
import {
  AlgebraIntroPage,
  AxiomProofsPage,
  CipherSecurityPage,
  EuclidInversesPage,
} from './pages/PresenterOneTheoryPages'
import {
  CosineMLPage,
  ScalarsVectorsTheoryPage,
  VivaApplicationsPage,
} from './pages/PresenterTwoTheoryPages'
import ReportPage from './pages/ReportPage'
import VectorsPage from './pages/VectorsPage'
import { resolvePalette } from './theme/palettes'

const SUBSCRIPTS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
const toSub = (n) => String(n).replace(/[0-9]/g, (d) => SUBSCRIPTS[d] || d)

export default function App() {
  const [meta, setMeta] = useState(null)
  const [activePage, setActivePage] = useState('Dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [studentMode, setStudentMode] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [modalNoteKey, setModalNoteKey] = useState(null)

  const [teamInfo, setTeamInfo] = useState({
    student1: 'Student 1 (Presenter A)',
    roll1: 'Roll No. 01',
    student2: 'Student 2 (Presenter B)',
    roll2: 'Roll No. 02',
    institution: 'Module 1 – Mathematics Field Lab',
  })

  const [fieldModulus, setFieldModulus] = useState(5)
  const [fieldResult, setFieldResult] = useState(() => computeFieldLocal(5))

  const [cipherState, setCipherState] = useState({
    alphabetMode: '29',
    a: 5,
    b: 8,
    text: 'HELLO FIELDLAB?',
    encryptRes: null,
    decryptRes: null,
  })

  const [vecState, setVecState] = useState({
    dim: '3D',
    scalar: 2,
    vecA: [3, 4, 2],
    vecB: [1, -2, 3],
    visible: ['Vector A', 'Vector B', 'A + B', 'k · A'],
    analysis: analyzeVectorsLocal([3, 4, 2], [1, -2, 3], 2),
  })

  const [activities, setActivities] = useState([])

  useEffect(() => {
    fetchMeta().then(setMeta).catch(() => {})
    checkField(5).then(setFieldResult).catch(() => {})
    analyzeVectors([3, 4, 2], [1, -2, 3], 2)
      .then((res) => setVecState((prev) => ({ ...prev, analysis: res })))
      .catch(() => {})
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const logActivity = useCallback((module, action, detail) => {
    const time = new Date().toLocaleTimeString([], { hour12: false })
    setActivities((prev) => {
      if (prev.length > 0 && prev[0].module === module && prev[0].action === action && prev[0].detail === detail) {
        return prev
      }
      return [{ time, module, action, detail }, ...prev].slice(0, 15)
    })
  }, [])

  const contextBadge = (() => {
    if (activePage === 'Algebra Intro') return 'Section 1 of 12 • Scalar Fields'
    if (activePage === 'Field Checker') return `Section 2 of 12 • ℤ${toSub(fieldModulus)}`
    if (activePage === 'Axiom Proofs') return 'Section 3 of 12 • 7 Axioms'
    if (activePage === 'Euclid Inverses') return 'Section 4 of 12 • Extended Euclid'
    if (activePage === 'Secret Message Cipher') return `Section 5 of 12 • a=${cipherState.a}, b=${cipherState.b}`
    if (activePage === 'Cipher Security') return 'Section 6 of 12 • Cryptanalysis'
    if (activePage === 'Scalars Vectors Theory') return 'Section 7 of 12 • Scalar vs Vector'
    if (activePage === 'Scalars & Vectors') return `Section 8 of 12 • ${vecState.dim === '3D' ? 'ℝ³' : 'ℝ²'}`
    if (activePage === 'Cosine & ML') return 'Section 9 of 12 • Cosine Similarity'
    if (activePage === 'Viva & Applications') return 'Section 10 of 12 • Viva Defense'
    if (activePage === 'About Project') return 'Section 11 of 12 • About Project'
    if (activePage === 'Executive Summary Report') return `Section 12 of 12 • Ops: ${activities.length}`
    return 'Module 1 • 12 Sections'
  })()

  const activeNote = modalNoteKey && meta?.textbook_notes ? meta.textbook_notes[modalNoteKey] : null
  const palette = resolvePalette(darkMode)

  return (
    <div
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
      className="min-h-screen flex flex-col transition-colors duration-200"
    >
      <AnimatedAmbientBackground />

      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-80'
        }`}
      >
        <TopBar
          activePage={activePage}
          onSelectPage={setActivePage}
          contextBadge={contextBadge}
          studentMode={studentMode}
          onToggleStudentMode={() => setStudentMode((s) => !s)}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onOpenMobile={() => setMobileOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 14, scale: 0.992 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.992 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {activePage === 'Dashboard' && (
                <HomePage
                  darkMode={darkMode}
                  palette={palette}
                  fieldModulus={fieldModulus}
                  activities={activities}
                  teamInfo={teamInfo}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Dashboard')}
                />
              )}
              {activePage === 'Algebra Intro' && (
                <AlgebraIntroPage
                  studentMode={studentMode}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Algebra Intro')}
                />
              )}
              {activePage === 'Field Checker' && (
                <FieldCheckerPage
                  modulus={fieldModulus}
                  onChangeModulus={setFieldModulus}
                  result={fieldResult}
                  onUpdateResult={setFieldResult}
                  studentMode={studentMode}
                  darkMode={darkMode}
                  palette={palette}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Field Checker')}
                  onLog={logActivity}
                />
              )}
              {activePage === 'Axiom Proofs' && (
                <AxiomProofsPage
                  studentMode={studentMode}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Axiom Proofs')}
                />
              )}
              {activePage === 'Euclid Inverses' && (
                <EuclidInversesPage
                  studentMode={studentMode}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Euclid Inverses')}
                />
              )}
              {activePage === 'Secret Message Cipher' && (
                <CipherPage
                  cipherState={cipherState}
                  onUpdateCipherState={(patch) => setCipherState((prev) => ({ ...prev, ...patch }))}
                  studentMode={studentMode}
                  palette={palette}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Secret Message Cipher')}
                  onLog={logActivity}
                />
              )}
              {activePage === 'Cipher Security' && (
                <CipherSecurityPage
                  studentMode={studentMode}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Cipher Security')}
                />
              )}
              {activePage === 'Scalars Vectors Theory' && (
                <ScalarsVectorsTheoryPage
                  studentMode={studentMode}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Scalars Vectors Theory')}
                />
              )}
              {activePage === 'Scalars & Vectors' && (
                <VectorsPage
                  vecState={vecState}
                  onUpdateVecState={(patch) => setVecState((prev) => ({ ...prev, ...patch }))}
                  studentMode={studentMode}
                  darkMode={darkMode}
                  palette={palette}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Scalars & Vectors')}
                  onLog={logActivity}
                />
              )}
              {activePage === 'Cosine & ML' && (
                <CosineMLPage
                  studentMode={studentMode}
                  darkMode={darkMode}
                  palette={palette}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Cosine & ML')}
                />
              )}
              {activePage === 'Viva & Applications' && (
                <VivaApplicationsPage
                  studentMode={studentMode}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Viva & Applications')}
                />
              )}
              {activePage === 'About Project' && (
                <AboutPage
                  meta={meta}
                  teamInfo={teamInfo}
                  studentMode={studentMode}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('About Project')}
                />
              )}
              {activePage === 'Executive Summary Report' && (
                <ReportPage
                  fieldResult={fieldResult}
                  cipherState={cipherState}
                  vecState={vecState}
                  activities={activities}
                  teamInfo={teamInfo}
                  onUpdateTeamInfo={(patch) => setTeamInfo((prev) => ({ ...prev, ...patch }))}
                  studentMode={studentMode}
                  onNavigate={setActivePage}
                  onOpenNote={() => setModalNoteKey('Executive Summary Report')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <TextbookNoteModal note={activeNote} onClose={() => setModalNoteKey(null)} />
    </div>
  )
}
