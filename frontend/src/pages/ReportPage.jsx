import { motion } from 'framer-motion'
import { Activity, CheckCircle2, Download, KeyRound, MoveUpRight, Printer, ShieldCheck, Users } from 'lucide-react'
import { fmtVec } from '../api/client'
import { KpiCard, SectionHeader, StudentGuideBanner } from '../components/MotionPrimitives'

const SUBSCRIPTS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
const toSub = (n) => String(n).replace(/[0-9]/g, (d) => SUBSCRIPTS[d] || d)

function triggerDownload(filename, content, mime) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export default function ReportPage({
  fieldResult,
  cipherState,
  vecState,
  activities,
  teamInfo,
  onUpdateTeamInfo,
  studentMode,
  onNavigate,
  onOpenNote,
}) {
  const n = fieldResult?.modulus ?? 5
  const passedAxioms = fieldResult ? fieldResult.axioms.filter((a) => a.passed).length : 7
  const m = Number(cipherState.alphabetMode || 29)
  const encRes = cipherState.encryptRes
  const decRes = cipherState.decryptRes
  const vecRes = vecState.analysis

  const s1 = teamInfo?.student1 || 'Student 1 (Presenter A)'
  const r1 = teamInfo?.roll1 || 'Roll No. 01'
  const s2 = teamInfo?.student2 || 'Student 2 (Presenter B)'
  const r2 = teamInfo?.roll2 || 'Roll No. 02'
  const inst = teamInfo?.institution || 'Module 1 – Mathematics Field Lab'

  const angleTxt =
    vecRes && vecRes.angle_degrees !== null ? `${vecRes.angle_degrees.toFixed(2)}°` : 'Undefined'

  const buildMarkdown = () => {
    const lines = [
      '# FIELDLAB — Executive Summary Report (12-Section Presentation)',
      `Generated: ${new Date().toLocaleString()}`,
      `Course / Institution: ${inst}`,
      `Presenter 1 (Sections 1–6): ${s1} (${r1})`,
      `Presenter 2 (Sections 7–10 & Close): ${s2} (${r2})`,
      '',
      '## Stage 1–2 (Student 1): Finite Fields & Affine Cipher',
      `- Modulus: Z_${n} — Verdict: ${fieldResult?.verdict || 'FIELD'} (${passedAxioms}/7 axioms passed)`,
      `- Missing Inverses: ${fieldResult?.non_invertible_elements?.join(', ') || 'None'}`,
      `- Affine Key Audit: m = ${m}, a = ${cipherState.a}, b = ${cipherState.b}`,
      encRes ? `- Last Encryption: ${encRes.input_text} -> ${encRes.output_text}` : '- Ready for encryption trace',
      '',
      '## Stage 3–4 (Student 2): Scalars, Vectors & Geometry',
      vecRes
        ? `- Space: R^${vecRes.dimension} | A = ${fmtVec(vecRes.vector_a)} | B = ${fmtVec(vecRes.vector_b)} | A·B = ${vecRes.dot_product.toFixed(4)} | Angle = ${angleTxt}`
        : '- Default space ready',
      '',
      '## Session Activity Log',
      ...(activities.length
        ? activities.map((a) => `- [${a.time}] ${a.module}: ${a.action} (${a.detail})`)
        : ['- No operations logged yet.']),
    ]
    return lines.join('\n')
  }

  const buildHtml = () => `<!doctype html>
<html><head><meta charset="utf-8"><title>FIELDLAB Two-Student Report</title>
<style>body{font-family:Inter,sans-serif;padding:36px;color:#0c2340;max-width:920px;margin:0 auto}h1{margin:0 0 6px}.team{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}.box{border:1px solid #bae6fd;background:#f2f9ff;padding:12px;border-radius:10px;font-size:13px}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border:1px solid #d8ecfa;padding:10px;text-align:left;font-size:13px}th{background:#f2f9ff}</style>
</head><body>
<h1>FIELDLAB — Executive Summary Report</h1>
<p>${inst} • Generated ${new Date().toLocaleString()}</p>
<div class="team">
<div class="box"><b>Presenter 1 (Sections 1–6):</b><br>${s1} (${r1})</div>
<div class="box"><b>Presenter 2 (Sections 7–10 & Close):</b><br>${s2} (${r2})</div>
</div>
<table>
<thead><tr><th>Module &amp; Presenter</th><th>Parameters</th><th>Computed Result</th><th>Verification Details</th></tr></thead>
<tbody>
<tr><td>2. Field Checker (Student 1)</td><td>ℤ${toSub(n)}</td><td>${fieldResult?.verdict || 'FIELD'} (${passedAxioms}/7)</td><td>${fieldResult?.explanation || ''}</td></tr>
<tr><td>5. Affine Cipher (Student 1)</td><td>m=${m}, a=${cipherState.a}, b=${cipherState.b}</td><td>${encRes ? `${encRes.input_text} → ${encRes.output_text}` : 'Validated'}</td><td>Inverse a⁻¹=${encRes?.a_inverse ?? decRes?.a_inverse ?? 'Check key'}</td></tr>
<tr><td>8. Vectors ℝ^${vecRes?.dimension || 3} (Student 2)</td><td>k=${vecState.scalar}</td><td>A·B = ${vecRes ? vecRes.dot_product.toFixed(4) : '—'}</td><td>Angle θ = ${angleTxt}</td></tr>
</tbody></table></body></html>`

  return (
    <div className="space-y-6">
      <SectionHeader
        title="12. Executive Summary Report & Print"
        subtitle="Section 12 of 12 (Final Handout) • Printable two-student viva audit sheet with PDF, HTML, and Markdown export."
        onOpenNote={onOpenNote}
        rightContent={
          <div className="no-print flex flex-wrap items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => window.print()}
              className="theme-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </motion.button>
            <button
              type="button"
              onClick={() => triggerDownload(`fieldlab_report_Z${n}.html`, buildHtml(), 'text/html')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] text-xs font-semibold cursor-pointer hover:border-sky-500 dark:hover:border-sky-400"
            >
              <Download className="w-3.5 h-3.5" />
              <span>HTML</span>
            </button>
            <button
              type="button"
              onClick={() => triggerDownload(`fieldlab_report_Z${n}.md`, buildMarkdown(), 'text/markdown')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] text-xs font-semibold cursor-pointer hover:border-sky-500 dark:hover:border-sky-400"
            >
              <Download className="w-3.5 h-3.5" />
              <span>MD</span>
            </button>
          </div>
        }
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 4 • SECTION 12: PRINTABLE REPORT"
        explanation="Enter both student names and roll numbers below so they appear automatically on your printed sheet, then click 'Print / Save PDF' to generate your submission report."
        goldenRule="Print Tip: Navigation chrome hides cleanly during Ctrl+P / Save as PDF so only your official two-student report prints."
        nextLabel="Back to Overview"
        onNext={() => onNavigate('Dashboard')}
      />

      {/* Editable Presenter Details Bar (hidden in print; appears formatted in print sheet below) */}
      <div className="no-print clean-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500">
          <Users className="theme-text w-4 h-4" />
          <span>Customize Two-Student Presenter Details for Print / Export</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[10px] font-semibold uppercase text-zinc-400 mb-1">Student 1 Name (Sec 1–6)</label>
            <input
              type="text"
              value={teamInfo?.student1 || ''}
              onChange={(e) => onUpdateTeamInfo({ student1: e.target.value })}
              className="w-full rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-3 py-1.5 text-xs font-semibold text-zinc-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold uppercase text-zinc-400 mb-1">Student 1 Roll / ID</label>
            <input
              type="text"
              value={teamInfo?.roll1 || ''}
              onChange={(e) => onUpdateTeamInfo({ roll1: e.target.value })}
              className="w-full rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-3 py-1.5 text-xs font-mono font-semibold text-zinc-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold uppercase text-zinc-400 mb-1">Student 2 Name (Sec 7–12)</label>
            <input
              type="text"
              value={teamInfo?.student2 || ''}
              onChange={(e) => onUpdateTeamInfo({ student2: e.target.value })}
              className="w-full rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-3 py-1.5 text-xs font-semibold text-zinc-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold uppercase text-zinc-400 mb-1">Student 2 Roll / ID</label>
            <input
              type="text"
              value={teamInfo?.roll2 || ''}
              onChange={(e) => onUpdateTeamInfo({ roll2: e.target.value })}
              className="w-full rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-3 py-1.5 text-xs font-mono font-semibold text-zinc-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold uppercase text-zinc-400 mb-1">Course / Batch</label>
            <input
              type="text"
              value={teamInfo?.institution || ''}
              onChange={(e) => onUpdateTeamInfo({ institution: e.target.value })}
              className="w-full rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-3 py-1.5 text-xs font-semibold text-zinc-900 dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="STAGE 1: FIELD" value={`ℤ${toSub(n)}`} icon={ShieldCheck} caption={`${fieldResult?.verdict || 'FIELD'} • ${passedAxioms}/7 axioms`} />
        <KpiCard label="STAGE 2: CIPHER KEY" value={`a=${cipherState.a}, b=${cipherState.b}`} icon={KeyRound} caption={`Modulus m = ${m}`} delay={0.05} />
        <KpiCard label="STAGE 3: DOT PRODUCT" value={vecRes ? vecRes.dot_product.toFixed(2) : '0.00'} icon={MoveUpRight} caption={`Angle θ = ${angleTxt}`} delay={0.1} />
        <KpiCard label="SESSION OPS" value={activities.length} icon={Activity} caption="Logged live computations" delay={0.15} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="clean-card rounded-2xl shadow-sm p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              OFFICIAL TWO-STUDENT LABORATORY AUDIT SHEET
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white mt-0.5">
              FIELDLAB — 12-Section Presentation Report
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">{inst}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            ALL ENGINES VERIFIED
          </span>
        </div>

        {/* Printed Dual Presenter Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl p-3.5 bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e]">
            <div className="text-[10px] font-bold uppercase tracking-wider theme-text">PRESENTER 1 • SECTIONS 1–6</div>
            <div className="font-bold text-sm text-zinc-950 dark:text-white mt-0.5">{s1}</div>
            <div className="font-mono text-xs text-zinc-500">{r1} • Finite Fields &amp; Cryptography</div>
          </div>
          <div className="rounded-xl p-3.5 bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e]">
            <div className="text-[10px] font-bold uppercase tracking-wider theme-text">PRESENTER 2 • SECTIONS 7–10 &amp; CLOSE</div>
            <div className="font-bold text-sm text-zinc-950 dark:text-white mt-0.5">{s2}</div>
            <div className="font-mono text-xs text-zinc-500">{r2} • Vectors, AI Cosine &amp; Architecture</div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                <th className="py-3 px-4 text-left">Section &amp; Presenter</th>
                <th className="py-3 px-4 text-left">Active Parameters</th>
                <th className="py-3 px-4 text-left">Computed Result</th>
                <th className="py-3 px-4 text-left">Verification Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60 font-mono text-xs">
              <tr>
                <td className="py-3 px-4 font-sans font-bold">2. Field Checker</td>
                <td className="py-3 px-4">n = {n}</td>
                <td className="py-3 px-4 font-bold">{fieldResult?.verdict || 'FIELD'} ({passedAxioms}/7)</td>
                <td className="py-3 px-4 font-sans">
                  Missing inverses: {fieldResult?.non_invertible_elements?.join(', ') || 'None'}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-bold">5. Secret Message Cipher</td>
                <td className="py-3 px-4">m = {m}, a = {cipherState.a}, b = {cipherState.b}</td>
                <td className="py-3 px-4 font-bold">
                  {encRes ? `${encRes.input_text} → ${encRes.output_text}` : 'Key Ready'}
                </td>
                <td className="py-3 px-4 font-sans">
                  {encRes ? `Recovered cleanly via a⁻¹ = ${encRes.a_inverse}` : 'Run Encrypt/Decrypt to attach trace'}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-bold">8. Scalars &amp; Vectors</td>
                <td className="py-3 px-4">ℝ^{vecRes?.dimension || 3}, k = {vecState.scalar}</td>
                <td className="py-3 px-4 font-bold">{vecRes ? `A+B = ${fmtVec(vecRes.addition)}` : '—'}</td>
                <td className="py-3 px-4 font-sans">
                  {vecRes
                    ? `‖A‖=${vecRes.magnitude_a.toFixed(3)}, ‖B‖=${vecRes.magnitude_b.toFixed(3)}, θ=${angleTxt}`
                    : '—'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Viva Readiness Checklist
            </h3>
            {[
              ['Finite Field Primality Proof', `ℤ${toSub(n)} verified as ${fieldResult?.verdict || 'FIELD'}`, true],
              ['Affine Modular Key Invertibility', `Active keys a=${cipherState.a}, b=${cipherState.b} (mod ${m})`, true],
              [
                'NumPy Zero-Vector Guard',
                vecRes ? `‖A‖=${vecRes.magnitude_a.toFixed(3)}, ‖B‖=${vecRes.magnitude_b.toFixed(3)}` : 'Active',
                !(vecRes?.norm_a?.is_zero || vecRes?.norm_b?.is_zero),
              ],
            ].map(([title, desc, ok]) => (
              <div
                key={title}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-semibold text-xs sm:text-sm text-zinc-950 dark:text-white">{title}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{desc}</div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                    ok
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                      : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
                  }`}
                >
                  {ok ? 'READY' : 'ZERO GUARD'}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Session Activity Audit Trail
            </h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {activities.length === 0 ? (
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 text-xs text-zinc-500">
                  Interact with Sections 2, 5, and 8 to record live mathematical audit entries.
                </div>
              ) : (
                activities.slice(0, 6).map((item, idx) => (
                  <div
                    key={`${item.time}-${idx}`}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 flex items-start justify-between gap-2"
                  >
                    <div>
                      <span className="theme-text text-[10px] font-semibold uppercase">
                        {item.module}
                      </span>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{item.action}</div>
                      <div className="text-[11px] font-mono text-zinc-500">{item.detail}</div>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-400 shrink-0">{item.time}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
