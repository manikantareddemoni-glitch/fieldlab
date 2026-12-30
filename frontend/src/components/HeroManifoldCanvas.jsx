import { useEffect, useRef } from 'react'

/**
 * Interactive 60fps 3D HTML5 Canvas mathematical manifold:
 * fills ~75% of the frame with crisp basis axes (e1, e2, e3), wireframe octahedron,
 * and Crisp Sky Light Blue torus knot curve with pointer-drag 3D orbit.
 */
export default function HeroManifoldCanvas({ darkMode, palette }) {
  const canvasRef = useRef(null)
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, rotX: 0.44, rotY: 0.68 })
  const paletteRef = useRef(palette)
  paletteRef.current = palette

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
      const h = 230
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const octPts = [
      [2.5, 0, 0],
      [0, 2.5, 0],
      [-2.5, 0, 0],
      [0, -2.5, 0],
      [0, 0, 2.1],
      [0, 0, -2.1],
    ]
    const octEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 0], [4, 1], [4, 2], [4, 3],
      [5, 0], [5, 1], [5, 2], [5, 3],
    ]

    const knotPts = []
    const steps = 220
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2
      const rMaj = 1.68
      const rMin = 0.56
      knotPts.push([
        (rMaj + rMin * Math.cos(5 * t)) * Math.cos(3 * t),
        (rMaj + rMin * Math.cos(5 * t)) * Math.sin(3 * t),
        rMin * Math.sin(5 * t),
      ])
    }

    const project = (p, rotX, rotY, cx, cy, scale) => {
      const [x0, y0, z0] = p
      const cy1 = Math.cos(rotY)
      const sy1 = Math.sin(rotY)
      const x1 = x0 * cy1 - z0 * sy1
      const z1 = x0 * sy1 + z0 * cy1
      const cx1 = Math.cos(rotX)
      const sx1 = Math.sin(rotX)
      const y2 = y0 * cx1 - z1 * sx1
      const z2 = y0 * sx1 + z1 * cx1

      const fov = 8.5
      const factor = fov / (fov - z2 * 0.55)
      return {
        x: cx + x1 * scale * factor,
        y: cy + y2 * scale * factor,
        z: z2,
      }
    }

    let tAnim = 0
    const render = () => {
      tAnim += 0.011
      if (!dragRef.current.active) {
        dragRef.current.rotY += 0.0045
      }
      const pal = paletteRef.current
      const { rotX, rotY } = dragRef.current
      const w = canvas.clientWidth || 440
      const h = canvas.clientHeight || 230
      const cx = w / 2
      const cy = h / 2
      const scale = Math.min(w, h) * 0.21

      ctx.clearRect(0, 0, w, h)

      // Subtle base plane grid
      ctx.strokeStyle = darkMode ? 'rgba(161, 161, 170, 0.14)' : 'rgba(113, 113, 122, 0.14)'
      ctx.lineWidth = 1
      const gridRange = [-2.2, -1.1, 0, 1.1, 2.2]
      for (let i = 0; i < gridRange.length; i++) {
        ctx.beginPath()
        for (let j = 0; j < gridRange.length; j++) {
          const gx = gridRange[i]
          const gy = gridRange[j]
          const gz = 0.22 * Math.sin(gx * 1.3 + tAnim) * Math.cos(gy * 1.3 + tAnim) - 1.55
          const pt = project([gx, gy, gz], rotX, rotY, cx, cy, scale)
          if (j === 0) ctx.moveTo(pt.x, pt.y)
          else ctx.lineTo(pt.x, pt.y)
        }
        ctx.stroke()
      }

      // Crisp basis axes e1, e2, e3
      const origin = project([0, 0, 0], rotX, rotY, cx, cy, scale)
      const basis = [
        { pt: [2.85, 0, 0], label: 'e₁' },
        { pt: [0, 2.85, 0], label: 'e₂' },
        { pt: [0, 0, 2.45], label: 'e₃' },
      ]
      ctx.font = '600 11px "JetBrains Mono", monospace'
      ctx.strokeStyle = darkMode ? 'rgba(161, 161, 170, 0.36)' : 'rgba(82, 82, 91, 0.32)'
      ctx.fillStyle = darkMode ? '#A1A1AA' : '#52525B'
      ctx.lineWidth = 1.2
      for (const b of basis) {
        const end = project(b.pt, rotX, rotY, cx, cy, scale)
        ctx.beginPath()
        ctx.moveTo(origin.x, origin.y)
        ctx.lineTo(end.x, end.y)
        ctx.stroke()
        ctx.fillText(b.label, end.x + 4, end.y + 4)
      }

      // Octahedron wireframe (clear contrast)
      const projOct = octPts.map((p) => project(p, rotX, rotY, cx, cy, scale))
      ctx.strokeStyle = darkMode ? 'rgba(212, 212, 216, 0.28)' : 'rgba(82, 82, 91, 0.26)'
      ctx.lineWidth = 1.35
      for (const [i, j] of octEdges) {
        ctx.beginPath()
        ctx.moveTo(projOct[i].x, projOct[i].y)
        ctx.lineTo(projOct[j].x, projOct[j].y)
        ctx.stroke()
      }

      // Crisp Sky Light Blue algebraic manifold curve
      for (let i = 0; i < knotPts.length - 1; i++) {
        const p1 = project(knotPts[i], rotX, rotY, cx, cy, scale)
        const p2 = project(knotPts[i + 1], rotX, rotY, cx, cy, scale)
        const mix = (Math.sin((i / knotPts.length) * Math.PI * 2) + 1) * 0.5
        const hue = pal.hueStart + mix * pal.hueSpan
        ctx.strokeStyle = `hsla(${hue.toFixed(1)}, 86%, ${darkMode ? 62 : 48}%, 0.94)`
        ctx.lineWidth = 2.8
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.stroke()
      }

      // Orbiting pulse bead along curve
      const beadIdx = Math.floor(((tAnim * 22) % knotPts.length + knotPts.length) % knotPts.length)
      const bead = project(knotPts[beadIdx], rotX, rotY, cx, cy, scale)
      ctx.beginPath()
      ctx.arc(bead.x, bead.y, 4.5, 0, Math.PI * 2)
      ctx.fillStyle = pal.primary
      ctx.fill()

      // Basis nodes
      for (const p of projOct) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, 3.8, 0, Math.PI * 2)
        ctx.fillStyle = darkMode ? '#E4E4E7' : '#27272A'
        ctx.fill()
        ctx.strokeStyle = darkMode ? '#111114' : '#FFFFFF'
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [darkMode])

  const handlePointerDown = (e) => {
    dragRef.current.active = true
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
  }
  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.lastX
    const dy = e.clientY - dragRef.current.lastY
    dragRef.current.rotY += dx * 0.01
    dragRef.current.rotX = Math.max(-1.4, Math.min(1.4, dragRef.current.rotX + dy * 0.01))
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
  }
  const handlePointerUp = () => {
    dragRef.current.active = false
  }

  return (
    <div className="relative w-full h-[230px] select-none cursor-grab active:cursor-grabbing rounded-xl bg-[#f2f9ff] dark:bg-[#08121e]/80 border border-sky-200/80 dark:border-[#1b324e] overflow-hidden">
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="w-full h-full"
      />
    </div>
  )
}
