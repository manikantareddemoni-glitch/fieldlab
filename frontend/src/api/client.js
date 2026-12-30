const ALPHABET_29 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ .?'
const ALPHABET_26 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const SUBSCRIPTS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
const toSub = (n) => String(n).replace(/[0-9]/g, (d) => SUBSCRIPTS[d] || d)

export function gcdLocal(a, b) {
  let x = Math.abs(Math.trunc(a))
  let y = Math.abs(Math.trunc(b))
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x
}

export function isPrimeLocal(n) {
  if (n < 2) return false
  if (n === 2) return true
  if (n % 2 === 0) return false
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false
  }
  return true
}

export function modInverseLocal(a, m) {
  let oldR = ((a % m) + m) % m
  let r = m
  let oldS = 1
  let s = 0
  while (r !== 0) {
    const q = Math.floor(oldR / r)
    ;[oldR, r] = [r, oldR - q * r]
    ;[oldS, s] = [s, oldS - q * s]
  }
  if (oldR !== 1) return null
  return ((oldS % m) + m) % m
}

export function computeFieldLocal(rawN) {
  const n = Math.max(1, Math.min(50, Math.trunc(Number(rawN) || 1)))
  const elements = Array.from({ length: n }, (_, i) => i)
  const prime = isPrimeLocal(n)
  const nonInvertible = []
  const inverseRecords = [
    {
      element: 0,
      gcd_with_n: n,
      has_inverse: false,
      inverse: null,
      reason: '0 never has a multiplicative inverse (0 × x ≡ 0).',
    },
  ]

  for (let a = 1; a < n; a++) {
    const g = gcdLocal(a, n)
    const inv = g === 1 ? modInverseLocal(a, n) : null
    if (inv === null) nonInvertible.push(a)
    inverseRecords.push({
      element: a,
      gcd_with_n: g,
      has_inverse: inv !== null,
      inverse: inv,
      reason:
        inv !== null
          ? `${a} × ${inv} = ${a * inv} ≡ 1 (mod ${n})`
          : `gcd(${a}, ${n}) = ${g} > 1 (shares factor ${g}, no inverse exists)`,
    })
  }

  const addMatrix =
    n <= 20
      ? elements.map((i) => elements.map((j) => (i + j) % n))
      : null
  const mulMatrix =
    n <= 20
      ? elements.map((i) => elements.map((j) => (i * j) % n))
      : null

  const zn = `ℤ${toSub(n)}`
  const isField = n >= 2 && prime && nonInvertible.length === 0
  const axioms = [
    {
      name: 'Closure',
      passed: true,
      summary: 'PASS',
      details: `For all a, b ∈ ${zn}, both (a + b) mod ${n} and (a × b) mod ${n} remain in ${zn}.`,
    },
    {
      name: 'Associativity',
      passed: true,
      summary: 'PASS',
      details: `(a + b) + c ≡ a + (b + c) and (a × b) × c ≡ a × (b × c) mod ${n}.`,
    },
    {
      name: 'Commutativity',
      passed: true,
      summary: 'PASS',
      details: `a + b ≡ b + a (mod ${n}) and a × b ≡ b × a (mod ${n}) hold for all pairs.`,
    },
    {
      name: 'Additive Identity',
      passed: true,
      summary: 'PASS',
      details: `0 ∈ ${zn} satisfies a + 0 ≡ 0 + a ≡ a (mod ${n}) for every element a.`,
    },
    {
      name: 'Additive Inverse',
      passed: true,
      summary: 'PASS',
      details: `Every a ∈ ${zn} has additive inverse (-a) = (${n} - a) mod ${n} in ${zn}.`,
    },
    {
      name: 'Multiplicative Inverse',
      passed: isField,
      summary: isField ? 'PASS' : 'FAIL',
      details:
        n === 1
          ? `${zn} has only {0}, so multiplicative identity 1 ≠ 0 does not exist.`
          : isField
            ? `Every non-zero element a ∈ ${zn} satisfies gcd(a, ${n}) = 1 and has a unique inverse a⁻¹ mod ${n}.`
            : `Elements {${nonInvertible.join(', ')}} share a factor > 1 with ${n} and lack multiplicative inverses mod ${n}.`,
    },
    {
      name: 'Distributivity',
      passed: true,
      summary: 'PASS',
      details: `a × (b + c) ≡ (a × b) + (a × c) (mod ${n}) holds across all elements.`,
    },
  ]

  const explanation =
    n === 1
      ? `${zn} = {0} is trivial and not a field because a field requires 1 ≠ 0.`
      : isField
        ? `${zn} IS A FINITE FIELD (GF(${n})): ${n} is prime, so every non-zero element in {1, …, ${n - 1}} satisfies gcd(a, ${n}) = 1 and possesses a unique multiplicative inverse.`
        : `${zn} IS NOT A FIELD: ${n} is composite. Non-zero elements {${nonInvertible.join(', ')}} have gcd(a, ${n}) > 1 and act as zero divisors with no multiplicative inverse.`

  return {
    modulus: n,
    elements,
    is_prime_modulus: prime,
    is_field: isField,
    verdict: isField ? 'FIELD' : 'NOT A FIELD',
    axioms,
    non_invertible_elements: nonInvertible,
    inverse_records: inverseRecords,
    addition_matrix: addMatrix,
    multiplication_matrix: mulMatrix,
    explanation,
  }
}

