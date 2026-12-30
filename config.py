"""Configuration constants, StatViz design tokens, alphabets, textbook notes, and 12-section syllabus metadata."""

from __future__ import annotations

APP_NAME = "FIELDLAB"
APP_FULL_TITLE = "Finite Field Intelligence & Mathematical Exploration Platform"
APP_TAGLINE = "Explore the Mathematics Behind Security."
SUBJECT_NAME = "Mathematics – Field Lab"
MODULE_NAME = "Module 1 – Foundations of Linear Algebra"
TECH_STACK = ["Python", "NumPy", "Starlette", "React", "Tailwind", "Framer Motion", "pytest"]

ALPHABET_29 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ .?"
ALPHABET_26 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

ALPHABET_OPTIONS = {
    "29-Symbol Extended (A-Z, Space, ., ?)": ALPHABET_29,
    "26-Symbol Standard (A-Z only)": ALPHABET_26,
}

NAV_ITEMS = [
    "Dashboard",
    "Algebra Intro",
    "Field Checker",
    "Axiom Proofs",
    "Euclid Inverses",
    "Secret Message Cipher",
    "Cipher Security",
    "Scalars Vectors Theory",
    "Scalars & Vectors",
    "Cosine & ML",
    "Viva & Applications",
    "Learn Mathematics",
    "About Project",
    "Executive Summary Report",
]

THEMES = {
    "StatViz Studio (Light)": {
        "mode": "light",
        "bg_primary": "#F2F9FF",
        "bg_secondary": "#E0F2FE",
        "sidebar_bg": "#FFFFFF",
        "header_bg": "rgba(242, 249, 255, 0.90)",
        "card_bg": "#FFFFFF",
        "callout_bg": "rgba(224, 242, 254, 0.72)",
        "callout_border": "#BAE6FD",
        "hero_bg": "linear-gradient(135deg, rgba(56, 189, 248, 0.14) 0%, rgba(14, 165, 233, 0.08) 52%, rgba(2, 132, 199, 0.10) 100%)",
        "accent_primary": "#0284C7",
        "accent_secondary": "#0EA5E9",
        "accent_tertiary": "#38BDF8",
        "text_primary": "#0C2340",
        "text_secondary": "#4A6B8A",
        "text_muted": "#64748B",
        "border_color": "rgba(216, 236, 250, 0.90)",
        "border_subtle": "#E2E8F0",
        "border_glow": "rgba(14, 165, 233, 0.30)",
        "plot_bg": "#F2F9FF",
        "plot_grid": "rgba(14, 165, 233, 0.14)",
        "success": "#10B981",
        "danger": "#F43F5E",
        "amber": "#B45309",
    },
    "StatViz Dark (Obsidian)": {
        "mode": "dark",
        "bg_primary": "#08121E",
        "bg_secondary": "#1B324E",
        "sidebar_bg": "#0B1626",
        "header_bg": "rgba(8, 18, 30, 0.88)",
        "card_bg": "#0E1C2F",
        "callout_bg": "rgba(14, 165, 233, 0.14)",
        "callout_border": "rgba(56, 189, 248, 0.38)",
        "hero_bg": "linear-gradient(135deg, rgba(56, 189, 248, 0.18) 0%, rgba(14, 165, 233, 0.10) 55%, rgba(2, 132, 199, 0.12) 100%)",
        "accent_primary": "#38BDF8",
        "accent_secondary": "#0EA5E9",
        "accent_tertiary": "#7DD3FC",
        "text_primary": "#F0F9FF",
        "text_secondary": "#94B8D8",
        "text_muted": "#64748B",
        "border_color": "rgba(27, 50, 78, 0.90)",
        "border_subtle": "#1B324E",
        "border_glow": "rgba(56, 189, 248, 0.36)",
        "plot_bg": "#08121E",
        "plot_grid": "rgba(148, 184, 216, 0.12)",
        "success": "#34D399",
        "danger": "#FB7185",
        "amber": "#FDE68A",
    },
}

