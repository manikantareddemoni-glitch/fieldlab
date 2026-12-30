"""Interactive Field Checker laboratory page for Z_n (StatViz-matching UI)."""

from __future__ import annotations

import html
import plotly.graph_objects as go
import streamlit as st

from components.animations import render_section_header, render_stage_callout
from components.state import log_activity
from field_checker import verify_field


def _render_cayley_table(matrix: list[list[int]], op_symbol: str, highlight_ones: bool = False) -> str:
    n = len(matrix)
    headers = "".join(f"<th>{j}</th>" for j in range(n))
    rows_html = []
    for i, row in enumerate(matrix):
        cells = []
        for val in row:
            cls = ""
            if highlight_ones and val == 1:
                cls = "fl-highlight-one"
            elif val == 0 and i != 0:
                cls = "fl-highlight-zero"
            cells.append(f'<td class="{cls}">{val}</td>')
        rows_html.append(f"<tr><th>{i}</th>{''.join(cells)}</tr>")

    return (
        f'<div class="fl-table-wrap">'
        f'<table class="fl-matrix">'
        f"<thead><tr><th>{html.escape(op_symbol)}</th>{headers}</tr></thead>"
        f"<tbody>{''.join(rows_html)}</tbody>"
        f"</table></div>"
    )


def _build_cayley_heatmap(matrix: list[list[int]], title: str, theme: dict[str, str]) -> go.Figure:
    n = len(matrix)
    labels = [str(i) for i in range(n)]
    fig = go.Figure(
        data=go.Heatmap(
            z=matrix,
            x=labels,
            y=labels,
            colorscale=[
                [0.0, "#EEF2FF" if theme["mode"] == "light" else "#1E1B4B"],
                [0.5, theme["accent_primary"]],
                [1.0, theme["accent_tertiary"]],
            ],
            text=[[str(v) for v in row] for row in matrix],
            texttemplate="%{text}",
            showscale=False,
            hovertemplate="a=%{y}, b=%{x} → %{z}<extra></extra>",
        )
    )
    fig.update_layout(
        title=dict(text=title, font=dict(size=13, color=theme["text_primary"])),
        height=320,
        margin=dict(l=30, r=15, t=42, b=30),
        paper_bgcolor="rgba(0,0,0,0)",
        plot_bgcolor=theme["plot_bg"],
        font=dict(color=theme["text_primary"]),
        yaxis=dict(autorange="reversed", title="a"),
        xaxis=dict(title="b"),
    )
    return fig


