import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Layers, Pause, Play, RotateCcw } from 'lucide-react'
import { analyzeVectors, fmtVec } from '../api/client'
import { SectionHeader, StudentGuideBanner } from '../components/MotionPrimitives'

function getVectorPalette(palette, darkMode) {
  return {
    'Vector A': palette.primary,
    'Vector B': palette.tertiary,
    'A + B': '#059669',
    'A - B': darkMode ? '#94A3B8' : '#475569',
    'k · A': palette.secondary,
    'Unit Â': '#DC2626',
  }
}

function VectorCanvas({ is3d, vectors, vecA, vecB, angleDeg, showSumParallelogram, darkMode, palette }) {
  const canvasRef = useRef(null)
  const animVecsRef = useRef({})
  const targetVecsRef = useRef([])
  const cameraRef = useRef({ dragging: false, lastX: 0, lastY: 0, rotX: 0.45, rotY: 0.68 })
  const paletteRef = useRef(palette)
  paletteRef.current = palette
  targetVecsRef.current = vectors

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = parent.clientWidth
      const h = 420
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const project3D = (pt, w, h, maxRange) => {
      const [x0, y0, z0] = [pt[0] || 0, pt[1] || 0, pt[2] || 0]
      const { rotX, rotY } = cameraRef.current
      const cy1 = Math.cos(rotY)
      const sy1 = Math.sin(rotY)
      const x1 = x0 * cy1 - z0 * sy1
      const z1 = x0 * sy1 + z0 * cy1
      const cx1 = Math.cos(rotX)
      const sx1 = Math.sin(rotX)
      const y2 = y0 * cx1 - z1 * sx1
      const z2 = y0 * sx1 + z1 * cx1

      const scale = (Math.min(w, h) * 0.34) / maxRange
      const fov = maxRange * 3.8
      const p = fov / Math.max(1, fov - z2 * 0.65)
      return {
        x: w / 2 + x1 * scale * p,
        y: h / 2 - y2 * scale * p,
      }
    }

    const project2D = (pt, w, h, maxRange) => {
      const scale = (Math.min(w, h) * 0.37) / maxRange
      return {
        x: w / 2 + (pt[0] || 0) * scale,
        y: h / 2 - (pt[1] || 0) * scale,
      }
    }

    const drawArrow = (x1, y1, x2, y2, color, width = 3, label = '') => {
      const dx = x2 - x1
      const dy = y2 - y1
      const len = Math.hypot(dx, dy)
      ctx.strokeStyle = color
      ctx.fillStyle = color
      ctx.lineWidth = width
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()

      if (len > 8) {
        const ang = Math.atan2(dy, dx)
        const head = 10
        ctx.beginPath()
        ctx.moveTo(x2, y2)
        ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 7), y2 - head * Math.sin(ang - Math.PI / 7))
        ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 7), y2 - head * Math.sin(ang + Math.PI / 7))
        ctx.closePath()
        ctx.fill()
      }

      if (label) {
        ctx.font = '700 11px "JetBrains Mono", monospace'
        ctx.fillStyle = color
        ctx.fillText(label, x2 + 6, y2 - 6)
      }
    }

    const tick = () => {
      const w = canvas.clientWidth || 560
      const h = canvas.clientHeight || 420
      ctx.clearRect(0, 0, w, h)

      const currentTargets = targetVecsRef.current
      let maxAbs = 4
      for (const item of currentTargets) {
        const curr = animVecsRef.current[item.name] || [0, 0, 0]
        const tgt = [item.vec[0] || 0, item.vec[1] || 0, item.vec[2] || 0]
        const next = [
          curr[0] + (tgt[0] - curr[0]) * 0.18,
          curr[1] + (tgt[1] - curr[1]) * 0.18,
          curr[2] + (tgt[2] - curr[2]) * 0.18,
        ]
        animVecsRef.current[item.name] = next
        maxAbs = Math.max(maxAbs, Math.abs(next[0]), Math.abs(next[1]), Math.abs(next[2]))
      }
      const maxRange = maxAbs * 1.25
      const proj = (pt) => (is3d ? project3D(pt, w, h, maxRange) : project2D(pt, w, h, maxRange))
      const origin = proj([0, 0, 0])

      const gridColor = darkMode ? 'rgba(161, 161, 170, 0.12)' : 'rgba(113, 113, 122, 0.14)'
      const axisColor = darkMode ? 'rgba(161, 161, 170, 0.45)' : 'rgba(82, 82, 91, 0.42)'

      const step = Math.max(1, Math.ceil(maxRange / (is3d ? 4 : 5)))
      ctx.strokeStyle = gridColor
      ctx.lineWidth = 1
      for (let g = -Math.floor(maxRange); g <= Math.floor(maxRange); g += step) {
        const p1 = proj([g, -maxRange, 0])
        const p2 = proj([g, maxRange, 0])
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.stroke()

        const p3 = proj([-maxRange, g, 0])
        const p4 = proj([maxRange, g, 0])
        ctx.beginPath()
        ctx.moveTo(p3.x, p3.y)
        ctx.lineTo(p4.x, p4.y)
        ctx.stroke()
      }

      const axes = [
        { pt: [maxRange, 0, 0], neg: [-maxRange, 0, 0], label: 'X' },
        { pt: [0, maxRange, 0], neg: [0, -maxRange, 0], label: 'Y' },
        ...(is3d ? [{ pt: [0, 0, maxRange], neg: [0, 0, -maxRange], label: 'Z' }] : []),
      ]
      ctx.strokeStyle = axisColor
      ctx.lineWidth = 1.4
      ctx.font = '600 11px "Inter", sans-serif'
      ctx.fillStyle = darkMode ? '#A1A1AA' : '#52525B'
      for (const ax of axes) {
        const pNeg = proj(ax.neg)
        const pPos = proj(ax.pt)
        ctx.beginPath()
        ctx.moveTo(pNeg.x, pNeg.y)
        ctx.lineTo(pPos.x, pPos.y)
        ctx.stroke()
        ctx.fillText(ax.label, pPos.x + 5, pPos.y + 4)
      }

      if (showSumParallelogram) {
        const curA = animVecsRef.current['Vector A'] || vecA
        const curB = animVecsRef.current['Vector B'] || vecB
        const pA = proj(curA)
        const pB = proj(curB)
        const pSum = proj([
          (curA[0] || 0) + (curB[0] || 0),
          (curA[1] || 0) + (curB[1] || 0),
          (curA[2] || 0) + (curB[2] || 0),
        ])
        ctx.save()
        ctx.setLineDash([5, 5])
        ctx.lineDashOffset = -(performance.now() * 0.018)
        ctx.strokeStyle = 'rgba(5, 150, 105, 0.55)'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(pA.x, pA.y)
        ctx.lineTo(pSum.x, pSum.y)
        ctx.lineTo(pB.x, pB.y)
        ctx.stroke()
        ctx.restore()
      }

      if (!is3d && angleDeg !== null) {
        const curA = animVecsRef.current['Vector A'] || vecA
        const curB = animVecsRef.current['Vector B'] || vecB
        const magA = Math.hypot(curA[0] || 0, curA[1] || 0)
        const magB = Math.hypot(curB[0] || 0, curB[1] || 0)
        if (magA > 0.1 && magB > 0.1) {
          const a1 = Math.atan2(-(curA[1] || 0), curA[0] || 0)
          const a2 = Math.atan2(-(curB[1] || 0), curB[0] || 0)
          let diff = a2 - a1
          while (diff > Math.PI) diff -= 2 * Math.PI
          while (diff < -Math.PI) diff += 2 * Math.PI
          ctx.beginPath()
          ctx.arc(origin.x, origin.y, 34, a1, a1 + diff, diff < 0)
          ctx.strokeStyle = paletteRef.current.primary
          ctx.lineWidth = 2
          ctx.stroke()
        }
      }

      for (const item of currentTargets) {
        const cur = animVecsRef.current[item.name] || item.vec
        const tip = proj(cur)
        drawArrow(origin.x, origin.y, tip.x, tip.y, item.color, item.name.startsWith('Unit') ? 2.5 : 3.4, item.name)
        const pulseR = 5 + 2.2 * Math.sin(performance.now() * 0.005)
        ctx.save()
        ctx.beginPath()
        ctx.arc(tip.x, tip.y, pulseR, 0, Math.PI * 2)
        ctx.strokeStyle = item.color
        ctx.globalAlpha = 0.28
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.restore()
      }

      ctx.beginPath()
      ctx.arc(origin.x, origin.y, 4.5, 0, Math.PI * 2)
      ctx.fillStyle = darkMode ? '#FAFAFA' : '#09090B'
      ctx.fill()

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [is3d, darkMode, angleDeg, showSumParallelogram, vecA, vecB])

  return (
    <div className="relative w-full h-[420px] rounded-xl bg-[#f2f9ff] dark:bg-[#08121e]/80 border border-sky-200 dark:border-[#1b324e] overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          if (!is3d) return
          cameraRef.current.dragging = true
          cameraRef.current.lastX = e.clientX
          cameraRef.current.lastY = e.clientY
        }}
        onPointerMove={(e) => {
          if (!is3d || !cameraRef.current.dragging) return
          cameraRef.current.rotY += (e.clientX - cameraRef.current.lastX) * 0.01
          cameraRef.current.rotX = Math.max(
            -1.4,
            Math.min(1.4, cameraRef.current.rotX + (e.clientY - cameraRef.current.lastY) * 0.01)
          )
          cameraRef.current.lastX = e.clientX
          cameraRef.current.lastY = e.clientY
        }}
        onPointerUp={() => {
          cameraRef.current.dragging = false
        }}
        onPointerLeave={() => {
          cameraRef.current.dragging = false
        }}
        className={`w-full h-full ${is3d ? 'cursor-grab active:cursor-grabbing' : ''}`}
      />
      {is3d && (
        <div className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-700 text-zinc-500">
          Drag to orbit ℝ³ space
        </div>
      )}
    </div>
  )
}

