"""StatViz-matching categorized 6-section sidebar navigation and Student Cheat Sheet."""

from __future__ import annotations

import streamlit as st

from components.state import navigate_to
from config import NAV_ITEMS, THEMES

_LOGO_SVG = (
    "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='white' "
    "stroke-width='2.1' stroke-linecap='round' stroke-linejoin='round'>"
    "<path d='M22 10v6M2 10l10-5 10 5-10 5z'/>"
    "<path d='M6 12v5c3 3 9 3 12 0v-5'/>"
    "</svg>"
)

_BOOK_SVG = (
    "<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' "
    "stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' style='flex-shrink:0;'>"
    "<path d='M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z'/>"
    "<path d='M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z'/>"
    "</svg>"
)


def _logo_header(theme: dict[str, str]) -> str:
    is_light = theme["mode"] == "light"
    brand_lead = "#0F172A" if is_light else "#FFFFFF"
    brand_accent = "#4F46E5" if is_light else "#818CF8"
    badge_bg = "#E0E7FF" if is_light else "rgba(30, 27, 75, 0.85)"
    badge_text = "#4338CA" if is_light else "#A5B4FC"

    return f"""
    <div style="display:flex; align-items:center; justify-content:space-between; height:64px; padding:0 0.25rem; border-bottom:1px solid {theme['border_color']}; margin-bottom:0.65rem;">
        <div style="display:flex; align-items:center; gap:0.68rem;">
            <div style="width:36px; height:36px; border-radius:12px; background:linear-gradient(135deg, #4F46E5, #7C3AED); display:flex; align-items:center; justify-content:center; color:#FFFFFF; box-shadow:0 4px 12px rgba(79,70,229,0.28);">
                {_LOGO_SVG}
            </div>
            <div>
                <div style="display:flex; align-items:center; gap:0.35rem; line-height:1.1;">
                    <span style="font-weight:800; font-size:16px; letter-spacing:-0.4px; color:{brand_lead};">Field<span style="color:{brand_accent};">Lab</span></span>
                    <span style="font-size:10px; font-weight:700; padding:2px 6px; border-radius:6px; background:{badge_bg}; color:{badge_text};">M1</span>
                </div>
                <div style="font-size:10px; font-weight:500; color:{theme['text_muted']}; margin-top:2px;">
                    Linear Algebra Hub
                </div>
            </div>
        </div>
    </div>
    """


def render_sidebar() -> str:
    """Render StatViz-matching categorized 6-section sidebar and return active theme name."""
    theme_name = st.session_state.get("theme_name", list(THEMES.keys())[0])
    theme = THEMES[theme_name]
    show_landing = st.session_state.get("show_landing", True)
    current = st.session_state.get("current_page", NAV_ITEMS[0])

    with st.sidebar:
        st.markdown(_logo_header(theme), unsafe_allow_html=True)

        # Top Primary Home / Overview Button (Solid indigo pill only when Home/Dashboard active)
        home_active = show_landing or (current == "Dashboard")
        if st.button(
            "Home & Overview",
            key="nav_dashboard",
            width="stretch",
            type="primary" if home_active else "secondary",
        ):
            st.session_state["show_landing"] = True
            st.session_state["current_page"] = "Dashboard"
            st.rerun()

        # 4 Categorized Stages containing 6 numbered sections (matching StatViz structure)
        stages = [
            (
                "STAGE 1: ALGEBRAIC STRUCTURES",
                [
                    ("Field Checker", "nav_field_checker", "1. Field Checker  \nVerify 7 axioms & Cayley tables"),
                ],
            ),
            (
                "STAGE 2: MODULAR CRYPTOGRAPHY",
                [
                    ("Secret Message Cipher", "nav_cipher", "2. Secret Message Cipher  \nAffine mod-m & gcd(a,m)=1"),
                ],
            ),
            (
                "STAGE 3: LINEAR ALGEBRA",
                [
                    ("Scalars & Vectors", "nav_vectors", "3. Scalars & Vectors  \nNumPy 2D/3D vector geometry"),
                ],
            ),
            (
                "STAGE 4: THEORY, SYLLABUS & REPORTS",
                [
                    ("Learn Mathematics", "nav_learning", "4. Learn Mathematics  \nField axioms, Crypto & ML"),
                    ("About Project", "nav_about", "5. About Project  \nModule 1 syllabus mapping"),
                    ("Executive Summary Report", "nav_report", "6. Executive Summary Report  \nFull lab audit & HTML export"),
                ],
            ),
        ]

        for stage_title, items in stages:
            st.markdown(f"<div class='fl-stage-label'>{stage_title}</div>", unsafe_allow_html=True)
            for page_key, btn_key, label in items:
                is_active = (not show_landing) and (current == page_key)
                if st.button(
                    label,
                    key=btn_key,
                    width="stretch",
                    type="primary" if is_active else "secondary",
                ):
                    navigate_to(page_key, exit_landing=True)
                    st.rerun()

        # Bottom pinned Student Cheat Sheet box (exact StatViz footer card)
        st.markdown(
            f"""
            <div style="margin-top:0.85rem; padding:0.78rem 0.9rem; border-radius:16px; background:var(--fl-cheatsheet-bg); border:1px solid rgba(99, 102, 241, 0.18);">
                <div style="display:flex; align-items:center; gap:0.42rem; font-size:12px; font-weight:700; color:{theme['accent_primary']}; margin-bottom:0.28rem;">
                    {_BOOK_SVG}
                    <span>Student Cheat Sheet</span>
                </div>
                <div style="font-size:11px; color:var(--fl-cheatsheet-text); line-height:1.52;">
                    • <b>ℤₙ</b> is a field iff <b>n is prime</b><br/>
                    • Affine key valid iff <b>gcd(a, m) = 1</b><br/>
                    • Unit vector: <b>û = v / ‖v‖</b>
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    return st.session_state["theme_name"]
