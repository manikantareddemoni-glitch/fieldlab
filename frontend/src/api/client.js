export async function fetchMeta() {
  const res = await fetch('/api/meta')
  if (!res.ok) throw new Error('Failed to load metadata')
  return res.json()
}

export async function checkField(n) {
  const res = await fetch('/api/field-check', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ n: Number(n) }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Field verification failed')
  return data
}

export async function validateCipherKey(a, b, alphabetMode) {
  const res = await fetch('/api/cipher/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ a: Number(a), b: Number(b), alphabet_mode: String(alphabetMode) }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Key validation failed')
  return data
}

export async function runCipher(mode, text, a, b, alphabetMode) {
  const res = await fetch('/api/cipher/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mode,
      text,
      a: Number(a),
      b: Number(b),
      alphabet_mode: String(alphabetMode),
    }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Cipher operation failed')
  return data
}

export async function analyzeVectors(vectorA, vectorB, scalar) {
  const res = await fetch('/api/vectors/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      vector_a: vectorA.map(Number),
      vector_b: vectorB.map(Number),
      scalar: Number(scalar),
    }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Vector analysis failed')
  return data
}

export function fmtVec(v) {
  if (!Array.isArray(v)) return '()'
  return (
    '(' +
    v
      .map((x) => {
        const s = Number(x).toFixed(3).replace(/\.?0+$/, '')
        return s === '-0' || s === '' ? '0' : s
      })
      .join(', ') +
    ')'
  )
}