export function validateCipherKeyLocal(a, b, alphabetMode) {
  const m = String(alphabetMode) === '26' ? 26 : 29
  const aMod = ((Math.trunc(Number(a) || 0) % m) + m) % m
  const bMod = ((Math.trunc(Number(b) || 0) % m) + m) % m
  const g = gcdLocal(aMod, m)
  const inv = g === 1 ? modInverseLocal(aMod, m) : null
  const isValid = inv !== null
  return {
    is_valid: isValid,
    a: aMod,
    b: bMod,
    modulus: m,
    gcd_value: g,
    a_inverse: inv,
    alphabet: m === 26 ? ALPHABET_26 : ALPHABET_29,
    message: isValid
      ? `Valid key pair (a=${aMod}, b=${bMod}) mod ${m}: gcd(${aMod}, ${m}) = 1 with inverse a⁻¹ = ${inv}.`
      : `Invalid key a=${aMod} mod ${m}: gcd(${aMod}, ${m}) = ${g} ≠ 1. Decryption is ambiguous due to letter collisions.`,
  }
}

export function runCipherLocal(mode, text, a, b, alphabetMode) {
  const key = validateCipherKeyLocal(a, b, alphabetMode)
  if (!key.is_valid) throw new Error(key.message)
  const alpha = key.alphabet
  const m = key.modulus
  const upper = String(text || '').toUpperCase()
  const transform = (src, dir) => {
    const steps = []
    const inIdx = []
    const outIdx = []
    let out = ''
    for (let pos = 0; pos < src.length; pos++) {
      const ch = src[pos]
      const x = alpha.indexOf(ch)
      if (x === -1) {
        throw new Error(`Unsupported character '${ch}' for ${m}-symbol alphabet (${alpha}).`)
      }
      const y =
        dir === 'encrypt'
          ? (key.a * x + key.b) % m
          : (key.a_inverse * (((x - key.b) % m) + m)) % m
      const outCh = alpha[y]
      inIdx.push(x)
      outIdx.push(y)
      out += outCh
      steps.push({
        position: pos,
        input_char: ch,
        input_index: x,
        output_index: y,
        output_char: outCh,
        formula:
          dir === 'encrypt'
            ? `(${key.a}·${x} + ${key.b}) mod ${m} = ${y}`
            : `${key.a_inverse}·(${x} - ${key.b}) mod ${m} = ${y}`,
      })
    }
    return {
      mode: dir,
      alphabet: alpha,
      modulus: m,
      a: key.a,
      b: key.b,
      a_inverse: key.a_inverse,
      input_text: src,
      output_text: out,
      input_indices: inIdx,
      output_indices: outIdx,
      steps,
    }
  }

  if (mode === 'decrypt') {
    return { encrypt: null, decrypt: transform(upper, 'decrypt') }
  }
  const enc = transform(upper, 'encrypt')
  const dec = transform(enc.output_text, 'decrypt')
  return { encrypt: enc, decrypt: dec }
}