def render_field_checker_page(theme: dict[str, str]) -> None:
    """Render Section 1: Interactive Field Checker Laboratory."""
    if "fc_modulus" not in st.session_state:
        st.session_state["fc_modulus"] = 5

    h_left, h_right = st.columns([2.25, 1.0], gap="medium", vertical_alignment="center")
    with h_left:
        render_section_header(
            badge="Stage 1 • Finite Fields",
            title="1. Field Checker Laboratory (ℤₙ)",
            subtitle="Test whether (ℤₙ, +, ×) forms a mathematical field across all seven axioms.",
            note_label="Textbook Note",
            note_key="Field Checker",
        )
    with h_right:
        n_input = st.number_input(
            "SELECT MODULUS n",
            min_value=1,
            max_value=50,
            value=int(st.session_state["fc_modulus"]),
            step=1,
            help="Z_n is a field if and only if n is prime.",
        )
        st.session_state["fc_modulus"] = int(n_input)

    render_stage_callout(
        stage_label="STAGE 1: ALGEBRAIC STRUCTURES & FINITE FIELDS",
        explanation=(
            "A field allows addition, subtraction, multiplication, and division by any non-zero element. "
            "Modular integers <b>ℤₙ</b> always satisfy addition and distributivity rules, so "
            "primality determines whether every non-zero element has a multiplicative inverse."
        ),
        golden_rule="Exam Golden Rule: ℤₙ is a field if and only if n is prime. For composite n (like ℤ₆), elements sharing a factor > 1 with n fail!",
        next_label="Step 2: Secret Cipher →",
        next_page="Secret Message Cipher",
        btn_key="fc_next_step2",
    )

    with st.container(border=True):
        p_cols = st.columns([1.0, 1, 1, 1, 1, 1], gap="small", vertical_alignment="center")
        p_cols[0].markdown(
            "<div class='fl-stat-label'>Quick Presets</div>",
            unsafe_allow_html=True,
        )
        presets = [
            ("ℤ₅ (Field)", 5),
            ("ℤ₆ (Not Field)", 6),
            ("ℤ₇ (Field)", 7),
            ("ℤ₈ (Not Field)", 8),
            ("ℤ₁₁ (Field)", 11),
        ]
        for col, (label, val) in zip(p_cols[1:], presets):
            with col:
                if st.button(
                    label,
                    key=f"fc_preset_{val}",
                    type="primary" if st.session_state["fc_modulus"] == val else "secondary",
                    width="stretch",
                ):
                    st.session_state["fc_modulus"] = val
                    st.rerun()

    n = int(st.session_state["fc_modulus"])
    result = verify_field(n)
    log_activity("Field Checker", f"Verified ℤ_{n}", f"Verdict: {result.verdict}")

    verdict_pill = (
        '<span class="fl-pill-pass" style="font-size:0.84rem; padding:0.3rem 0.9rem;">✓ FIELD</span>'
        if result.is_field
        else '<span class="fl-pill-fail" style="font-size:0.84rem; padding:0.3rem 0.9rem;">✕ NOT A FIELD</span>'
    )
    set_preview = (
        f"{{ {', '.join(str(x) for x in result.elements)} }}"
        if n <= 25
        else f"{{ 0, 1, 2, ..., {n - 1} }} ({n} elements)"
    )

    st.markdown(
        f"""
        <div class="fl-card-lg" style="margin-top: 0.75rem;">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:1rem;">
                <div style="flex:1; min-width:250px;">
                    <div class="fl-stat-label" style="color:var(--fl-accent-1);">CENTRAL SUMMARY VERDICT</div>
                    <div style="display:flex; align-items:center; gap:0.85rem; margin:0.35rem 0;">
                        <h2 style="margin:0; font-size:1.85rem; font-weight:800;">ℤ<sub>{n}</sub> &rarr; {result.verdict}</h2>
                        {verdict_pill}
                    </div>
                    <div class="fl-mono" style="font-size:0.84rem; color:var(--fl-muted);">
                        ℤ<sub>{n}</sub> = {html.escape(set_preview)}
                    </div>
                </div>
                <div style="flex:1.15; min-width:260px; font-size:0.9rem; color:var(--fl-text-secondary); line-height:1.58;">
                    {html.escape(result.explanation)}
                </div>
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    passed_count = sum(1 for ax in result.axioms if ax.passed)
    missing_count = len(result.non_invertible_elements)
    k1, k2, k3 = st.columns(3, gap="medium")
    with k1:
        st.markdown(
            f"""
            <div class="fl-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">AXIOMS PASSED</span>
                    <span class="fl-icon-circle">✓</span>
                </div>
                <div class="fl-stat-value">{passed_count} / 7</div>
                <div style="font-size:0.8rem; color:var(--fl-text-secondary); margin-top:0.25rem;">
                    Verified directly across modular operations
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with k2:
        mod_type = "Prime" if result.is_prime_modulus else ("Trivial" if n == 1 else "Composite")
        st.markdown(
            f"""
            <div class="fl-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">MODULUS CLASSIFICATION</span>
                    <span class="fl-icon-circle">p</span>
                </div>
                <div class="fl-stat-value">{mod_type}</div>
                <div style="font-size:0.8rem; color:var(--fl-text-secondary); margin-top:0.25rem;">
                    Modulus n = {n} ({len(result.elements)} elements)
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with k3:
        missing_txt = ", ".join(str(x) for x in result.non_invertible_elements) if missing_count else "None"
        st.markdown(
            f"""
            <div class="fl-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">MISSING INVERSES</span>
                    <span class="fl-icon-circle">⁻¹</span>
                </div>
                <div class="fl-stat-value">{missing_count}</div>
                <div style="font-size:0.8rem; color:var(--fl-text-secondary); margin-top:0.25rem;">
                    Non-invertible elements: {html.escape(missing_txt)}
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    tab_axioms, tab_inverses, tab_tables = st.tabs(
        ["7 Field Axioms", "Multiplicative Inverses", "Addition & Multiplication Tables"]
    )

    with tab_axioms:
        ax_cols = st.columns(2, gap="medium")
        for idx, axiom in enumerate(result.axioms):
            pill = '<span class="fl-pill-pass">PASS</span>' if axiom.passed else '<span class="fl-pill-fail">FAIL</span>'
            with ax_cols[idx % 2]:
                st.markdown(
                    f"""
                    <div class="fl-card" style="padding: 1rem 1.15rem;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
                            <span style="font-weight:700; font-size:0.96rem;">{idx + 1}. {html.escape(axiom.name)}</span>
                            {pill}
                        </div>
                        <div style="color:var(--fl-text-secondary); font-size:0.85rem; line-height:1.48;">
                            {html.escape(axiom.details)}
                        </div>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )

    with tab_inverses:
        inv_col1, inv_col2 = st.columns([1.3, 1.0], gap="large")
        with inv_col1:
            rows_html = []
            for rec in result.inverse_records:
                inv_str = str(rec["inverse"]) if rec["has_inverse"] else "None"
                pill = '<span class="fl-pill-pass">EXISTS</span>' if rec["has_inverse"] else '<span class="fl-pill-fail">NONE</span>'
                rows_html.append(
                    f"<tr>"
                    f"<td><b>{rec['element']}</b></td>"
                    f"<td>{rec['gcd_with_n']}</td>"
                    f"<td>{inv_str}</td>"
                    f"<td>{pill}</td>"
                    f"<td style='text-align:left; font-size:0.8rem;'>{html.escape(str(rec['reason']))}</td>"
                    f"</tr>"
                )
            st.markdown(
                f"""
                <div class="fl-table-wrap">
                    <table class="fl-matrix">
                        <thead>
                            <tr><th>a</th><th>gcd(a, {n})</th><th>a⁻¹</th><th>Status</th><th>Mathematical Reason</th></tr>
                        </thead>
                        <tbody>{''.join(rows_html)}</tbody>
                    </table>
                </div>
                """,
                unsafe_allow_html=True,
            )

        with inv_col2:
            if result.non_invertible_elements:
                missing_list = ", ".join(str(x) for x in result.non_invertible_elements)
                st.markdown(
                    f"""
                    <div class="fl-card" style="border-color: var(--fl-fail-border);">
                        <span class="fl-pill-fail">NON-INVERTIBLE ELEMENTS</span>
                        <h4 style="margin: 0.7rem 0 0.4rem 0;">Elements Without Inverses: {{ {missing_list} }}</h4>
                        <p style="color: var(--fl-text-secondary); font-size: 0.87rem; line-height: 1.55; margin:0;">
                            An element <code>a &isin; ℤ<sub>{n}</sub></code> has a multiplicative inverse
                            <b>if and only if</b> <code>gcd(a, {n}) = 1</code>. For each element above,
                            <code>gcd(a, {n}) &gt; 1</code>, so multiplying it by any element in
                            <code>ℤ<sub>{n}</sub></code> yields multiples of that common factor—never <code>1 mod {n}</code>.
                        </p>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )
            else:
                msg = (
                    "Z₁ has no non-zero elements."
                    if n == 1
                    else f"Every non-zero element {{1, ..., {n - 1}}} in ℤ_{n} is coprime to {n} and has a unique inverse."
                )
                st.markdown(
                    f"""
                    <div class="fl-card" style="border-color: var(--fl-pass-border);">
                        <span class="fl-pill-pass">ALL NON-ZERO INVERTIBLE</span>
                        <h4 style="margin: 0.7rem 0 0.4rem 0;">No Missing Multiplicative Inverses</h4>
                        <p style="color: var(--fl-text-secondary); font-size: 0.87rem; line-height: 1.55; margin:0;">
                            {html.escape(msg)}
                        </p>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )

    with tab_tables:
        if result.addition_matrix is not None and result.multiplication_matrix is not None:
            t_col1, t_col2 = st.columns(2, gap="large")
            with t_col1:
                st.markdown(f"**Addition Table `(a + b) mod {n}`**")
                st.markdown(_render_cayley_table(result.addition_matrix, "+"), unsafe_allow_html=True)
            with t_col2:
                st.markdown(f"**Multiplication Table `(a × b) mod {n}`**")
                st.markdown(
                    _render_cayley_table(result.multiplication_matrix, "×", highlight_ones=True),
                    unsafe_allow_html=True,
                )
            if n <= 15:
                st.markdown("<div style='height:0.75rem;'></div>", unsafe_allow_html=True)
                with st.container(border=True):
                    h1, h2 = st.columns(2, gap="medium")
                    with h1:
                        st.plotly_chart(
                            _build_cayley_heatmap(result.addition_matrix, f"Addition Heatmap (mod {n})", theme),
                            width="stretch",
                            config={"displayModeBar": False},
                        )
                    with h2:
                        st.plotly_chart(
                            _build_cayley_heatmap(result.multiplication_matrix, f"Multiplication Heatmap (mod {n})", theme),
                            width="stretch",
                            config={"displayModeBar": False},
                        )
        else:
            st.info(
                f"Cayley matrices are hidden for n > 20 (current n = {n}) to keep the layout readable, "
                f"while all axiom checks and inverse calculations remain exact."
            )
