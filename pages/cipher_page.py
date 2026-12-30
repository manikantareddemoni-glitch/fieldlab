"""Interactive Secret Message Cipher laboratory using the Affine Cipher (StatViz-matching UI)."""

from __future__ import annotations

import html
import plotly.graph_objects as go
import streamlit as st

from cipher import CipherResult, decrypt_message, encrypt_message, validate_cipher_key
from components.animations import render_section_header, render_stage_callout
from components.state import log_activity
from config import ALPHABET_OPTIONS


def _format_char_badge(ch: str) -> str:
    return "␣" if ch == " " else ch


def _render_steps_table(result: CipherResult, title: str) -> None:
    rows = []
    for step in result.steps:
        in_disp = html.escape(_format_char_badge(step.input_char))
        out_disp = html.escape(_format_char_badge(step.output_char))
        rows.append(
            f"<tr>"
            f"<td>{step.position + 1}</td>"
            f"<td><b>{in_disp}</b></td>"
            f"<td>{step.input_index}</td>"
            f"<td style='text-align:left;'><code>{html.escape(step.formula)}</code></td>"
            f"<td>{step.output_index}</td>"
            f"<td class='fl-highlight-one'><b>{out_disp}</b></td>"
            f"</tr>"
        )
    st.markdown(f"**{title}**")
    st.markdown(
        f"""
        <div class="fl-table-wrap">
            <table class="fl-matrix">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Input</th>
                        <th>Index</th>
                        <th>Modular Calculation (mod {result.modulus})</th>
                        <th>Result Index</th>
                        <th>Output</th>
                    </tr>
                </thead>
                <tbody>{''.join(rows)}</tbody>
            </table>
        </div>
        """,
        unsafe_allow_html=True,
    )


def _build_shift_chart(result: CipherResult, theme: dict[str, str]) -> go.Figure:
    """StatViz-style grouped bar visualization of character index mapping x -> y."""
    labels = [f"{i + 1}: {_format_char_badge(s.input_char)}→{_format_char_badge(s.output_char)}" for i, s in enumerate(result.steps)]
    fig = go.Figure()
    fig.add_trace(
        go.Bar(
            name="Input Index",
            x=labels,
            y=result.input_indices,
            marker=dict(color=theme["accent_primary"], line=dict(width=0)),
        )
    )
    fig.add_trace(
        go.Bar(
            name="Output Index",
            x=labels,
            y=result.output_indices,
            marker=dict(color=theme["accent_tertiary"], line=dict(width=0)),
        )
    )
    fig.update_layout(
        barmode="group",
        height=300,
        margin=dict(l=25, r=20, t=35, b=40),
        paper_bgcolor="rgba(0,0,0,0)",
        plot_bgcolor=theme["plot_bg"],
        font=dict(color=theme["text_primary"]),
        legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="left", x=0),
        yaxis=dict(title=f"Alphabet Index (0 to {result.modulus - 1})", gridcolor=theme["plot_grid"]),
        xaxis=dict(title="Character Position & Symbol Mapping"),
    )
    return fig