SYLLABUS_TOPICS = [
    {
        "topic": "Foundations: Vector Spaces & Scalar Fields",
        "feature": "1. Linear Algebra & Fields",
        "presenter": "Student 1",
        "description": (
            "Introduces sets, rings, and fields, explaining why every vector space requires an underlying scalar field."
        ),
    },
    {
        "topic": "Finite Field Checker & Cayley Verification (Z_n)",
        "feature": "2. Field Checker (Z_n)",
        "presenter": "Student 1",
        "description": (
            "Interactively tests integers mod n across addition and multiplication tables, verifying primality and inverses."
        ),
    },
    {
        "topic": "The 7 Field Axioms & Zero Divisors",
        "feature": "3. Field Axioms & Proofs",
        "presenter": "Student 1",
        "description": (
            "Walks through all 7 mathematical field laws and demonstrates why composite rings like Z_6 fail division."
        ),
    },
    {
        "topic": "Extended Euclidean Algorithm & Coprime Keys",
        "feature": "4. Extended Euclid & Inverses",
        "presenter": "Student 1",
        "description": (
            "Proves Bezout's identity and gcd(a, m) = 1 invertibility conditions for solving a^-1 mod m."
        ),
    },
    {
        "topic": "Affine Cipher Interactive Encryption Lab",
        "feature": "5. Secret Message Cipher",
        "presenter": "Student 1",
        "description": (
            "Encrypts and decrypts text over 29- or 26-symbol alphabets with animated step-by-step modular arithmetic."
        ),
    },
    {
        "topic": "Cipher Keyspaces, Collisions & GF(2^8) Security",
        "feature": "6. Cipher Security & GF(2^8)",
        "presenter": "Student 1",
        "description": (
            "Explains affine keyspace bounds via Euler's totient, frequency attacks, and the bridge to AES finite fields."
        ),
    },
    {
        "topic": "Scalars vs Vectors: Magnitude & Direction",
        "feature": "7. Scalars vs Vectors Theory",
        "presenter": "Student 2",
        "description": (
            "Contrasts 0-D scalar quantities with n-dimensional vectors, negative scaling flips, and displacement rules."
        ),
    },
    {
        "topic": "NumPy 2D/3D Vector Geometry Simulator",
        "feature": "8. Scalars & Vectors 3D Lab",
        "presenter": "Student 2",
        "description": (
            "Computes vector addition, subtraction, scalar sweeps, norms, dot products, and unit vectors on a 3D canvas."
        ),
    },
    {
        "topic": "Dot Product, Orthogonality & AI Cosine Similarity",
        "feature": "9. Dot Product & AI Cosine",
        "presenter": "Student 2",
        "description": (
            "Demonstrates how A . B = ||A||||B|| cos theta powers orthogonal geometry and modern ML embedding retrieval."
        ),
    },
    {
        "topic": "Real-World Systems & College Viva Defense",
        "feature": "10. Applications & Viva Q&A",
        "presenter": "Student 2",
        "description": (
            "Connects AES, ECC, 3D normals, and QR error-correcting codes with interactive two-student viva Q&A cards."
        ),
    },
    {
        "topic": "System Architecture, Team Split & Test Rigor",
        "feature": "11. About Project",
        "presenter": "Team (Both)",
        "description": (
            "Presents the Starlette + React + pure-Python & NumPy architecture, 12-section map, and automated pytest suite."
        ),
    },
    {
        "topic": "Executive Laboratory Report & Print Export",
        "feature": "12. Executive Summary Report",
        "presenter": "Team (Both)",
        "description": (
            "Generates a printable, dual-presenter viva audit sheet combining live verdicts with PDF, HTML, and Markdown export."
        ),
    },
]

