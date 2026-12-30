# FIELDLAB — Finite Field Intelligence & Mathematical Exploration Platform

**Subject:** Mathematics – Field Lab  
**Academic Module:** Module 1 – Foundations of Linear Algebra  
**Tech Stack:** Python 3.11, NumPy, Streamlit, Plotly, pytest

---

## Overview

**FIELDLAB** is an interactive mathematical laboratory application designed to explore the algebraic foundations of linear algebra and modern cryptography. All mathematical operations are implemented in pure Python and NumPy with zero hardcoded or simulated results.

### Key Modules

1. **Field Checker (`field_checker.py`, `gf_math.py`, `pages/field_checker_page.py`)**
   - Verifies whether $(\mathbb{Z}_n, +, \times)$ forms a mathematical field across all 7 axioms: Closure, Associativity, Commutativity, Additive Identity, Additive Inverse, Multiplicative Inverse, and Distributivity.
   - Displays Cayley addition and multiplication tables, multiplicative inverse tables, and explicit zero-divisor explanations for composite moduli (e.g., why $2, 3, 4 \in \mathbb{Z}_6$ lack inverses).

2. **Secret Message Cipher (`cipher.py`, `pages/cipher_page.py`)**
   - Implements the Affine Cipher:
     - Encryption: $E(x) = (a \cdot x + b) \bmod m$
     - Decryption: $D(y) = a^{-1} \cdot (y - b) \bmod m$
   - Supports both the **29-symbol alphabet** (`A–Z`, space, `.`, `?`) and **26-symbol alphabet** (`A–Z`).
   - Validates keys rigorously via $\gcd(a, m) = 1$ using the Extended Euclidean Algorithm (allowing valid coprime keys even when $m = 26$ is composite, while rejecting non-coprime keys such as $a = 2$ or $a = 13$).

3. **Scalars & Vectors Explorer (`vector_operations.py`, `pages/vectors_page.py`)**
   - Computes vector addition, subtraction, scalar multiplication, dot product, angle, Euclidean magnitude, and unit normalization using **NumPy**.
   - Renders interactive **2D and 3D Plotly** vector arrow diagrams with smooth animated transitions and explicit zero-vector normalization protection.

4. **Learning Center & About (`pages/learning_page.py`, `pages/about_page.py`)**
   - Explains Linear Algebra, Fields, Field Axioms, Scalars vs. Vectors, Cryptography, and Machine Learning/Data Science applications with live interactive mini-demos and full syllabus mapping.

5. **Executive Summary Report (`pages/report_page.py`)**
   - Compiles live cross-module verdicts from Field Checker, Affine Cipher, and Scalars & Vectors with a Viva Readiness checklist and downloadable HTML (Print-to-PDF) & Markdown exports.

---

## Project Structure

```text
FieldLab/
├── .streamlit/
│   └── config.toml
├── app.py
├── config.py
├── gf_math.py
├── field_checker.py
├── cipher.py
├── vector_operations.py
├── components/
│   ├── __init__.py
│   ├── animations.py
│   ├── dashboard.py
│   ├── sidebar.py
│   ├── state.py
│   └── styles.py
├── pages/
│   ├── __init__.py
│   ├── about_page.py
│   ├── cipher_page.py
│   ├── field_checker_page.py
│   ├── learning_page.py
│   ├── report_page.py
│   └── vectors_page.py
├── tests/
│   ├── test_fieldlab.py
│   └── test_ui_smoke.py
├── pytest.ini
├── requirements.txt
└── README.md
```

---

## Setup & Running Locally (Windows PowerShell)

```powershell
# 1. Create and activate or invoke the virtual environment
python -m venv .venv

# 2. Install dependencies
.\.venv\Scripts\pip.exe install -r requirements.txt

# 3. Run automated mathematical and UI smoke tests
.\.venv\Scripts\pytest.exe -v

# 4. Launch the Streamlit application
.\.venv\Scripts\streamlit.exe run app.py
```

---

## College Viva Demonstration Guide

1. **Landing & Dashboard**: Start on the 3D landing screen (*"Explore the Mathematics Behind Security"*), rotate the 3D geometric manifold, then click **Get Started** to open the Dashboard.
2. **Field Checker Demo**:
   - Click **Test $\mathbb{Z}_5$ (Field)** $\rightarrow$ show all 7 axioms **PASS** and every non-zero element has an inverse.
   - Click **Test $\mathbb{Z}_6$ (Not Field)** $\rightarrow$ show **FAIL** on Multiplicative Inverse and point out elements `{2, 3, 4}` with $\gcd(a, 6) > 1$.
3. **Secret Message Cipher Demo**:
   - Choose the **29-Symbol Extended** alphabet with $a = 5, b = 8$, encrypt `HELLO FIELDLAB?`, and inspect the character-by-character modular trace and recovered plaintext.
   - Switch to **26-Symbol Standard** ($m = 26$): show that $a = 3$ is **VALID** ($\gcd(3, 26) = 1$, $a^{-1} = 9$) while $a = 2$ or $a = 13$ is **INVALID**.
4. **Scalars & Vectors Demo**:
   - Toggle between **3D ($\mathbb{R}^3$)** and **2D ($\mathbb{R}^2$)**, adjust scalar $k$, inspect `A + B`, `A - B`, `k · A`, dot product, and test setting a vector to `(0, 0, 0)` to demonstrate safe zero-vector handling.
5. **Automated Test Verification**: Run `.\.venv\Scripts\pytest.exe -v` to demonstrate all 15 math and UI tests passing.
