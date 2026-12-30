"""Main Streamlit entry point for FIELDLAB with StatViz-matching sticky header and 6 sections."""

from __future__ import annotations

import html
import streamlit as st

from components.dashboard import render_dashboard, render_landing_page
from components.sidebar import render_sidebar
from components.state import init_session_state, navigate_to
from components.styles import inject_global_styles
from config import APP_FULL_TITLE, APP_NAME, THEMES

st.set_page_config(
    page_title=f"{APP_NAME} — {APP_FULL_TITLE}",
    page_icon="◈",
    layout="wide",
    initial_sidebar_state="expanded",
)


def _active_context_badge(show_landing: bool, current_page: str) -> str:
    """Return live parameter pill matching StatViz's top-bar context chip."""
    if show_landing or current_page == "Dashboard":
        return "Module 1 • 6 Interactive Sections"
    if current_page == "Field Checker":
        n = int(st.session_state.get("fc_modulus", 5))
        return f"Analyzing: ℤ_{n}"
    if current_page == "Secret Message Cipher":
        a = int(st.session_state.get("cipher_key_a", 5))
        b = int(st.session_state.get("cipher_key_b", 8))
        return f"Keys: a={a}, b={b}"
    if current_page == "Scalars & Vectors":
        dim = st.session_state.get("vec_dim_choice", "3D (ℝ³)")
        return f"Space: {dim}"
    if current_page == "Executive Summary Report":
        ops = len(st.session_state.get("activity_log", []))
        return f"Session Ops: {ops}"
    return "Engine: Python + NumPy"


def _render_top_bar(theme: dict[str, str]) -> None:
    """Render StatViz-style sticky glassmorphic 64px top workspace header bar."""
    show_landing = st.session_state.get("show_landing", True)
    current_page = st.session_state.get("current_page", "Dashboard")
    active_label = "Home & Overview" if show_landing else current_page
    student_on = st.session_state.get("student_mode", True)
    is_light = theme["mode"] == "light"
    context_chip = _active_context_badge(show_landing, current_page)
    module_color = "#4338CA" if is_light else "#A5B4FC"

    with st.container(border=True, key="fl_topbar_bar", vertical_alignment="center"):
        t_left, t_mid, t_right1, t_right2, t_right3 = st.columns(
            [2.4, 0.7, 1.05, 0.85, 0.36],
            gap="small",
            vertical_alignment="center",
        )
        with t_left:
            st.markdown(
                f"""
                <div style="display:flex; align-items:center; gap:0.9rem; flex-wrap:wrap;">
                    <div style="line-height:1.15;">
                        <div style="font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--fl-muted);">
                            ACTIVE WORKSPACE
                        </div>
                        <div style="font-size:14px; font-weight:600; color:{module_color};">
                            {html.escape(active_label)}
                        </div>
                    </div>
                    <span class="fl-context-chip">{html.escape(context_chip)}</span>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with t_mid:
            st.empty()
        with t_right1:
            mode_label = "🎓 Student Mode: ON" if student_on else "🎓 Student Mode: OFF"
            if st.button(
                mode_label,
                key="topbar_student_mode",
                type="primary" if student_on else "secondary",
                width="stretch",
            ):
                st.session_state["student_mode"] = not student_on
                st.rerun()
        with t_right2:
            if st.button(
                "📄 Lab Report",
                key="topbar_quick_report",
                width="stretch",
                help="Jump to Section 6: Executive Summary Report",
            ):
                navigate_to("Executive Summary Report", exit_landing=True)
                st.rerun()
        with t_right3:
            theme_btn = "☾" if is_light else "☀"
            if st.button(
                theme_btn,
                key="topbar_theme_toggle",
                help="Switch StatViz Light / Dark Theme",
                width="stretch",
            ):
                keys = list(THEMES.keys())
                next_theme = keys[1] if st.session_state["theme_name"] == keys[0] else keys[0]
                st.session_state["theme_name"] = next_theme
                st.rerun()


def _render_active_page(page_name: str, theme: dict[str, str]) -> None:
    if page_name == "Dashboard":
        render_dashboard(theme)
    elif page_name == "Field Checker":
        from pages.field_checker_page import render_field_checker_page

        render_field_checker_page(theme)
    elif page_name == "Secret Message Cipher":
        from pages.cipher_page import render_cipher_page

        render_cipher_page(theme)
    elif page_name == "Scalars & Vectors":
        from pages.vectors_page import render_vectors_page

        render_vectors_page(theme)
    elif page_name == "Learn Mathematics":
        from pages.learning_page import render_learning_page

        render_learning_page(theme)
    elif page_name == "About Project":
        from pages.about_page import render_about_page

        render_about_page(theme)
    elif page_name == "Executive Summary Report":
        from pages.report_page import render_report_page

        render_report_page(theme)
    else:
        render_dashboard(theme)


def main() -> None:
    init_session_state()
    theme_name = render_sidebar()
    theme = THEMES[theme_name]
    inject_global_styles(theme)
    _render_top_bar(theme)

    if st.session_state.get("show_landing", True):
        render_landing_page(theme)
    else:
        _render_active_page(st.session_state.get("current_page", "Dashboard"), theme)


if __name__ == "__main__":
    main()