TEXTBOOK_NOTES: dict[str, dict[str, object]] = {
    "Dashboard": {
        "title": "12-Section Presentation & Laboratory Roadmap",
        "badge": "Two-Student Team Overview",
        "definition": (
            "FIELDLAB organizes Module 1 (Foundations of Linear Algebra) into 12 structured sections: "
            "Presenter 1 leads Sections 1–6 (Finite Fields & Modular Cryptography) and Presenter 2 leads "
            "Sections 7–12 (Vector Geometry, ML Cosine Similarity, Architecture & Printable Report)."
        ),
        "formula": "Team Flow: Sections 1–6 (Student 1)  →  Sections 7–10 (Student 2)  →  11–12 (Joint Close)",
        "variables": [
            "Sections 1–10 = Mathematical explanations + live interactive labs",
            "Section 11 = Project architecture & syllabus documentation",
            "Section 12 = Printable two-student audit report",
        ],
        "example": (
            "During a live demo, Student 1 proves ℤ₅ vs ℤ₆ and encrypts 'HELLO FIELDLAB?', then hands off "
            "to Student 2 for 3D NumPy vectors, cosine similarity, viva defense, and PDF report export."
        ),
        "takeaways": [
            "10 core explanatory and interactive lab sections + About Project (11) + Print Report (12).",
            "Every mathematical verdict is computed live via pure Python & NumPy endpoints.",
            "Enter both presenter names in Section 12 before printing or exporting the report.",
        ],
    },
    "Algebra Intro": {
        "title": "Section 1 — Linear Algebra, Vector Spaces & Scalar Fields",
        "badge": "Presenter 1 • Foundations",
        "definition": (
            "Linear Algebra studies vectors and linear transformations built over an underlying Scalar Field (F, +, ×). "
            "While engineering relies on continuous real numbers ℝ, digital cryptography relies on finite modular fields ℤₚ."
        ),
        "formula": "Vector Space V over Scalar Field F  (e.g. ℝⁿ over ℝ, or GF(p)ⁿ over ℤₚ)",
        "variables": [
            "ℤₙ = {0, 1, …, n - 1} under mod-n arithmetic",
            "Field = Ring where all non-zero elements can divide",
            "Order p = Number of elements in GF(p)",
        ],
        "example": "ℤ₅ has only 5 numbers yet still lets you add, subtract, multiply, and divide every non-zero element cleanly.",
        "takeaways": [
            "Fields guarantee exact arithmetic with zero rounding loss in cryptography.",
            "Finite fields ℤₚ prevent integer overflow during encryption rounds.",
        ],
    },
    "Field Checker": {
        "title": "Section 2 — Finite Fields (ℤₙ, +, ×) & Cayley Matrices",
        "badge": "Presenter 1 • Interactive Lab",
        "definition": (
            "Verifies whether (ℤₙ, +, ×) forms a mathematical field across all 7 axioms by constructing exact modular "
            "addition and multiplication Cayley tables and testing inverse existence for every element."
        ),
        "formula": "a · a⁻¹ ≡ 1 (mod n)  ⟺  gcd(a, n) = 1",
        "variables": [
            "n = Modulus (1 ≤ n ≤ 50)",
            "a⁻¹ = Multiplicative inverse of a mod n",
            "GF(p) = Galois Field of prime order p",
        ],
        "example": "In ℤ₅, 2⁻¹ = 3 and 4⁻¹ = 4. In ℤ₆, elements {2, 3, 4} lack inverses so ℤ₆ fails Axiom 6.",
        "takeaways": [
            "ℤₙ is a finite field if and only if n is prime.",
            "Every non-zero row in a field's Cayley multiplication table contains exactly one '1'.",
        ],
    },
    "Axiom Proofs": {
        "title": "Section 3 — The 7 Field Axioms & Zero Divisors",
        "badge": "Presenter 1 • Proof Deep-Dive",
        "definition": (
            "All rings (ℤₙ, +, ×) automatically satisfy Closure, Associativity, Commutativity, Additive Identity, Additive Inverse, "
            "and Distributivity. Only Multiplicative Inverse separates a true Field from a Ring with zero divisors."
        ),
        "formula": "Zero Divisor: a ≠ 0, b ≠ 0 yet a · b ≡ 0 (mod n)",
        "variables": [
            "Axioms 1–5 & 7 = Hold for every integer n ≥ 1",
            "Axiom 6 = Fails whenever gcd(a, n) > 1",
            "a · b ≡ 0 (mod n) ⇒ neither a nor b has an inverse",
        ],
        "example": "In ℤ₆, 2 × 3 = 6 ≡ 0 (mod 6). If 2 had an inverse 2⁻¹, multiplying both sides would force 3 ≡ 0 — contradiction!",
        "takeaways": [
            "Zero divisors prove why composite sets cannot reverse multiplication safely.",
            "In cryptography, failing Axiom 6 causes distinct letters to encrypt to the same ciphertext.",
        ],
    },
    "Euclid Inverses": {
        "title": "Section 4 — Extended Euclidean Algorithm & Coprime Keys",
        "badge": "Presenter 1 • Inverse Theory",
        "definition": (
            "The Extended Euclidean Algorithm computes integers (s, t) satisfying Bézout's identity a·s + m·t = gcd(a, m). "
            "Whenever gcd(a, m) = 1, the coefficient s mod m is the unique multiplicative inverse a⁻¹."
        ),
        "formula": "a·s + m·t = gcd(a, m) = 1  ⇒  a⁻¹ ≡ s (mod m)",
        "variables": [
            "gcd(a, m) = Greatest Common Divisor",
            "φ(m) = Euler's Totient count of valid coprime keys",
            "a⁻¹ mod m = Unique decryption multiplier",
        ],
        "example": "For m = 26 and a = 3: 3·9 + 26·(-1) = 1, so 3⁻¹ ≡ 9 (mod 26). For a = 2, gcd(2, 26) = 2 ≠ 1 so decryption fails.",
        "takeaways": [
            "m does not need to be prime for a single key 'a' to work—only gcd(a, m) = 1 is required.",
            "Runs in O(log m) division steps even for huge RSA/ECC integers.",
        ],
    },
    "Secret Message Cipher": {
        "title": "Section 5 — Affine Cipher Interactive Encryption Lab",
        "badge": "Presenter 1 • Cryptography Lab",
        "definition": (
            "Maps each symbol index x ∈ {0, …, m - 1} using E(x) = (a·x + b) mod m and reverses it via "
            "D(y) = a⁻¹·(y - b) mod m using Extended Euclid when gcd(a, m) = 1."
        ),
        "formula": "E(x) = (a·x + b) mod m    |    D(y) = a⁻¹·(y - b) mod m",
        "variables": [
            "m = 29 (A-Z, Space, ., ?) or 26 (A-Z)",
            "a = Multiplicative key",
            "b = Additive shift",
        ],
        "example": "With m = 29, a = 5, b = 8, 'H' (7) becomes (5·7 + 8) mod 29 = 14 ('O'). Decryption multiplies (14 - 8)·6 = 36 ≡ 7 ('H').",
        "takeaways": [
            "Prime alphabet m = 29 accepts any multiplicative key 1 ≤ a ≤ 28.",
            "Composite alphabet m = 26 rejects even keys and multiples of 13.",
        ],
    },
    "Cipher Security": {
        "title": "Section 6 — Cipher Keyspaces, Attacks & Modern AES",
        "badge": "Presenter 1 • Cryptanalysis",
        "definition": (
            "Although the Affine Cipher illustrates finite field invertibility cleanly, its small monoalphabetic keyspace "
            "can be broken with frequency analysis or two known plaintext pairs. Modern AES extends this idea to 256-element GF(2⁸)."
        ),
        "formula": "Affine Keyspace = φ(m) × m    |    Known-Plaintext: y₁ - y₂ ≡ a(x₁ - x₂) (mod m)",
        "variables": [
            "m = 26 ⇒ φ(26)·26 = 12 × 26 = 312 keys",
            "m = 29 ⇒ φ(29)·29 = 28 × 29 = 812 keys",
            "AES-128 ⇒ MixColumns matrix over GF(2⁸)",
        ],
        "example": "AES S-box computes multiplicative inverses inside GF(2⁸) followed by an affine matrix transform in ℤ₂⁸.",
        "takeaways": [
            "Classical Affine Cipher is a pedagogical model, not production encryption.",
            "Its algebraic inverse law scales directly into modern AES and Elliptic Curve Cryptography.",
        ],
    },
    "Scalars Vectors Theory": {
        "title": "Section 7 — Scalars vs Vectors: Magnitude & Direction",
        "badge": "Presenter 2 • Vector Foundations",
        "definition": (
            "A Scalar is a single field element representing pure magnitude (0-D), whereas a Vector is an ordered tuple "
            "v ∈ ℝⁿ combining magnitude and spatial direction across axes e₁, e₂, e₃."
        ),
        "formula": "k · v = (k·v₁, k·v₂, …, k·vₙ)    |    A ± B = (Aᵢ ± Bᵢ)",
        "variables": [
            "k ∈ ℝ = Scalar multiplier",
            "v ∈ ℝⁿ = Coordinate vector",
            "k < 0 = Reverses direction 180°",
        ],
        "example": "Speed = 60 km/h is a scalar; Velocity = (60, 0, 0) km/h East is a vector.",
        "takeaways": [
            "Vector addition follows the tip-to-tail parallelogram law.",
            "Multiplying by k = 0 collapses any vector to the origin (0, 0, 0).",
        ],
    },
    "Scalars & Vectors": {
        "title": "Section 8 — Interactive NumPy 2D/3D Vector Explorer",
        "badge": "Presenter 2 • Linear Algebra Lab",
        "definition": (
            "Uses NumPy to compute live additions, subtractions, scalar sweeps, Euclidean lengths, inner products, "
            "inter-vector angles, and safe unit normalizations on a 60fps 2D/3D Canvas."
        ),
        "formula": "‖v‖ = √(Σ vᵢ²)    |    û = v / ‖v‖  (for ‖v‖ > 0)",
        "variables": [
            "ℝ² / ℝ³ = 2D plane / 3D space",
            "θ = arccos((A · B) / (‖A‖‖B‖))",
            "û = Unit direction vector (‖û‖ = 1)",
        ],
        "example": "For A = (3, 4, 0), ‖A‖ = 5 and unit vector û_A = (0.6, 0.8, 0). Zero vector normalization raises an explicit guard.",
        "takeaways": [
            "Zero vector (0, 0, 0) has undefined direction and cannot be normalized.",
            "Interactive scalar sweeps demonstrate continuous scaling and reversal.",
        ],
    },
    "Cosine & ML": {
        "title": "Section 9 — Dot Product, Orthogonality & AI Cosine Similarity",
        "badge": "Presenter 2 • Machine Learning Bridge",
        "definition": (
            "In data science and LLM embeddings, documents and queries live as high-dimensional vectors. "
            "Normalizing them to unit vectors makes similarity simply their dot product: cos(θ) = û · d̂."
        ),
        "formula": "cos(u, d) = (u · d) / (‖u‖ · ‖d‖) = û · d̂ ∈ [-1, +1]",
        "variables": [
            "A · B = 0 ⇒ Orthogonal (90°, independent)",
            "cos = +1 ⇒ Identical semantic direction",
            "cos = -1 ⇒ Opposite direction",
        ],
        "example": "Even if Document D repeats words 10× longer than Query U, unit normalization focuses strictly on angular alignment.",
        "takeaways": [
            "Orthogonality means zero inner product correlation between two axes.",
            "Cosine similarity powers vector databases and RAG semantic search.",
        ],
    },
    "Viva & Applications": {
        "title": "Section 10 — Real-World Applications & Two-Student Viva Q&A",
        "badge": "Presenter 2 • Systems & Defense",
        "definition": (
            "Connects all Module 1 concepts to production technologies (AES cryptography, ECC, 3D graphics lighting normals, "
            "QR Reed–Solomon codes) alongside high-probability oral exam questions for both presenters."
        ),
        "formula": "Algebra (ℤₚ) + Cryptography (gcd = 1) + Geometry (ℝⁿ) → Modern Computing",
        "variables": [
            "Student 1 Scope = Sections 1–6 (Fields & Cipher)",
            "Student 2 Scope = Sections 7–10 (Vectors, AI & Viva)",
            "Joint Scope = Sections 11–12 (Architecture & Report)",
        ],
        "example": "QR codes encode data as polynomials over GF(2⁸) so scanners recover torn labels using finite field inverses.",
        "takeaways": [
            "Both presenters have clear, balanced talking points for viva examiners.",
            "Every application ties back to live interactive computations in Sections 2, 5, and 8.",
        ],
    },
    "Learn Mathematics": {
        "title": "Mathematical Foundations Overview",
        "badge": "Theory Reference",
        "definition": "Consolidated reference linking finite fields, affine ciphers, and machine learning vector geometry.",
        "formula": "cos(u, d) = û · d̂  |  E(x) = (ax + b) mod m",
        "variables": ["ℤₚ = Prime finite field", "ℝⁿ = Euclidean vector space"],
        "example": "Use Sections 1–10 for the guided two-student topic walkthrough.",
        "takeaways": ["Connects abstract algebra with modern security and AI."],
    },
    "About Project": {
        "title": "Section 11 — About Project, Team Split & Verification",
        "badge": "Joint Presentation • Architecture",
        "definition": (
            "Documents FIELDLAB's full software stack, modular separation between math engines and UI, "
            "balanced 6+6 presenter division for two students, and automated pytest verification."
        ),
        "formula": "Pure Math Engines (Python + NumPy) + Starlette API + Animated React UI",
        "variables": [
            "gf_math.py & field_checker.py = Exact modular field engine",
            "cipher.py = Extended Euclid affine pipeline",
            "vector_operations.py = Zero-guarded NumPy engine",
        ],
        "example": "All 12 sections share persistent state so changing ℤ₆ in Section 2 updates the audit sheet in Section 12.",
        "takeaways": [
            "Zero mocked outputs or hardcoded verdicts anywhere in the codebase.",
            "Verified end-to-end by automated unit, ASGI API, and UI tests.",
        ],
    },
    "Executive Summary Report": {
        "title": "Section 12 — Printable Two-Student Executive Report",
        "badge": "Joint Presentation • Export & Print",
        "definition": (
            "Compiles verified results from Field Checker, Secret Message Cipher, and Scalars & Vectors alongside custom "
            "Presenter 1 & Presenter 2 names into a print-ready PDF, HTML, or Markdown laboratory report."
        ),
        "formula": "Report = { Presenters (S1 & S2), ℤₙ Proof, Key Audit, ℝⁿ Geometry, Live Log }",
        "variables": [
            "Print / PDF = Clean @media print A4 layout",
            "HTML Export = Standalone styled report file",
            "Markdown Export = Formatted lab documentation",
        ],
        "example": "Enter Student 1 and Student 2 names at the top of Section 12, then click Print / PDF for your final handout.",
        "takeaways": [
            "Report updates live from Sections 2, 5, and 8.",
            "Print view hides navigation chrome automatically for crisp formatting.",
        ],
    },
}
