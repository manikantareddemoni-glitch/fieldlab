"""Interactive Mathematical Learning Center page for FIELDLAB (StatViz-matching UI)."""

from __future__ import annotations

import numpy as np
import streamlit as st

from components.animations import render_section_header, render_stage_callout
from components.state import navigate_to
from field_checker import verify_field
from vector_operations import dot_product, vector_magnitude


def render_learning_page(theme: dict[str, str]) -> None:
    """Render Section 4: Interactive mathematical concepts, examples, and ML foundations."""
    render_section_header(
        badge="Stage 4 • Learning Center",
        title="4. Mathematical Learning Center",
        subtitle="Master fields, linear algebra, scalars, vectors, cryptography, and machine learning foundations.",
        note_label="Textbook Note",
        note_key="Learn Mathematics",
    )

    render_stage_callout(
        stage_label="STAGE 4: CONCEPTUAL MASTERY & REAL-WORLD APPLICATIONS",
        explanation=(
            "Review concise textbook definitions, compare scalars against vectors, and test live "
            "mini-demonstrations linking finite fields to cryptography and cosine similarity to AI embeddings."
        ),
        golden_rule="Exam Golden Rule: Every vector space is built over a scalar field—linear algebra provides the geometry, while finite fields power digital security.",
        next_label="Step 5: About Project →",
        next_page="About Project",
        btn_key="learn_next_step5",
    )

    tab1, tab2, tab3, tab4 = st.tabs(
        [
            "1. Linear Algebra & Fields",
            "2. Field Axioms",
            "3. Scalars vs Vectors",
            "4. Real-World, Crypto & ML",
        ]
    )

    with tab1:
        c1, c2 = st.columns(2, gap="large")
        with c1:
            st.markdown(
                """
                <div class="fl-card-lg">
                    <span class="fl-badge">Core Concept</span>
                    <h3 style="margin:0.65rem 0 0.4rem 0;">What is Linear Algebra?</h3>
                    <p style="color:var(--fl-text-secondary); font-size:0.92rem; line-height:1.6; margin:0;">
                        <b>Linear Algebra</b> is the branch of mathematics that studies vectors, vector spaces,
                        linear transformations, and systems of linear equations. Every vector space is built
                        on top of a <b>scalar field</b>—such as real numbers ℝ, complex numbers ℂ, or finite
                        fields ℤ<sub>p</sub>.
                    </p>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with c2:
            st.markdown(
                """
                <div class="fl-card-lg">
                    <span class="fl-badge">Algebraic Structure</span>
                    <h3 style="margin:0.65rem 0 0.4rem 0;">What is a Field?</h3>
                    <p style="color:var(--fl-text-secondary); font-size:0.92rem; line-height:1.6; margin:0;">
                        A <b>Field</b> (F, +, ×) is a set equipped with addition and multiplication where you can
                        add, subtract, multiply, and divide (by any non-zero element) without leaving the set.
                        Modular integers ℤ<sub>n</sub> form a finite field <b>if and only if n is prime</b>.
                    </p>
                </div>
                """,
                unsafe_allow_html=True,
            )

        st.markdown("#### Interactive Mini-Demo: Test Prime vs. Composite Modular Sets")
        demo_n = st.slider("Choose modulus n", min_value=2, max_value=11, value=5, key="learn_demo_n")
        res = verify_field(int(demo_n))
        pill = '<span class="fl-pill-pass">FIELD</span>' if res.is_field else '<span class="fl-pill-fail">NOT A FIELD</span>'
        st.markdown(
            f"""
            <div class="fl-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <b>ℤ<sub>{demo_n}</sub> = {{ {", ".join(str(x) for x in res.elements)} }}</b>
                    {pill}
                </div>
                <p style="color:var(--fl-text-secondary); font-size:0.88rem; margin-top:0.5rem; margin-bottom:0;">{res.explanation}</p>
            </div>
            """,
            unsafe_allow_html=True,
        )
        if st.button("Launch Full Field Checker Lab →", key="learn_goto_fc", type="primary"):
            navigate_to("Field Checker", exit_landing=True)
            st.rerun()

    with tab2:
        st.markdown(
            """
            <div class="fl-card-lg">
                <h3 style="margin-top:0;">The Seven Core Field Axioms on (F, +, ×)</h3>
                <p style="color:var(--fl-text-secondary); font-size:0.92rem; margin-bottom:0;">
                    For a set <b>F</b> with two binary operations (+ and ×) and distinct elements 0 &ne; 1 to be a field,
                    every rule below must hold for all <code>a, b, c &isin; F</code>:
                </p>
            </div>
            """,
            unsafe_allow_html=True,
        )
        axioms_info = [
            ("1. Closure", "a + b ∈ F and a × b ∈ F", "Operations never escape the set."),
            ("2. Associativity", "(a + b) + c = a + (b + c), (ab)c = a(bc)", "Grouping parentheses does not change the result."),
            ("3. Commutativity", "a + b = b + a and a × b = b × a", "Order of addition or multiplication does not matter."),
            ("4. Additive Identity", "a + 0 = a", "There exists a neutral element 0."),
            ("5. Additive Inverse", "a + (-a) = 0", "Every element has an opposite (-a) allowing subtraction."),
            ("6. Multiplicative Inverse", "For a ≠ 0, a × a⁻¹ = 1", "Every non-zero element can be divided by. Fails in ℤ₆!"),
            ("7. Distributivity", "a × (b + c) = (a × b) + (a × c)", "Multiplication distributes cleanly over addition."),
        ]
        cols = st.columns(2, gap="medium")
        for idx, (title, formula, meaning) in enumerate(axioms_info):
            with cols[idx % 2]:
                st.markdown(
                    f"""
                    <div class="fl-card" style="padding:1rem 1.15rem;">
                        <div style="font-weight:700; color:var(--fl-accent-1);">{title}</div>
                        <div class="fl-mono" style="font-size:0.86rem; margin:0.3rem 0;">{formula}</div>
                        <div style="color:var(--fl-text-secondary); font-size:0.85rem;">{meaning}</div>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )

    with tab3:
        s_col, v_col = st.columns(2, gap="large")
        with s_col:
            st.markdown(
                """
                <div class="fl-card-lg">
                    <span class="fl-badge">Magnitude Only</span>
                    <h3 style="margin:0.65rem 0 0.4rem 0;">What are Scalars?</h3>
                    <p style="color:var(--fl-text-secondary); font-size:0.92rem; line-height:1.6; margin:0;">
                        A <b>Scalar</b> is a single number drawn from a field (e.g., <code>k = 3.5</code>,
                        temperature <code>28°C</code>, or mass <code>12 kg</code>). In Linear Algebra, scalars
                        stretch, shrink, or flip vectors via scalar multiplication <code>k · v</code>.
                    </p>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with v_col:
            st.markdown(
                """
                <div class="fl-card-lg">
                    <span class="fl-badge">Magnitude + Direction</span>
                    <h3 style="margin:0.65rem 0 0.4rem 0;">What are Vectors?</h3>
                    <p style="color:var(--fl-text-secondary); font-size:0.92rem; line-height:1.6; margin:0;">
                        A <b>Vector</b> is an ordered tuple of scalars representing both length and direction
                        in space, such as <code>v = (3, 4, 2) ∈ ℝ³</code>, velocity, force, or a machine
                        learning feature embedding.
                    </p>
                </div>
                """,
                unsafe_allow_html=True,
            )

        st.markdown(
            """
            <div class="fl-table-wrap">
                <table class="fl-matrix">
                    <thead>
                        <tr><th>Property</th><th>Scalar</th><th>Vector</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><b>Definition</b></td><td style="text-align:left;">Single numerical value (0-D tensor)</td><td style="text-align:left;">Ordered array of numbers (1-D tensor)</td></tr>
                        <tr><td><b>Components</b></td><td style="text-align:left;">Magnitude only</td><td style="text-align:left;">Both magnitude and direction</td></tr>
                        <tr><td><b>Notation</b></td><td style="text-align:left;"><code>k, c, α</code></td><td style="text-align:left;"><code>v, A⃗, [x, y, z]</code></td></tr>
                        <tr><td><b>Example</b></td><td style="text-align:left;">Speed = 60 km/h</td><td style="text-align:left;">Velocity = (60, 0) km/h East</td></tr>
                    </tbody>
                </table>
            </div>
            """,
            unsafe_allow_html=True,
        )

    with tab4:
        a1, a2, a3 = st.columns(3, gap="medium")
        with a1:
            st.markdown(
                """
                <div class="fl-card" style="min-height:220px;">
                    <span class="fl-badge">Cryptography</span>
                    <h4 style="margin:0.7rem 0 0.4rem 0;">Security &amp; Encryption</h4>
                    <p style="color:var(--fl-text-secondary); font-size:0.87rem; line-height:1.55;">
                        Modern ciphers depend on finite fields: <b>AES</b> uses arithmetic in <code>GF(2⁸)</code>,
                        <b>Elliptic Curve Cryptography</b> runs on prime fields <code>ℤₚ</code>, and the
                        <b>Affine Cipher</b> relies directly on modular inverses when <code>gcd(a, m) = 1</code>.
                    </p>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with a2:
            st.markdown(
                """
                <div class="fl-card" style="min-height:220px;">
                    <span class="fl-badge">Data Science &amp; ML</span>
                    <h4 style="margin:0.7rem 0 0.4rem 0;">Embeddings &amp; AI</h4>
                    <p style="color:var(--fl-text-secondary); font-size:0.87rem; line-height:1.55;">
                        Every data point, image, or LLM token embedding is a vector in <code>ℝⁿ</code>.
                        Models measure similarity using <b>dot products</b> and <b>unit normalization</b>
                        (cosine similarity), and train via scalar learning rates multiplying gradient vectors.
                    </p>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with a3:
            st.markdown(
                """
                <div class="fl-card" style="min-height:220px;">
                    <span class="fl-badge">Real-World Systems</span>
                    <h4 style="margin:0.7rem 0 0.4rem 0;">3D Graphics &amp; Signals</h4>
                    <p style="color:var(--fl-text-secondary); font-size:0.87rem; line-height:1.55;">
                        3D game engines use vectors for lighting normals and camera orbits, while QR codes
                        and satellite links use <b>Reed–Solomon error-correcting codes</b> built over finite fields.
                    </p>
                </div>
                """,
                unsafe_allow_html=True,
            )

        st.markdown("#### Interactive ML Demo: Cosine Similarity via Dot Product & Normalization")
        m_col1, m_col2 = st.columns(2)
        with m_col1:
            u_x = st.slider("User Query Vector x", -5.0, 5.0, 4.0, 0.5, key="ml_ux")
            u_y = st.slider("User Query Vector y", -5.0, 5.0, 3.0, 0.5, key="ml_uy")
        with m_col2:
            d_x = st.slider("Document Embedding x", -5.0, 5.0, 3.5, 0.5, key="ml_dx")
            d_y = st.slider("Document Embedding y", -5.0, 5.0, 2.5, 0.5, key="ml_dy")

        u = np.array([u_x, u_y])
        d = np.array([d_x, d_y])
        nu, nd = vector_magnitude(u), vector_magnitude(d)
        if nu == 0 or nd == 0:
            st.warning("Cosine similarity is undefined when either vector is the zero vector.")
        else:
            dp = dot_product(u, d)
            cos_sim = dp / (nu * nd)
            st.markdown(
                f"""
                <div class="fl-card">
                    <div class="fl-mono">
                        Dot Product (u · d) = <b>{dp:.3f}</b> &nbsp;|&nbsp;
                        ‖u‖ = <b>{nu:.3f}</b>, ‖d‖ = <b>{nd:.3f}</b> &nbsp;|&nbsp;
                        Cosine Similarity = <b style="color:var(--fl-accent-1);">{cos_sim:.4f}</b>
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )
