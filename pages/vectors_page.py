"""Interactive Scalars & Vectors Explorer powered by NumPy and Plotly 2D/3D (StatViz UI)."""

from __future__ import annotations

import numpy as np
import plotly.graph_objects as go
import streamlit as st

from components.animations import render_section_header, render_stage_callout
from components.state import log_activity
from vector_operations import VectorAnalysisResult, analyze_vectors


def _fmt_vec(v: np.ndarray) -> str:
    return "(" + ", ".join(f"{x:.3f}".rstrip("0").rstrip(".") or "0" for x in v) + ")"


def _build_2d_vector_plot(
    vectors_to_plot: list[tuple[str, np.ndarray, str]],
    theme: dict[str, str],
) -> go.Figure:
    fig = go.Figure()

    all_coords = [np.zeros(2)] + [v[:2] for _, v, _ in vectors_to_plot]
    stacked = np.vstack(all_coords)
    min_x, max_x = float(np.min(stacked[:, 0])), float(np.max(stacked[:, 0]))
    min_y, max_y = float(np.min(stacked[:, 1])), float(np.max(stacked[:, 1]))
    span = max(max_x - min_x, max_y - min_y, 2.0)
    pad = span * 0.22
    cx, cy = (min_x + max_x) / 2.0, (min_y + max_y) / 2.0
    half = span / 2.0 + pad
    zero_line_col = "rgba(100, 116, 139, 0.45)" if theme["mode"] == "light" else "rgba(148, 163, 184, 0.45)"

    annotations = []
    for name, vec, color in vectors_to_plot:
        x, y = float(vec[0]), float(vec[1])
        fig.add_trace(
            go.Scatter(
                x=[0.0, x],
                y=[0.0, y],
                mode="lines+markers",
                name=f"{name} {_fmt_vec(vec)}",
                line=dict(color=color, width=3.5),
                marker=dict(size=[4, 7], color=color),
                hovertemplate=f"<b>{name}</b><br>x = %{{x:.3f}}<br>y = %{{y:.3f}}<extra></extra>",
            )
        )
        if np.hypot(x, y) > 1e-9:
            annotations.append(
                dict(
                    x=x,
                    y=y,
                    ax=0,
                    ay=0,
                    xref="x",
                    yref="y",
                    axref="x",
                    ayref="y",
                    showarrow=True,
                    arrowhead=3,
                    arrowsize=1.25,
                    arrowwidth=2.5,
                    arrowcolor=color,
                )
            )

    fig.update_layout(
        height=440,
        paper_bgcolor="rgba(0,0,0,0)",
        plot_bgcolor=theme["plot_bg"],
        font=dict(color=theme["text_primary"]),
        legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="left", x=0),
        margin=dict(l=20, r=20, t=40, b=20),
        annotations=annotations,
        transition=dict(duration=450, easing="cubic-in-out"),
        xaxis=dict(
            range=[cx - half, cx + half],
            zeroline=True,
            zerolinecolor=zero_line_col,
            gridcolor=theme["plot_grid"],
            title="X Axis",
            scaleanchor="y",
            scaleratio=1,
        ),
        yaxis=dict(
            range=[cy - half, cy + half],
            zeroline=True,
            zerolinecolor=zero_line_col,
            gridcolor=theme["plot_grid"],
            title="Y Axis",
        ),
    )
    return fig


def _build_3d_vector_plot(
    vectors_to_plot: list[tuple[str, np.ndarray, str]],
    theme: dict[str, str],
) -> go.Figure:
    fig = go.Figure()

    all_coords = [np.zeros(3)] + [v[:3] for _, v, _ in vectors_to_plot]
    stacked = np.vstack(all_coords)
    max_abs = max(float(np.max(np.abs(stacked))), 1.0) * 1.15

    for name, vec, color in vectors_to_plot:
        x, y, z = float(vec[0]), float(vec[1]), float(vec[2])
        fig.add_trace(
            go.Scatter3d(
                x=[0.0, x],
                y=[0.0, y],
                z=[0.0, z],
                mode="lines+markers",
                name=f"{name} {_fmt_vec(vec)}",
                line=dict(color=color, width=7),
                marker=dict(size=[3.5, 4.5], color=color),
                hovertemplate=(
                    f"<b>{name}</b><br>x=%{{x:.3f}}<br>y=%{{y:.3f}}<br>z=%{{z:.3f}}<extra></extra>"
                ),
            )
        )
        mag = float(np.linalg.norm(vec))
        if mag > 1e-9:
            u_vec = vec / mag
            cone_scale = max(0.35, min(0.75, mag * 0.18))
            fig.add_trace(
                go.Cone(
                    x=[x],
                    y=[y],
                    z=[z],
                    u=[float(u_vec[0]) * cone_scale],
                    v=[float(u_vec[1]) * cone_scale],
                    w=[float(u_vec[2]) * cone_scale],
                    anchor="tip",
                    sizemode="absolute",
                    sizeref=cone_scale,
                    colorscale=[[0, color], [1, color]],
                    showscale=False,
                    hoverinfo="skip",
                    showlegend=False,
                )
            )

    fig.update_layout(
        height=460,
        paper_bgcolor="rgba(0,0,0,0)",
        font=dict(color=theme["text_primary"]),
        legend=dict(orientation="h", yanchor="bottom", y=1.01, xanchor="left", x=0),
        margin=dict(l=0, r=0, t=30, b=0),
        transition=dict(duration=450, easing="cubic-in-out"),
        scene=dict(
            bgcolor=theme["plot_bg"],
            xaxis=dict(range=[-max_abs, max_abs], title="X", gridcolor=theme["plot_grid"]),
            yaxis=dict(range=[-max_abs, max_abs], title="Y", gridcolor=theme["plot_grid"]),
            zaxis=dict(range=[-max_abs, max_abs], title="Z", gridcolor=theme["plot_grid"]),
            aspectmode="cube",
            camera=dict(eye=dict(x=1.22, y=1.22, z=0.92)),
        ),
    )
    return fig


def render_vectors_page(theme: dict[str, str]) -> None:
    """Render Section 3: Interactive Scalars & Vectors Explorer."""
    h_left, h_right = st.columns([2.2, 1.0], gap="medium", vertical_alignment="center")
    with h_left:
        render_section_header(
            badge="Stage 3 • NumPy Linear Algebra",
            title="3. Scalars & Vectors Explorer",
            subtitle="Compute vector algebra in ℝ² and ℝ³ using NumPy with interactive Plotly arrow plots.",
            note_label="Textbook Note",
            note_key="Scalars & Vectors",
        )
    with h_right:
        dim_choice = st.radio(
            "VECTOR SPACE DIMENSION",
            options=["3D (ℝ³)", "2D (ℝ²)"],
            horizontal=True,
            key="vec_dim_choice",
        )
    is_3d = dim_choice.startswith("3D")

    render_stage_callout(
        stage_label="STAGE 3: SCALARS, VECTORS & INNER PRODUCT GEOMETRY",
        explanation=(
            "Scalars scale a vector's magnitude (and flip its direction when negative), while vector addition "
            "combines displacements tip-to-tail. The dot product <code>A · B</code> reveals alignment and angle."
        ),
        golden_rule="Exam Golden Rule: Unit normalization û = v / ‖v‖ requires ‖v‖ > 0; the zero vector (0, 0, 0) has no direction and cannot be normalized!",
        next_label="Step 4: Learn Math →",
        next_page="Learn Mathematics",
        btn_key="vec_next_step4",
    )

    ctrl_col, plot_col = st.columns([0.95, 1.45], gap="large")

    with ctrl_col:
        with st.container(border=True):
            st.markdown("<div class='fl-stat-label' style='margin-bottom:0.4rem;'>Space &amp; Scalar Controls</div>", unsafe_allow_html=True)
            scalar = st.number_input("Scalar Multiplier (k)", value=float(st.session_state.get("vec_scalar", 2.0)), step=0.5, format="%.2f", key="vec_scalar")

            st.markdown("<div class='fl-stat-label' style='margin:0.6rem 0 0.2rem 0;'>Vector A</div>", unsafe_allow_html=True)
            a_cols = st.columns(3 if is_3d else 2)
            ax = a_cols[0].number_input("Aₓ", value=float(st.session_state.get("vec_ax", 3.0)), step=0.5, key="vec_ax")
            ay = a_cols[1].number_input("Aᵧ", value=float(st.session_state.get("vec_ay", 4.0)), step=0.5, key="vec_ay")
            vec_a = [ax, ay, a_cols[2].number_input("A_z", value=float(st.session_state.get("vec_az", 2.0)), step=0.5, key="vec_az")] if is_3d else [ax, ay]

            st.markdown("<div class='fl-stat-label' style='margin:0.6rem 0 0.2rem 0;'>Vector B</div>", unsafe_allow_html=True)
            b_cols = st.columns(3 if is_3d else 2)
            bx = b_cols[0].number_input("Bₓ", value=float(st.session_state.get("vec_bx", 1.0)), step=0.5, key="vec_bx")
            by = b_cols[1].number_input("Bᵧ", value=float(st.session_state.get("vec_by", -2.0)), step=0.5, key="vec_by")
            vec_b = [bx, by, b_cols[2].number_input("B_z", value=float(st.session_state.get("vec_bz", 3.0)), step=0.5, key="vec_bz")] if is_3d else [bx, by]

            overlay_options = st.multiselect(
                "Visible Vector Arrows",
                options=["Vector A", "Vector B", "A + B", "A - B", "k · A", "Unit Vector Â"],
                default=["Vector A", "Vector B", "A + B", "k · A"],
            )

    analysis: VectorAnalysisResult = analyze_vectors(vec_a, vec_b, scalar=float(scalar))
    st.session_state["vec_last_analysis"] = analysis
    log_activity(
        "Scalars & Vectors",
        f"Computed {analysis.dimension}D vector algebra (k={scalar:.2f})",
        f"A={_fmt_vec(analysis.vector_a)}, B={_fmt_vec(analysis.vector_b)}, A·B={analysis.dot_product:.3f}",
    )

    palette_map = {
        "Vector A": (analysis.vector_a, theme["accent_primary"]),
        "Vector B": (analysis.vector_b, theme["accent_secondary"]),
        "A + B": (analysis.addition, "#10B981"),
        "A - B": (analysis.subtraction, "#F59E0B"),
        "k · A": (analysis.scaled_a, theme["accent_tertiary"]),
    }
    if analysis.norm_a.unit_vector is not None:
        palette_map["Unit Vector Â"] = (analysis.norm_a.unit_vector, "#EC4899")

    vectors_to_plot = [
        (label, palette_map[label][0], palette_map[label][1])
        for label in overlay_options
        if label in palette_map
    ]

    with plot_col:
        with st.container(border=True):
            st.markdown(
                f"""
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.3rem;">
                    <span class="fl-stat-label">INTERACTIVE {'3D' if is_3d else '2D'} VECTOR SPACE</span>
                    <span class="fl-pill-pass">NUMPY ENGINE</span>
                </div>
                """,
                unsafe_allow_html=True,
            )
            if not vectors_to_plot:
                st.warning("Select at least one vector in the control panel to render the geometric plot.")
            else:
                fig = (
                    _build_3d_vector_plot(vectors_to_plot, theme)
                    if is_3d
                    else _build_2d_vector_plot(vectors_to_plot, theme)
                )
                st.plotly_chart(fig, width="stretch")

    st.markdown("### NumPy Calculation Results")
    r1, r2, r3 = st.columns(3, gap="medium")
    with r1:
        st.markdown(
            f"""
            <div class="fl-card" style="min-height:142px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">VECTOR ADDITION (A + B)</span>
                    <span class="fl-icon-circle">+</span>
                </div>
                <div class="fl-stat-value fl-mono" style="font-size:1.25rem; margin-top:0.4rem;">{_fmt_vec(analysis.addition)}</div>
                <p style="color:var(--fl-text-secondary); font-size:0.81rem; margin:0.4rem 0 0 0;">
                    Component-wise sum representing tip-to-tail displacement.
                </p>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with r2:
        st.markdown(
            f"""
            <div class="fl-card" style="min-height:142px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">VECTOR SUBTRACTION (A - B)</span>
                    <span class="fl-icon-circle">−</span>
                </div>
                <div class="fl-stat-value fl-mono" style="font-size:1.25rem; margin-top:0.4rem;">{_fmt_vec(analysis.subtraction)}</div>
                <p style="color:var(--fl-text-secondary); font-size:0.81rem; margin:0.4rem 0 0 0;">
                    Directed difference vector pointing from the tip of B to A.
                </p>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with r3:
        st.markdown(
            f"""
            <div class="fl-card" style="min-height:142px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">SCALAR MULTIPLY ({scalar:g} · A)</span>
                    <span class="fl-icon-circle">k</span>
                </div>
                <div class="fl-stat-value fl-mono" style="font-size:1.25rem; margin-top:0.4rem;">{_fmt_vec(analysis.scaled_a)}</div>
                <p style="color:var(--fl-text-secondary); font-size:0.81rem; margin:0.4rem 0 0 0;">
                    Scales length by |k|; negative k reverses the vector's direction.
                </p>
            </div>
            """,
            unsafe_allow_html=True,
        )

    r4, r5, r6 = st.columns(3, gap="medium")
    with r4:
        angle_txt = f"{analysis.angle_degrees:.2f}°" if analysis.angle_degrees is not None else "Undefined"
        st.markdown(
            f"""
            <div class="fl-card" style="min-height:142px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">DOT PRODUCT (A · B)</span>
                    <span class="fl-icon-circle">·</span>
                </div>
                <div class="fl-stat-value fl-mono" style="font-size:1.35rem; margin-top:0.4rem;">{analysis.dot_product:.4f}</div>
                <p style="color:var(--fl-text-secondary); font-size:0.81rem; margin:0.4rem 0 0 0;">
                    Measures alignment between A and B. Angle &theta; = <b>{angle_txt}</b>.
                </p>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with r5:
        st.markdown(
            f"""
            <div class="fl-card" style="min-height:142px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">VECTOR MAGNITUDES</span>
                    <span class="fl-icon-circle">‖v‖</span>
                </div>
                <div class="fl-mono" style="font-size:1.05rem; font-weight:700; margin-top:0.45rem;">
                    &#8214;A&#8214; = {analysis.magnitude_a:.4f}<br/>
                    &#8214;B&#8214; = {analysis.magnitude_b:.4f}
                </div>
                <p style="color:var(--fl-text-secondary); font-size:0.81rem; margin:0.35rem 0 0 0;">
                    Euclidean norm via &radic;(x&sup2; + y&sup2; [+ z&sup2;]).
                </p>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with r6:
        unit_a_txt = _fmt_vec(analysis.norm_a.unit_vector) if not analysis.norm_a.is_zero else "Undefined (‖A‖ = 0)"
        unit_b_txt = _fmt_vec(analysis.norm_b.unit_vector) if not analysis.norm_b.is_zero else "Undefined (‖B‖ = 0)"
        badge = '<span class="fl-pill-fail">ZERO GUARD</span>' if (analysis.norm_a.is_zero or analysis.norm_b.is_zero) else '<span class="fl-pill-pass">UNIT = 1</span>'
        st.markdown(
            f"""
            <div class="fl-card" style="min-height:142px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">NORMALIZATION</span>
                    {badge}
                </div>
                <div class="fl-mono" style="font-size:0.9rem; font-weight:600; margin-top:0.45rem;">
                    &ucirc;<sub>A</sub> = {unit_a_txt}<br/>
                    &ucirc;<sub>B</sub> = {unit_b_txt}
                </div>
                <p style="color:var(--fl-text-secondary); font-size:0.8rem; margin:0.35rem 0 0 0;">
                    Divides a non-zero vector by its magnitude to preserve direction.
                </p>
            </div>
            """,
            unsafe_allow_html=True,
        )
