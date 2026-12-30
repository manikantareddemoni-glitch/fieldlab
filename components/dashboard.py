"""StatViz-matching Home / Landing view, 4-Stage Roadmap, and 6-Section Dashboard."""

from __future__ import annotations

import html
import streamlit as st

from components.animations import (
    build_hero_3d_figure,
    render_floating_math_chips,
    render_section_header,
    render_stage_callout,
)
from components.state import navigate_to
from config import APP_FULL_TITLE, APP_NAME, MODULE_NAME


def render_landing_page(theme: dict[str, str]) -> None:
    """Render StatViz-matching Home Hero + Active Bar + Showcase + KPIs + 4-Stage Roadmap."""
    is_light = theme["mode"] == "light"
    active_bar_bg = "rgba(255, 255, 255, 0.92)" if is_light else "rgba(15, 23, 42, 0.92)"
    active_bar_border = "#6EE7B7" if is_light else "rgba(6, 95, 70, 0.85)"
    n_active = int(st.session_state.get("fc_modulus", 5))
    ops_count = len(st.session_state.get("activity_log", []))

    # 1. Hero Banner (StatViz rounded-3xl shadow-lg gradient hero + active emerald status strip)
    st.markdown(
        f"""
        <div class="fl-hero-card" style="margin-bottom: 1.25rem;">
            <span class="fl-badge">🎓 {html.escape(MODULE_NAME.upper())}</span>
            <h1 style="font-size: 2.75rem; line-height: 1.08; margin: 0.78rem 0 0.65rem 0; font-weight: 800; letter-spacing: -0.03em;">
                Explore the Mathematics Behind <span class="fl-gradient-text">Security.</span>
            </h1>
            <p style="color: var(--fl-text-secondary); font-size: 1rem; line-height: 1.62; max-width: 780px; margin-bottom: 1.15rem;">
                Welcome to <b style="color:var(--fl-text);">{html.escape(APP_NAME)}</b> ({html.escape(APP_FULL_TITLE)}).
                Verify finite field axioms over <b style="color:var(--fl-text);">ℤ<sub>n</sub></b>,
                encrypt messages with invertible <b style="color:var(--fl-text);">Affine Ciphers</b>,
                visualize <b style="color:var(--fl-text);">2D &amp; 3D NumPy Vectors</b>, and export executive reports.
            </p>
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; padding:0.78rem 1rem; border-radius:16px; background:{active_bar_bg}; border:1px solid {active_bar_border};">
                <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
                    <span class="fl-pill-pass">✓ ENGINES READY</span>
                    <span style="font-size:0.86rem; font-weight:600; color:var(--fl-text);">
                        Active Modulus: ℤ<sub>{n_active}</sub> &bull; 6 Interactive Lab Sections &bull; {ops_count} Session Ops
                    </span>
                </div>
                <span class="fl-mono" style="font-size:11px; color:var(--fl-muted);">Python + NumPy + Plotly</span>
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    # 2. Balanced 2-Column Showcase (Quick Launch + 3D Manifold)
    col_left, col_right = st.columns([1.06, 1.0], gap="large")

    with col_left:
        with st.container(border=True, height=312):
            st.markdown(
                """
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
                    <span class="fl-stat-label">Quick Launch &amp; Core Equations</span>
                    <span class="fl-pill-pass">LIVE WORKSPACE</span>
                </div>
                <p style="color: var(--fl-text-secondary); font-size: 0.89rem; line-height: 1.55; margin-bottom: 0.25rem;">
                    Open the 6-section laboratory dashboard or dive straight into Stage 1 to verify modular field
                    axioms, Cayley tables, and multiplicative inverses over ℤ<sub>n</sub>.
                </p>
                """,
                unsafe_allow_html=True,
            )
            render_floating_math_chips()
            st.markdown("<div style='height:0.5rem;'></div>", unsafe_allow_html=True)
            b1, b2 = st.columns(2, gap="small")
            with b1:
                if st.button("Get Started  →", key="landing_get_started", type="primary", width="stretch"):
                    navigate_to("Dashboard", exit_landing=True)
                    st.rerun()
            with b2:
                if st.button("1. Field Checker", key="landing_explore_modules", width="stretch"):
                    navigate_to("Field Checker", exit_landing=True)
                    st.rerun()
            b3, b4 = st.columns(2, gap="small")
            with b3:
                if st.button("2. Cipher Engine", key="landing_goto_cipher", width="stretch"):
                    navigate_to("Secret Message Cipher", exit_landing=True)
                    st.rerun()
            with b4:
                if st.button("6. Executive Report", key="landing_goto_report", width="stretch"):
                    navigate_to("Executive Summary Report", exit_landing=True)
                    st.rerun()

    with col_right:
        with st.container(border=True, height=312):
            st.markdown(
                """
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.15rem;">
                    <span class="fl-stat-label">Interactive 3D Geometric Manifold</span>
                    <span class="fl-badge">ORBITAL VIEW</span>
                </div>
                """,
                unsafe_allow_html=True,
            )
            fig = build_hero_3d_figure(theme)
            st.plotly_chart(fig, width="stretch", config={"displayModeBar": False})

    st.markdown("<div style='height: 0.35rem;'></div>", unsafe_allow_html=True)

    # 3. 4-Column StatViz KPI Strip
    stat_cols = st.columns(4, gap="medium")
    stats = [
        ("LAB SECTIONS", "6", "⊞", "4 Stages • Full Curriculum", "#4F46E5"),
        ("FIELD AXIOMS", "7", "ℤ", "Cayley & Inverse Proofs", "#7C3AED"),
        ("CIPHER ALPHABETS", "29 / 26", "🔑", "gcd(a, m) = 1 Verified", "#10B981"),
        ("VECTOR ENGINE", "ℝ² / ℝ³", "↗", "NumPy + 3D Plotly Plots", "#06B6D4"),
    ]
    for col, (label, value, icon, sub, val_color) in zip(stat_cols, stats):
        with col:
            st.markdown(
                f"""
                <div class="fl-card" style="margin-bottom:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span class="fl-stat-label">{label}</span>
                        <span class="fl-icon-circle">{icon}</span>
                    </div>
                    <div class="fl-stat-value" style="color:{val_color};">{value}</div>
                    <div style="font-size:0.78rem; color:var(--fl-muted); margin-top:0.25rem;">{sub}</div>
                </div>
                """,
                unsafe_allow_html=True,
            )

    # 4. StatViz 4-Stage Learning Roadmap (Color-coded badges: 1 Emerald, 2 Indigo, 3 Amber, 4 Violet)
    st.markdown(
        """
        <div class="fl-roadmap-shell">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
                <div>
                    <h3 style="margin:0; font-size:1.18rem; font-weight:800;">4-Stage Mathematical Workflow (6 Sections)</h3>
                    <div style="font-size:0.84rem; color:var(--fl-text-secondary); margin-top:0.15rem;">
                        Follow the structured StatViz pipeline from finite field axioms to executive report export.
                    </div>
                </div>
                <span class="fl-badge">MODULE 1 ROADMAP</span>
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    stage_cards = [
        (
            "1",
            "#10B981",
            "rgba(16, 185, 129, 0.14)",
            "Stage 1: Algebraic Structures",
            "1. Field Checker — Test all 7 axioms over ℤₙ, inspect Cayley tables, and spot zero divisors.",
            "Field Checker",
            "Open Section 1 →",
        ),
        (
            "2",
            "#4F46E5",
            "rgba(79, 70, 229, 0.14)",
            "Stage 2: Modular Crypto",
            "2. Secret Message Cipher — Encrypt and decrypt via E(x) = (ax + b) mod m with Extended Euclid.",
            "Secret Message Cipher",
            "Open Section 2 →",
        ),
        (
            "3",
            "#D97706",
            "rgba(245, 158, 11, 0.16)",
            "Stage 3: Linear Algebra",
            "3. Scalars & Vectors — Compute sums, norms, dot products, and unit vectors in 2D/3D Plotly.",
            "Scalars & Vectors",
            "Open Section 3 →",
        ),
        (
            "4",
            "#7C3AED",
            "rgba(124, 58, 237, 0.14)",
            "Stage 4: Theory & Reports",
            "4. Learn Math • 5. About Project • 6. Executive Summary Report with HTML & Markdown export.",
            "Executive Summary Report",
            "Open Section 6 →",
        ),
    ]
    r_cols = st.columns(4, gap="medium")
    for col, (num, badge_fg, badge_bg, title, desc, target, btn_txt) in zip(r_cols, stage_cards):
        with col:
            with st.container(border=True):
                st.markdown(
                    f"""
                    <div style="min-height:132px;">
                        <div style="width:32px; height:32px; border-radius:10px; background:{badge_bg}; color:{badge_fg}; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.92rem; margin-bottom:0.65rem;">
                            {num}
                        </div>
                        <div style="font-weight:700; font-size:0.94rem; color:var(--fl-text); margin-bottom:0.32rem;">
                            {html.escape(title)}
                        </div>
                        <div style="font-size:0.8rem; color:var(--fl-text-secondary); line-height:1.48;">
                            {html.escape(desc)}
                        </div>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )
                if st.button(btn_txt, key=f"roadmap_btn_{num}", width="stretch"):
                    navigate_to(target, exit_landing=True)
                    st.rerun()


def render_dashboard(theme: dict[str, str]) -> None:
    """Render the StatViz-matching 6-Section Laboratory Dashboard Overview."""
    render_section_header(
        badge="Command Center",
        title="Laboratory Dashboard Overview",
        subtitle=f"{APP_FULL_TITLE} — {MODULE_NAME} (All 6 Interactive Sections).",
        note_label="Textbook Note",
        note_key="Dashboard",
    )

    render_stage_callout(
        stage_label="WORKSPACE OVERVIEW: 6-SECTION FINITE FIELD & LINEAR ALGEBRA LAB",
        explanation=(
            "Start with <b>1. Field Checker</b> to prove when modular sets form fields, apply modular "
            "inverses in <b>2. Secret Message Cipher</b>, visualize geometry in <b>3. Scalars &amp; Vectors</b>, "
            "and compile your audit in <b>6. Executive Summary Report</b>."
        ),
        golden_rule="Viva Tip: ℤₙ is a field iff n is prime, and an Affine key 'a' is invertible mod m iff gcd(a, m) = 1.",
        next_label="Step 1: Field Checker →",
        next_page="Field Checker",
        btn_key="dash_next_step1",
    )

    # All 6 Sections in a balanced 3 x 2 Grid
    cards = [
        (
            "1. Field Checker",
            "STAGE 1",
            "ℤₙ",
            "Verify all 7 field axioms, inspect Cayley addition/multiplication tables, and detect zero divisors.",
            "Open Section 1 →",
            "Field Checker",
        ),
        (
            "2. Secret Message Cipher",
            "STAGE 2",
            "🔑",
            "Encrypt and decrypt text over 29- or 26-symbol alphabets using Extended Euclid gcd(a, m) = 1 checks.",
            "Open Section 2 →",
            "Secret Message Cipher",
        ),
        (
            "3. Scalars & Vectors",
            "STAGE 3",
            "↗",
            "Compute sums, scalar scaling, dot products, norms, and unit vectors with 2D/3D Plotly arrows.",
            "Open Section 3 →",
            "Scalars & Vectors",
        ),
        (
            "4. Learn Mathematics",
            "STAGE 4",
            "📖",
            "Explore interactive theory cards on Fields, Axioms, Scalars vs Vectors, Cryptography, and ML.",
            "Open Section 4 →",
            "Learn Mathematics",
        ),
        (
            "5. About Project",
            "STAGE 4",
            "◎",
            "Review project architecture, pure Python & NumPy guarantees, and Module 1 syllabus mapping.",
            "Open Section 5 →",
            "About Project",
        ),
        (
            "6. Executive Summary Report",
            "STAGE 4",
            "📄",
            "Inspect live cross-module verdicts, viva readiness checklist, and export HTML or Markdown reports.",
            "Open Section 6 →",
            "Executive Summary Report",
        ),
    ]

    for row_start in (0, 3):
        row_cols = st.columns(3, gap="medium")
        for col, (title, tag, icon, desc, btn_text, target) in zip(row_cols, cards[row_start : row_start + 3]):
            with col:
                with st.container(border=True):
                    st.markdown(
                        f"""
                        <div style="min-height: 142px;">
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <span class="fl-badge">{tag}</span>
                                <span class="fl-icon-circle">{icon}</span>
                            </div>
                            <h4 style="margin: 0.7rem 0 0.35rem 0; font-size:1.03rem;">{html.escape(title)}</h4>
                            <p style="font-size: 0.84rem; color: var(--fl-text-secondary); line-height: 1.5; margin: 0;">
                                {html.escape(desc)}
                            </p>
                        </div>
                        """,
                        unsafe_allow_html=True,
                    )
                    if st.button(btn_text, key=f"dash_btn_{target}", width="stretch"):
                        navigate_to(target, exit_landing=True)
                        st.rerun()

    st.markdown("<div style='height: 0.55rem;'></div>", unsafe_allow_html=True)

    left_col, right_col = st.columns([1.45, 1.0], gap="large")
    with left_col:
        st.markdown("#### Recent Mathematical Activities")
        activities = st.session_state.get("activity_log", [])
        if not activities:
            st.markdown(
                """
                <div class="fl-card">
                    <div style="color: var(--fl-text-secondary); font-size: 0.9rem; line-height:1.55;">
                        No calculations recorded yet in this session. Run a verification in <b>1. Field Checker</b>,
                        encrypt text in <b>2. Secret Message Cipher</b>, or analyze vectors in <b>3. Scalars &amp; Vectors</b>.
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )
        else:
            for item in activities[:6]:
                st.markdown(
                    f"""
                    <div class="fl-card" style="padding: 0.88rem 1.15rem; margin-bottom: 0.55rem;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <span class="fl-badge">{html.escape(item['module'])}</span>
                            <span class="fl-mono" style="font-size:0.76rem; color:var(--fl-muted);">{html.escape(item['time'])}</span>
                        </div>
                        <div style="font-weight:600; margin-top:0.38rem; font-size:0.92rem;">{html.escape(item['action'])}</div>
                        <div style="color:var(--fl-text-secondary); font-size:0.82rem; margin-top:0.15rem;">{html.escape(item['detail'])}</div>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )

    with right_col:
        st.markdown("#### Core Mathematical Guarantees")
        with st.container(border=True):
            st.markdown(
                """
                <ul style="color: var(--fl-text-secondary); font-size: 0.86rem; line-height: 1.85; padding-left: 1.1rem; margin: 0 0 0.85rem 0;">
                    <li><b style="color:var(--fl-text);">Exact Field Axioms:</b> Verified directly over ℤ<sub>n</sub></li>
                    <li><b style="color:var(--fl-text);">Extended Euclid:</b> Computes exact a⁻¹ mod m</li>
                    <li><b style="color:var(--fl-text);">Composite Guard:</b> Validates gcd(a, m) = 1</li>
                    <li><b style="color:var(--fl-text);">NumPy Geometry:</b> Zero-vector safe normalization</li>
                    <li><b style="color:var(--fl-text);">Executive Export:</b> Printable HTML &amp; MD summary</li>
                </ul>
                """,
                unsafe_allow_html=True,
            )
            if st.button("Open 6. Executive Summary Report →", key="dash_about_btn", type="primary", width="stretch"):
                navigate_to("Executive Summary Report", exit_landing=True)
                st.rerun()
