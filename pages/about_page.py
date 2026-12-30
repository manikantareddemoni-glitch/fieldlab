"""About Project and Module 1 Syllabus Mapping page for FIELDLAB (StatViz-matching UI)."""

from __future__ import annotations

import html
import streamlit as st

from components.animations import render_section_header, render_stage_callout
from config import (
    APP_FULL_TITLE,
    APP_NAME,
    MODULE_NAME,
    SUBJECT_NAME,
    SYLLABUS_TOPICS,
    TECH_STACK,
)


def render_about_page(theme: dict[str, str]) -> None:
    """Render Section 5: Project metadata, technology stack, and syllabus mapping."""
    render_section_header(
        badge="Stage 4 • Documentation",
        title=f"5. About {APP_NAME}",
        subtitle="Project overview, architecture, technologies, and 6-section Module 1 syllabus coverage.",
        note_label="Textbook Note",
        note_key="About Project",
    )

    render_stage_callout(
        stage_label="STAGE 4: ARCHITECTURE & MODULE 1 SYLLABUS ALIGNMENT",
        explanation=(
            "Review how every theoretical concept in Module 1 maps directly to an interactive engine "
            "backed by deterministic pure-Python arithmetic, NumPy vector operations, and automated pytest checks."
        ),
        golden_rule="Next Step: Open Section 6 (Executive Summary Report) to view your live lab summary and download a printable HTML/Markdown report.",
        next_label="Step 6: Executive Report →",
        next_page="Executive Summary Report",
        btn_key="about_next_step6",
    )

    st.markdown(
        f"""
        <div class="fl-hero-card" style="margin-bottom:1.25rem;">
            <span class="fl-badge">College Field Lab Project</span>
            <h2 style="margin:0.65rem 0 0.25rem 0;"><span class="fl-gradient-text">{html.escape(APP_NAME)}</span></h2>
            <p style="font-size:1.03rem; margin:0 0 1rem 0; color:var(--fl-text);">
                <b>{html.escape(APP_FULL_TITLE)}</b>
            </p>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:0.85rem;">
                <div class="fl-card" style="margin:0;">
                    <div class="fl-stat-label">Subject</div>
                    <div style="font-weight:700; margin-top:0.3rem;">{html.escape(SUBJECT_NAME)}</div>
                </div>
                <div class="fl-card" style="margin:0;">
                    <div class="fl-stat-label">Academic Module</div>
                    <div style="font-weight:700; margin-top:0.3rem;">{html.escape(MODULE_NAME)}</div>
                </div>
                <div class="fl-card" style="margin:0;">
                    <div class="fl-stat-label">Core Stack</div>
                    <div style="font-weight:700; margin-top:0.3rem;">{", ".join(TECH_STACK)}</div>
                </div>
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    st.markdown("### 6-Section Syllabus & Feature Mapping")
    cols = st.columns(2, gap="medium")
    for idx, item in enumerate(SYLLABUS_TOPICS):
        with cols[idx % 2]:
            st.markdown(
                f"""
                <div class="fl-card">
                    <span class="fl-badge">{html.escape(item['feature'])}</span>
                    <h4 style="margin:0.65rem 0 0.35rem 0;">{html.escape(item['topic'])}</h4>
                    <p style="color:var(--fl-text-secondary); font-size:0.88rem; line-height:1.55; margin:0;">
                        {html.escape(item['description'])}
                    </p>
                </div>
                """,
                unsafe_allow_html=True,
            )

    st.markdown("### Mathematical Rigor & Verification Guarantees")
    st.markdown(
        """
        <div class="fl-card-lg">
            <ul style="color:var(--fl-text-secondary); font-size:0.92rem; line-height:1.78; margin:0; padding-left:1.2rem;">
                <li><b style="color:var(--fl-text);">True Modular Computation:</b> Every axiom in ℤ<sub>n</sub> is verified programmatically in <code>field_checker.py</code> and <code>gf_math.py</code> without hardcoded fake verdicts.</li>
                <li><b style="color:var(--fl-text);">Extended Euclidean Algorithm:</b> Modular inverses <code>a⁻¹ mod m</code> are solved directly via Extended Euclid and validated with <code>gcd(a, m) = 1</code>.</li>
                <li><b style="color:var(--fl-text);">NumPy Linear Algebra:</b> All vector sums, scalar multiplications, dot products, norms, and normalizations use <code>numpy</code> with explicit zero-vector protection.</li>
                <li><b style="color:var(--fl-text);">Automated Testing:</b> Verified by a <code>pytest</code> suite in <code>tests/test_fieldlab.py</code> and UI smoke tests in <code>tests/test_ui_smoke.py</code>.</li>
            </ul>
        </div>
        """,
        unsafe_allow_html=True,
    )