def render_cipher_page(theme: dict[str, str]) -> None:
    """Render Section 2: Interactive Affine Cipher encryption & decryption page."""
    if "cipher_text_input" not in st.session_state:
        st.session_state["cipher_text_input"] = "HELLO FIELDLAB?"
    if "cipher_last_encrypt" not in st.session_state:
        st.session_state["cipher_last_encrypt"] = None
    if "cipher_last_decrypt" not in st.session_state:
        st.session_state["cipher_last_decrypt"] = None
    if "cipher_error" not in st.session_state:
        st.session_state["cipher_error"] = None

    render_section_header(
        badge="Stage 2 • Modular Cryptography",
        title="2. Secret Message Cipher (Affine Engine)",
        subtitle="Encrypt and decrypt messages using E(x) = (a·x + b) mod m and D(y) = a⁻¹·(y - b) mod m.",
        note_label="Textbook Note",
        note_key="Secret Message Cipher",
    )

    render_stage_callout(
        stage_label="STAGE 2: MODULAR ARITHMETIC & MULTIPLICATIVE INVERSES",
        explanation=(
            "Encryption maps each symbol index <code>x</code> via <code>(a·x + b) mod m</code>. "
            "To decrypt uniquely, we need the modular inverse <code>a⁻¹ mod m</code> so no two letters collide."
        ),
        golden_rule="Exam Golden Rule: Even when modulus m = 26 is composite, key 'a' works if and only if gcd(a, m) = 1 (e.g. a = 3 works, a = 2 fails).",
        next_label="Step 3: Scalars & Vectors →",
        next_page="Scalars & Vectors",
        btn_key="cipher_next_step3",
    )

    with st.container(border=True):
        cfg_col1, cfg_col2, cfg_col3 = st.columns([1.7, 0.75, 0.75], gap="medium")
        with cfg_col1:
            selected_alpha_label = st.selectbox(
                "SELECT ALPHABET",
                options=list(ALPHABET_OPTIONS.keys()),
                index=0,
            )
            alphabet = ALPHABET_OPTIONS[selected_alpha_label]
            m = len(alphabet)
        with cfg_col2:
            key_a = st.number_input("MULTIPLICATIVE KEY (a)", min_value=0, max_value=500, value=int(st.session_state.get("cipher_key_a", 5)), step=1)
            st.session_state["cipher_key_a"] = int(key_a)
        with cfg_col3:
            key_b = st.number_input("ADDITIVE SHIFT (b)", min_value=0, max_value=500, value=int(st.session_state.get("cipher_key_b", 8)), step=1)
            st.session_state["cipher_key_b"] = int(key_b)

        key_check = validate_cipher_key(int(key_a), int(key_b), m)
        if key_check.is_valid:
            st.markdown(
                f"""
                <div class="fl-card" style="border-color: var(--fl-pass-border); padding: 0.9rem 1.15rem; margin-top:0.5rem; margin-bottom:0.1rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                        <span><span class="fl-pill-pass">VALID KEY</span> &nbsp; <b>m = {m}</b> &bull; <b>a = {key_check.a}</b> &bull; <b>b = {key_check.b}</b> &bull; <b>a⁻¹ = {key_check.a_inverse}</b></span>
                        <span class="fl-mono" style="font-size:0.82rem; color:var(--fl-pass-text);">gcd({key_check.a}, {m}) = 1</span>
                    </div>
                    <div style="color:var(--fl-text-secondary); font-size:0.84rem; margin-top:0.35rem;">
                        {html.escape(key_check.message)}
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )
        else:
            st.markdown(
                f"""
                <div class="fl-card" style="border-color: var(--fl-fail-border); padding: 0.9rem 1.15rem; margin-top:0.5rem; margin-bottom:0.1rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                        <span><span class="fl-pill-fail">INVALID KEY</span> &nbsp; <b>m = {m}</b> &bull; <b>a = {key_check.a}</b></span>
                        <span class="fl-mono" style="font-size:0.82rem; color:var(--fl-fail-text);">gcd({key_check.a}, {m}) = {key_check.gcd_value} &ne; 1</span>
                    </div>
                    <div style="color:var(--fl-text-secondary); font-size:0.84rem; margin-top:0.35rem;">
                        {html.escape(key_check.message)}
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )

    with st.container(border=True):
        text_val = st.text_area(
            "MESSAGE INPUT",
            key="cipher_text_input",
            height=88,
            placeholder="Enter text using characters from the selected alphabet...",
        )

        btn_c1, btn_c2, btn_c3 = st.columns(3, gap="small")
        with btn_c1:
            encrypt_clicked = st.button("Encrypt  →", key="cipher_encrypt_btn", type="primary", width="stretch")
        with btn_c2:
            decrypt_clicked = st.button("←  Decrypt", key="cipher_decrypt_btn", width="stretch")
        with btn_c3:
            clear_clicked = st.button("Clear", key="cipher_clear_btn", width="stretch")

    if clear_clicked:
        st.session_state["cipher_last_encrypt"] = None
        st.session_state["cipher_last_decrypt"] = None
        st.session_state["cipher_error"] = None
        st.session_state.pop("cipher_text_input", None)
        st.session_state["cipher_text_input"] = ""
        st.rerun()

    if encrypt_clicked:
        st.session_state["cipher_error"] = None
        try:
            enc_res = encrypt_message(text_val, int(key_a), int(key_b), alphabet=alphabet)
            dec_verify = decrypt_message(enc_res.output_text, int(key_a), int(key_b), alphabet=alphabet)
            st.session_state["cipher_last_encrypt"] = enc_res
            st.session_state["cipher_last_decrypt"] = dec_verify
            log_activity(
                "Secret Message Cipher",
                f"Encrypted {len(enc_res.input_text)} chars (mod {m})",
                f"a={enc_res.a}, b={enc_res.b}, a^-1={enc_res.a_inverse}",
            )
        except ValueError as exc:
            st.session_state["cipher_error"] = str(exc)

    if decrypt_clicked:
        st.session_state["cipher_error"] = None
        try:
            dec_res = decrypt_message(text_val, int(key_a), int(key_b), alphabet=alphabet)
            st.session_state["cipher_last_encrypt"] = None
            st.session_state["cipher_last_decrypt"] = dec_res
            log_activity(
                "Secret Message Cipher",
                f"Decrypted {len(dec_res.input_text)} chars (mod {m})",
                f"a={dec_res.a}, b={dec_res.b}, a^-1={dec_res.a_inverse}",
            )
        except ValueError as exc:
            st.session_state["cipher_error"] = str(exc)

    if st.session_state.get("cipher_error"):
        st.error(st.session_state["cipher_error"])

    enc_res: CipherResult | None = st.session_state.get("cipher_last_encrypt")
    dec_res: CipherResult | None = st.session_state.get("cipher_last_decrypt")

    if enc_res is not None and dec_res is not None:
        st.markdown("### Encryption & Decryption Pipeline")
        s1, s2, s3 = st.columns(3, gap="medium")
        with s1:
            st.markdown(
                f"""
                <div class="fl-card" style="min-height:135px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span class="fl-stat-label">1. ORIGINAL MESSAGE</span>
                        <span class="fl-icon-circle">x</span>
                    </div>
                    <div class="fl-mono" style="font-size:1.1rem; font-weight:700; margin-top:0.45rem; word-break:break-word;">
                        {html.escape(enc_res.input_text)}
                    </div>
                    <div style="font-size:0.78rem; color:var(--fl-muted); margin-top:0.4rem;">
                        Indices x: {enc_res.input_indices}
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with s2:
            st.markdown(
                f"""
                <div class="fl-card" style="min-height:135px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span class="fl-stat-label">2. ENCRYPTED CIPHERTEXT</span>
                        <span class="fl-icon-circle">y</span>
                    </div>
                    <div class="fl-mono" style="font-size:1.1rem; font-weight:700; margin-top:0.45rem; color:var(--fl-accent-1); word-break:break-word;">
                        {html.escape(enc_res.output_text)}
                    </div>
                    <div style="font-size:0.78rem; color:var(--fl-muted); margin-top:0.4rem;">
                        Indices y: {enc_res.output_indices}
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with s3:
            st.markdown(
                f"""
                <div class="fl-card" style="min-height:135px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span class="fl-stat-label">3. RECOVERED ORIGINAL</span>
                        <span class="fl-icon-circle">✓</span>
                    </div>
                    <div class="fl-mono" style="font-size:1.1rem; font-weight:700; margin-top:0.45rem; color:#10B981; word-break:break-word;">
                        {html.escape(dec_res.output_text)}
                    </div>
                    <div style="font-size:0.78rem; color:var(--fl-muted); margin-top:0.4rem;">
                        Using a⁻¹ = {dec_res.a_inverse} mod {dec_res.modulus}
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )

        tab_enc, tab_dec, tab_chart = st.tabs(
            ["Encryption Steps E(x)", "Decryption Process D(y)", "Index Transformation Chart"]
        )
        with tab_enc:
            _render_steps_table(
                enc_res,
                f"Encryption Trace: E(x) = ({enc_res.a}·x + {enc_res.b}) mod {enc_res.modulus}",
            )
        with tab_dec:
            _render_steps_table(
                dec_res,
                f"Decryption Trace: D(y) = {dec_res.a_inverse}·(y - {dec_res.b}) mod {dec_res.modulus}",
            )
        with tab_chart:
            with st.container(border=True):
                st.plotly_chart(
                    _build_shift_chart(enc_res, theme),
                    width="stretch",
                    config={"displayModeBar": False},
                )

    elif dec_res is not None:
        st.markdown("### Direct Decryption Results")
        d1, d2 = st.columns(2, gap="medium")
        with d1:
            st.markdown(
                f"""
                <div class="fl-card">
                    <div class="fl-stat-label">INPUT CIPHERTEXT</div>
                    <div class="fl-mono" style="font-size:1.1rem; font-weight:700; margin-top:0.4rem; word-break:break-word;">
                        {html.escape(dec_res.input_text)}
                    </div>
                    <div style="font-size:0.78rem; color:var(--fl-muted); margin-top:0.4rem;">
                        Indices y: {dec_res.input_indices}
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )
        with d2:
            st.markdown(
                f"""
                <div class="fl-card">
                    <div class="fl-stat-label">RECOVERED ORIGINAL MESSAGE</div>
                    <div class="fl-mono" style="font-size:1.1rem; font-weight:700; margin-top:0.4rem; color:#10B981; word-break:break-word;">
                        {html.escape(dec_res.output_text)}
                    </div>
                    <div style="font-size:0.78rem; color:var(--fl-muted); margin-top:0.4rem;">
                        Indices x: {dec_res.output_indices}
                    </div>
                </div>
                """,
                unsafe_allow_html=True,
            )
        _render_steps_table(
            dec_res,
            f"Decryption Trace: D(y) = {dec_res.a_inverse}·(y - {dec_res.b}) mod {dec_res.modulus}",
        )

    with st.expander("Why is the Multiplicative Inverse a⁻¹ Required for Decryption?"):
        st.markdown(
            f"""
            To encrypt a symbol index $x \\in \\mathbb{{Z}}_{{{m}}}$, the Affine Cipher computes:
            $$E(x) = (a \\cdot x + b) \\bmod {m}$$

            To invert this mapping and recover $x$ from $y$, we subtract $b$ and must undo multiplication by $a$:
            $$D(y) = a^{{-1}} \\cdot (y - b) \\bmod {m}$$

            Because modular arithmetic has no ordinary division, "dividing by $a$" means multiplying by its
            **modular multiplicative inverse** $a^{{-1}}$ satisfying $a \\cdot a^{{-1}} \\equiv 1 \\pmod{{{m}}}$.
            By Bézout's identity, $a^{{-1}} \\bmod {m}$ exists **if and only if** $\\gcd(a, {m}) = 1$.
            Even when $m$ is composite (such as $m = 26$), any key $a$ coprime to $26$ (like $a = 3, 5, 7, 9, 11$)
            is invertible and decrypts unambiguously, whereas $a = 2$ or $a = 13$ fails because $\\gcd(a, 26) > 1$.
            """
        )

    with st.expander(f"View Character Index Mapping ({m} Symbols)"):
        mapping_cells = "".join(
            f"<span class='fl-float-chip' style='padding:0.25rem 0.55rem;'>"
            f"{html.escape(_format_char_badge(ch))} : {idx}</span>"
            for idx, ch in enumerate(alphabet)
        )
        st.markdown(f"<div class='fl-float-wrap'>{mapping_cells}</div>", unsafe_allow_html=True)
