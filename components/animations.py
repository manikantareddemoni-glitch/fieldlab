"""StatViz-matching page headers, Textbook Note dialog modal, Stage Callouts, and 3D manifold."""

from __future__ import annotations

import html
import numpy as np
import plotly.graph_objects as go
import streamlit as st

from components.state import navigate_to
from config import TEXTBOOK_NOTES


@st.dialog("Textbook Note & Concept Guide", width="large")
def _open_textbook_modal(note_key: str) -> None:
    """Render StatViz-style interactive Textbook Note modal dialog."""
    note = TEXTBOOK_NOTES.get(note_key, TEXTBOOK_NOTES["Dashboard"])
    variables_html = "".join(
        f"<span class='fl-float-chip'>{html.escape(str(v))}</span>"
        for v in note["variables"]  # type: ignore[index]
    )
    takeaways_html = "".join(
        f"<li style='margin-bottom:0.35rem;'>{html.escape(str(item))}</li>"
        for item in note["takeaways"]  # type: ignore[index]
    )

    st.markdown(
        f"""
        <div>
            <span class="fl-badge" style="margin-bottom:0.55rem;">📖 {html.escape(str(note['badge']))}</span>
            <h3 style="margin:0.2rem 0 0.5rem 0; font-size:1.3rem; font-weight:800;">
                {html.escape(str(note['title']))}
            </h3>
            <p style="color:var(--fl-text-secondary); font-size:0.93rem; line-height:1.62; margin-bottom:1rem;">
                {html.escape(str(note['definition']))}
            </p>
            <div style="background:var(--fl-callout-bg); border:1px solid var(--fl-callout-border); border-radius:16px; padding:1rem 1.15rem; margin-bottom:0.95rem;">
                <div class="fl-stat-label" style="color:var(--fl-accent-1); margin-bottom:0.45rem;">CORE MATHEMATICAL FORMULA</div>
                <div class="fl-mono" style="background:var(--fl-card-bg); border:1px solid var(--fl-border); border-radius:12px; padding:0.7rem 0.95rem; font-size:0.92rem; font-weight:700; color:var(--fl-text);">
                    {html.escape(str(note['formula']))}
                </div>
                <div class="fl-float-wrap" style="margin-bottom:0;">
                    {variables_html}
                </div>
            </div>
            <div style="background:var(--fl-amber-bg); border:1px solid var(--fl-amber-border); border-radius:16px; padding:0.9rem 1.1rem; margin-bottom:0.95rem;">
                <div class="fl-stat-label" style="color:var(--fl-amber-text); margin-bottom:0.28rem;">💡 WORKED EXAMPLE</div>
                <div style="font-size:0.88rem; color:var(--fl-amber-text); line-height:1.55;">
                    {html.escape(str(note['example']))}
                </div>
            </div>
            <div style="padding:0.2rem 0.1rem;">
                <div class="fl-stat-label" style="margin-bottom:0.4rem;">KEY VIVA TAKEAWAYS</div>
                <ul style="color:var(--fl-text-secondary); font-size:0.88rem; line-height:1.55; margin:0; padding-left:1.2rem;">
                    {takeaways_html}
                </ul>
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )
    st.markdown("<div style='height:0.65rem;'></div>", unsafe_allow_html=True)
    if st.button("Got it, continue", key=f"modal_close_{note_key}", type="primary", width="stretch"):
        st.rerun()


def build_hero_3d_figure(theme: dict[str, str]) -> go.Figure:
    """Create a crisp interactive 3D mathematical manifold adapted to Light or Dark theme."""
    fig = go.Figure()
    is_light = theme["mode"] == "light"

    grid = np.linspace(-2.6, 2.6, 26)
    gx, gy = np.meshgrid(grid, grid)
    gz = 0.38 * np.sin(gx * 1.15) * np.cos(gy * 1.15) - 1.85
    contour_color = "rgba(79, 70, 229, 0.22)" if is_light else "rgba(148, 163, 184, 0.16)"

    fig.add_trace(
        go.Surface(
            x=gx,
            y=gy,
            z=gz,
            colorscale=[
                [0.0, "#E0E7FF" if is_light else "#1E1B4B"],
                [0.5, theme["accent_secondary"]],
                [1.0, theme["accent_primary"]],
            ],
            opacity=0.38 if is_light else 0.30,
            showscale=False,
            hoverinfo="skip",
            contours=dict(
                x=dict(show=True, color=contour_color, width=1),
                y=dict(show=True, color=contour_color, width=1),
            ),
        )
    )

    oct_pts = np.array(
        [
            [2.75, 0, 0],
            [0, 2.75, 0],
            [-2.75, 0, 0],
            [0, -2.75, 0],
            [0, 0, 2.25],
            [0, 0, -1.75],
        ]
    )
    edges = [
        (0, 1), (1, 2), (2, 3), (3, 0),
        (4, 0), (4, 1), (4, 2), (4, 3),
        (5, 0), (5, 1), (5, 2), (5, 3),
    ]
    wire_color = "rgba(79, 70, 229, 0.30)" if is_light else "rgba(148, 163, 184, 0.28)"
    for i, j in edges:
        fig.add_trace(
            go.Scatter3d(
                x=[oct_pts[i, 0], oct_pts[j, 0]],
                y=[oct_pts[i, 1], oct_pts[j, 1]],
                z=[oct_pts[i, 2], oct_pts[j, 2]],
                mode="lines",
                line=dict(color=wire_color, width=2),
                hoverinfo="skip",
                showlegend=False,
            )
        )

    t = np.linspace(0, 2 * np.pi, 300)
    r_major, r_minor = 1.85, 0.65
    x = (r_major + r_minor * np.cos(5 * t)) * np.cos(3 * t)
    y = (r_major + r_minor * np.cos(5 * t)) * np.sin(3 * t)
    z = r_minor * np.sin(5 * t)

    fig.add_trace(
        go.Scatter3d(
            x=x,
            y=y,
            z=z,
            mode="lines",
            line=dict(
                color=t,
                colorscale=[
                    [0.0, theme["accent_primary"]],
                    [0.5, theme["accent_tertiary"]],
                    [1.0, theme["accent_secondary"]],
                ],
                width=7,
            ),
            hovertemplate="Algebraic Manifold<br>x=%{x:.2f}, y=%{y:.2f}, z=%{z:.2f}<extra></extra>",
            showlegend=False,
        )
    )

    fig.add_trace(
        go.Scatter3d(
            x=oct_pts[:, 0],
            y=oct_pts[:, 1],
            z=oct_pts[:, 2],
            mode="markers",
            marker=dict(
                size=6,
                color=theme["accent_primary"],
                line=dict(color="#FFFFFF", width=1.5),
                opacity=0.95,
            ),
            hovertemplate="Basis Node (%{x}, %{y}, %{z})<extra></extra>",
            showlegend=False,
        )
    )

    fig.update_layout(
        height=230,
        margin=dict(l=0, r=0, t=0, b=0),
        paper_bgcolor="rgba(0,0,0,0)",
        plot_bgcolor="rgba(0,0,0,0)",
        scene=dict(
            bgcolor="rgba(0,0,0,0)",
            xaxis=dict(visible=False),
            yaxis=dict(visible=False),
            zaxis=dict(visible=False),
            camera=dict(eye=dict(x=1.02, y=0.98, z=0.48)),
            dragmode="orbit",
            aspectmode="data",
        ),
    )
    return fig


def render_floating_math_chips() -> None:
    """Render clean mathematical formula pills on a compact row."""
    st.markdown(
        """
        <div class="fl-float-wrap">
            <span class="fl-float-chip">GF(p) = ℤₚ</span>
            <span class="fl-float-chip">E(x) = (ax + b) mod m</span>
            <span class="fl-float-chip">gcd(a, m) = 1</span>
            <span class="fl-float-chip">û = v / ‖v‖</span>
        </div>
        """,
        unsafe_allow_html=True,
    )


def render_section_header(
    badge: str,
    title: str,
    subtitle: str,
    note_label: str = "Textbook Note",
    note_key: str | None = None,
) -> None:
    """Render StatViz-style page title + clickable Textbook Note pill button + subtitle."""
    resolved_key = note_key or st.session_state.get("current_page", "Dashboard")
    title_col, btn_col = st.columns([3.8, 1.1], gap="small", vertical_alignment="center")
    with title_col:
        st.markdown(
            f"""
            <div class="fl-animate-in">
                <h1 style="margin:0; font-size: 1.88rem; line-height: 1.2; font-weight: 800; letter-spacing: -0.025em;">
                    {html.escape(title)}
                </h1>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with btn_col:
        if st.button(f"📖 {note_label}", key="btn_textbook_note", width="content"):
            _open_textbook_modal(resolved_key)

    st.markdown(
        f"""
        <p style="color: var(--fl-text-secondary); margin: 0.2rem 0 0.85rem 0; font-size: 0.94rem;">
            {html.escape(subtitle)}
        </p>
        """,
        unsafe_allow_html=True,
    )


def render_stage_callout(
    stage_label: str,
    explanation: str,
    golden_rule: str,
    next_label: str | None = None,
    next_page: str | None = None,
    btn_key: str = "stage_next",
) -> None:
    """Render StatViz's unified Student Guide Banner (rounded-3xl) with progression CTA."""
    if not st.session_state.get("student_mode", True):
        return

    with st.container(border=True, key="fl_stage_callout", vertical_alignment="center"):
        c_left, c_right = st.columns([3.5, 1.1], gap="medium", vertical_alignment="center")
        with c_left:
            st.markdown(
                f"""
                <div class="fl-callout-inner">
                    <div class="fl-callout-icon">💡</div>
                    <div style="flex:1;">
                        <span class="fl-badge" style="margin-bottom:0.42rem;">{html.escape(stage_label)}</span>
                        <div style="font-size:0.9rem; color:var(--fl-text); line-height:1.52; font-weight:500;">
                            {explanation}
                        </div>
                        <div style="font-size:0.82rem; color:var(--fl-amber); margin-top:0.42rem; font-weight:600;">
                            🏅 {golden_rule}
                        </div>
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with c_right:
            if next_label and next_page:
                if st.button(next_label, key=btn_key, type="primary", width="stretch"):
                    navigate_to(next_page, exit_landing=True)
                    st.rerun()