export function analyzeVectorsLocal(vectorA, vectorB, scalar) {
  const va = vectorA.map(Number)
  const vb = vectorB.map(Number)
  const k = Number(scalar)
  const add = va.map((x, i) => x + vb[i])
  const sub = va.map((x, i) => x - vb[i])
  const scA = va.map((x) => x * k)
  const scB = vb.map((x) => x * k)
  const dot = va.reduce((acc, x, i) => acc + x * vb[i], 0)
  const magA = Math.hypot(...va)
  const magB = Math.hypot(...vb)
  const norm = (v, mag) =>
    mag === 0
      ? { vector: v, magnitude: 0, is_zero: true, unit_vector: null, message: 'Zero vector cannot be normalized.' }
      : { vector: v, magnitude: mag, is_zero: false, unit_vector: v.map((x) => x / mag), message: 'Unit normalized.' }
  const angle =
    magA > 0 && magB > 0
      ? (Math.acos(Math.max(-1, Math.min(1, dot / (magA * magB)))) * 180) / Math.PI
      : null
  return {
    dimension: va.length,
    scalar: k,
    vector_a: va,
    vector_b: vb,
    addition: add,
    subtraction: sub,
    scaled_a: scA,
    scaled_b: scB,
    dot_product: dot,
    magnitude_a: magA,
    magnitude_b: magB,
    norm_a: norm(va, magA),
    norm_b: norm(vb, magB),
    angle_degrees: angle,
  }
}

export async function fetchMeta() {
  try {
    const res = await fetch('/api/meta')
    if (res.ok) return await res.json()
  } catch {
    // Fallback below when offline or running without Python backend
  }
  return {
    app_name: 'FIELDLAB',
    app_full_title: 'Finite Field Intelligence & Mathematical Exploration Platform',
    subject_name: 'Mathematics – Field Lab',
    module_name: 'Module 1 – Foundations of Linear Algebra',
    tech_stack: ['Python', 'NumPy', 'Starlette', 'React', 'Tailwind', 'Framer Motion', 'pytest'],
    syllabus_topics: [],
    textbook_notes: {},
  }
}

export async function checkField(n) {
  try {
    const res = await fetch('/api/field-check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ n: Number(n) }),
    })
    if (res.ok) return await res.json()
    if (res.status === 400) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.error || 'Field verification failed')
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('Modulus n')) throw err
  }
  return computeFieldLocal(n)
}

export async function validateCipherKey(a, b, alphabetMode) {
  try {
    const res = await fetch('/api/cipher/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ a: Number(a), b: Number(b), alphabet_mode: String(alphabetMode) }),
    })
    if (res.ok) return await res.json()
  } catch {
    // Fallback below
  }
  return validateCipherKeyLocal(a, b, alphabetMode)
}

export async function runCipher(mode, text, a, b, alphabetMode) {
  try {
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
    if (res.ok) return data
    if (res.status === 400) throw new Error(data.error || 'Cipher operation failed')
  } catch (err) {
    if (err instanceof Error && (err.message.includes('Invalid key') || err.message.includes('Unsupported'))) {
      throw err
    }
  }
  return runCipherLocal(mode, text, a, b, alphabetMode)
}

export async function analyzeVectors(vectorA, vectorB, scalar) {
  try {
    const res = await fetch('/api/vectors/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        vector_a: vectorA.map(Number),
        vector_b: vectorB.map(Number),
        scalar: Number(scalar),
      }),
    })
    if (res.ok) return await res.json()
  } catch {
    // Fallback below
  }
  return analyzeVectorsLocal(vectorA, vectorB, scalar)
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