export default function VectorsPage({
  vecState,
  onUpdateVecState,
  studentMode,
  darkMode,
  palette,
  onNavigate,
  onOpenNote,
  onLog,
}) {
  const { dim, scalar, vecA, vecB, visible, analysis } = vecState
  const is3d = dim === '3D'
  const [sweeping, setSweeping] = useState(false)
  const colorMap = getVectorPalette(palette, darkMode)

  useEffect(() => {
    if (!sweeping) return
    let t = 0
    const timer = setInterval(() => {
      t += 0.14
      const nextK = Number((2.2 * Math.sin(t)).toFixed(2))
      onUpdateVecState({ scalar: nextK })
    }, 110)
    return () => clearInterval(timer)
  }, [sweeping])

  useEffect(() => {
    let ignore = false
    const aInput = is3d ? vecA : vecA.slice(0, 2)
    const bInput = is3d ? vecB : vecB.slice(0, 2)
    analyzeVectors(aInput, bInput, scalar)
      .then((res) => {
        if (!ignore) {
          onUpdateVecState({ analysis: res })
          if (!sweeping) {
            onLog(
              'Scalars & Vectors',
              `Computed ${res.dimension}D vector algebra (k=${Number(scalar).toFixed(2)})`,
              `A=${fmtVec(res.vector_a)}, B=${fmtVec(res.vector_b)}, A·B=${res.dot_product.toFixed(2)}`
            )
          }
        }
      })
      .catch(() => {})
    return () => {
      ignore = true
    }
  }, [dim, scalar, vecA[0], vecA[1], vecA[2], vecB[0], vecB[1], vecB[2], sweeping])

  const toggleOverlay = (name) => {
    const exists = visible.includes(name)
    onUpdateVecState({
      visible: exists ? visible.filter((v) => v !== name) : [...visible, name],
    })
  }

  const updateComponent = (which, idx, val) => {
    const num = Number(val)
    if (!Number.isFinite(num)) return
    const next = [...(which === 'A' ? vecA : vecB)]
    next[idx] = num
    onUpdateVecState(which === 'A' ? { vecA: next } : { vecB: next })
  }

  const plottedVectors = []
  if (analysis) {
    const map = {
      'Vector A': analysis.vector_a,
      'Vector B': analysis.vector_b,
      'A + B': analysis.addition,
      'A - B': analysis.subtraction,
      'k · A': analysis.scaled_a,
      'Unit Â': analysis.norm_a?.unit_vector,
    }
    for (const name of visible) {
      if (map[name]) {
        plottedVectors.push({ name, vec: map[name], color: colorMap[name] })
      }
    }
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="8. Scalars & Vectors 3D Explorer"
        subtitle="Compute vector algebra in ℝ² and ℝ³ using NumPy with smooth 60fps animated vector plots."
        onOpenNote={onOpenNote}
        rightContent={
          <div className="inline-flex p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            {['3D', '2D'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onUpdateVecState({ dim: d })}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  dim === d
                    ? 'theme-btn-primary'
                    : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                }`}
              >
                {d === '3D' ? '3D (ℝ³)' : '2D (ℝ²)'}
              </button>
            ))}
          </div>
        }
      />

      <StudentGuideBanner
        visible={studentMode}
        stageLabel="STAGE 3 • SECTION 8: NUMPY 2D/3D VECTOR SIMULATOR"
        explanation="Scalars scale a vector's magnitude (and flip its direction when negative), while vector addition combines displacements tip-to-tail. The dot product A · B reveals alignment and angle."
        goldenRule="Exam Golden Rule: Unit normalization û = v / ‖v‖ requires ‖v‖ > 0; the zero vector (0, 0, 0) cannot be normalized!"
        nextLabel="Section 9: Cosine & AI"
        onNext={() => onNavigate('Cosine & ML')}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 clean-card rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Space &amp; Scalar Controls
            </span>
            <button
              type="button"
              onClick={() => setSweeping((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                sweeping ? 'theme-btn-primary' : 'border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200'
              }`}
            >
              {sweeping ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{sweeping ? 'Stop Sweep' : 'Animate Scalar k'}</span>
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-200 mb-1.5">
              <span>Scalar Multiplier (k)</span>
              <span className="theme-text font-mono font-bold">{Number(scalar).toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={-3}
              max={3}
              step={0.1}
              value={scalar}
              onChange={(e) => {
                setSweeping(false)
                onUpdateVecState({ scalar: Number(e.target.value) })
              }}
              className="theme-range w-full cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="theme-text text-[11px] font-semibold uppercase tracking-wider">
                Vector A
              </span>
              <button
                type="button"
                onClick={() => onUpdateVecState({ vecA: [0, 0, 0] })}
                className="text-[11px] font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
              >
                Test Zero Vector (0,0,0)
              </button>
            </div>
            <div className={`grid ${is3d ? 'grid-cols-3' : 'grid-cols-2'} gap-2.5`}>
              {(is3d ? ['Ax', 'Ay', 'Az'] : ['Ax', 'Ay']).map((lbl, idx) => (
                <div key={lbl}>
                  <label className="text-[10px] font-semibold text-zinc-400">{lbl}</label>
                  <input
                    type="number"
                    step={0.5}
                    value={vecA[idx]}
                    onChange={(e) => updateComponent('A', idx, e.target.value)}
                    className="w-full mt-0.5 rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-2.5 py-1.5 font-mono text-xs font-bold text-slate-900 dark:text-white"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                Vector B
              </span>
              <button
                type="button"
                onClick={() => onUpdateVecState({ vecA: [3, 4, 2], vecB: [1, -2, 3], scalar: 2 })}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>
            <div className={`grid ${is3d ? 'grid-cols-3' : 'grid-cols-2'} gap-2.5`}>
              {(is3d ? ['Bx', 'By', 'Bz'] : ['Bx', 'By']).map((lbl, idx) => (
                <div key={lbl}>
                  <label className="text-[10px] font-semibold text-zinc-400">{lbl}</label>
                  <input
                    type="number"
                    step={0.5}
                    value={vecB[idx]}
                    onChange={(e) => updateComponent('B', idx, e.target.value)}
                    className="w-full mt-0.5 rounded-lg border border-sky-200 dark:border-slate-700 bg-[#f2f9ff] dark:bg-[#08121e] px-2.5 py-1.5 font-mono text-xs font-bold text-slate-900 dark:text-white"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
              Visible Vector Arrows
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(colorMap).map(([name, color]) => {
                const active = visible.includes(name)
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => toggleOverlay(name)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-600 text-zinc-950 dark:text-white shadow-2xs'
                        : 'bg-zinc-100/70 dark:bg-zinc-900 border-transparent text-zinc-400'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color, opacity: active ? 1 : 0.35 }} />
                    <span>{name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 clean-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              INTERACTIVE {is3d ? '3D (ℝ³)' : '2D (ℝ²)'} VECTOR SPACE
            </span>
            <span className="font-mono text-[11px] text-zinc-400">NumPy + 60fps Canvas</span>
          </div>
          <VectorCanvas
            is3d={is3d}
            vectors={plottedVectors}
            vecA={vecA}
            vecB={vecB}
            angleDeg={analysis?.angle_degrees ?? null}
            showSumParallelogram={visible.includes('A + B') && visible.includes('Vector A') && visible.includes('Vector B')}
            darkMode={darkMode}
            palette={palette}
          />
        </div>
      </div>

      {analysis && (
        <div className="space-y-3">
          <h2 className="text-base font-bold tracking-tight text-zinc-950 dark:text-white">
            NumPy Calculation Results
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="clean-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">VECTOR ADDITION (A + B)</span>
                <span className="w-6 h-6 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 flex items-center justify-center font-bold text-xs">+</span>
              </div>
              <div className="font-mono text-xl font-bold mt-2 text-zinc-950 dark:text-white">{fmtVec(analysis.addition)}</div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Component-wise tip-to-tail displacement.</p>
            </div>

            <div className="clean-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">VECTOR SUBTRACTION (A - B)</span>
                <span className="w-6 h-6 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 flex items-center justify-center font-bold text-xs">−</span>
              </div>
              <div className="font-mono text-xl font-bold mt-2 text-zinc-950 dark:text-white">{fmtVec(analysis.subtraction)}</div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Directed difference from tip of B to A.</p>
            </div>

            <div className="clean-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">SCALAR MULTIPLY ({Number(scalar).toFixed(2)} · A)</span>
                <span className="w-6 h-6 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 flex items-center justify-center font-bold font-mono text-xs">k</span>
              </div>
              <div className="font-mono text-xl font-bold mt-2 text-zinc-950 dark:text-white">{fmtVec(analysis.scaled_a)}</div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Scales length by |k|; negative flips direction.</p>
            </div>

            <div className="clean-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">DOT PRODUCT (A · B)</span>
                <Compass className="w-4 h-4 text-zinc-400" />
              </div>
              <div className="theme-text font-mono text-2xl font-bold mt-2">
                {analysis.dot_product.toFixed(4)}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Angle θ = <b>{analysis.angle_degrees !== null ? `${analysis.angle_degrees.toFixed(2)}°` : 'Undefined'}</b>
              </p>
            </div>

            <div className="clean-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">VECTOR MAGNITUDES</span>
                <Layers className="w-4 h-4 text-zinc-400" />
              </div>
              <div className="font-mono text-sm font-bold mt-2 space-y-0.5 text-zinc-950 dark:text-white">
                <div>‖A‖ = {analysis.magnitude_a.toFixed(4)}</div>
                <div>‖B‖ = {analysis.magnitude_b.toFixed(4)}</div>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Euclidean L2 norm √(Σ vᵢ²).</p>
            </div>

            <div className="clean-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">UNIT NORMALIZATION</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                    analysis.norm_a.is_zero || analysis.norm_b.is_zero
                      ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                  }`}
                >
                  {analysis.norm_a.is_zero || analysis.norm_b.is_zero ? 'ZERO GUARD' : 'UNIT = 1'}
                </span>
              </div>
              <div className="font-mono text-xs font-bold mt-2 space-y-0.5 text-zinc-950 dark:text-white">
                <div>û_A = {analysis.norm_a.is_zero ? 'Undefined (‖A‖ = 0)' : fmtVec(analysis.norm_a.unit_vector)}</div>
                <div>û_B = {analysis.norm_b.is_zero ? 'Undefined (‖B‖ = 0)' : fmtVec(analysis.norm_b.unit_vector)}</div>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Divides non-zero vector by ‖v‖.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
