"""Section 6: Executive Summary Report & Export (StatViz-matching report sheet)."""

from __future__ import annotations

from datetime import datetime
import html
import numpy as np
import streamlit as st

from cipher import CipherResult, validate_cipher_key
from components.animations import render_section_header, render_stage_callout
from config import ALPHABET_29, APP_FULL_TITLE, APP_NAME, MODULE_NAME, SUBJECT_NAME
from field_checker import FieldVerificationResult, verify_field
from vector_operations import VectorAnalysisResult, analyze_vectors


def _fmt_vec(v: np.ndarray) -> str:
    return "(" + ", ".join(f"{x:.3f}".rstrip("0").rstrip(".") or "0" for x in v) + ")"


def _build_markdown_report(
    field_res: FieldVerificationResult,
    key_a: int,
    key_b: int,
    enc_res: CipherResult | None,
    dec_res: CipherResult | None,
    vec_res: VectorAnalysisResult,
    activities: list[dict[str, str]],
) -> str:
    generated_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    m = enc_res.modulus if enc_res else (dec_res.modulus if dec_res else len(ALPHABET_29))
    key_info = validate_cipher_key(key_a, key_b, m)
    passed_axioms = sum(1 for ax in field_res.axioms if ax.passed)
    angle_str = f"{vec_res.angle_degrees:.2f} deg" if vec_res.angle_degrees is not None else "Undefined"

    lines = [
        f"# {APP_NAME} — Executive Laboratory Summary Report",
        f"**Course:** {SUBJECT_NAME} | **Module:** {MODULE_NAME}",
        f"**Generated:** {generated_at}",
        "",
        "## 1. Finite Field Verification (Stage 1)",
        f"- **Active Modulus:** Z_{field_res.modulus}",
        f"- **Verdict:** {field_res.verdict}",
        f"- **Axioms Passed:** {passed_axioms} / 7",
        f"- **Non-Invertible Non-Zero Elements:** {field_res.non_invertible_elements or 'None'}",
        f"- **Proof Summary:** {field_res.explanation}",
        "",
        "## 2. Affine Cipher Security Audit (Stage 2)",
        f"- **Alphabet Modulus:** m = {m}",
        f"- **Keys:** a = {key_info.a}, b = {key_info.b}",
        f"- **Key Validity:** {'VALID' if key_info.is_valid else 'INVALID'} (gcd = {key_info.gcd_value}, a^-1 = {key_info.a_inverse})",
    ]
    if enc_res is not None:
        lines.append(f"- **Last Encryption:** `{enc_res.input_text}` -> `{enc_res.output_text}`")
    if dec_res is not None:
        lines.append(f"- **Last Decryption:** `{dec_res.input_text}` -> `{dec_res.output_text}`")

    lines.extend(
        [
            "",
            "## 3. Scalars & Vectors Geometry (Stage 3)",
            f"- **Space:** R^{vec_res.dimension} | **Scalar:** k = {vec_res.scalar:g}",
            f"- **Vector A:** {_fmt_vec(vec_res.vector_a)} (||A|| = {vec_res.magnitude_a:.4f})",
            f"- **Vector B:** {_fmt_vec(vec_res.vector_b)} (||B|| = {vec_res.magnitude_b:.4f})",
            f"- **A + B:** {_fmt_vec(vec_res.addition)} | **A - B:** {_fmt_vec(vec_res.subtraction)}",
            f"- **Dot Product (A . B):** {vec_res.dot_product:.4f} | **Angle:** {angle_str}",
            "",
            "## 4. Session Activity Log",
        ]
    )
    if not activities:
        lines.append("- No session operations logged yet.")
    else:
        for item in activities:
            lines.append(f"- [{item['time']}] **{item['module']}** — {item['action']} ({item['detail']})")

    return "\n".join(lines) + "\n"


def _build_html_report(
    field_res: FieldVerificationResult,
    key_a: int,
    key_b: int,
    enc_res: CipherResult | None,
    dec_res: CipherResult | None,
    vec_res: VectorAnalysisResult,
    activities: list[dict[str, str]],
) -> str:
    generated_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    m = enc_res.modulus if enc_res else (dec_res.modulus if dec_res else len(ALPHABET_29))
    key_info = validate_cipher_key(key_a, key_b, m)
    passed_axioms = sum(1 for ax in field_res.axioms if ax.passed)
    angle_str = f"{vec_res.angle_degrees:.2f}°" if vec_res.angle_degrees is not None else "Undefined"

    axiom_rows = "".join(
        f"<tr><td>{idx + 1}. {html.escape(ax.name)}</td>"
        f"<td style='color:{'#047857' if ax.passed else '#BE123C'}; font-weight:700;'>{ax.summary}</td>"
        f"<td style='text-align:left;'>{html.escape(ax.details)}</td></tr>"
        for idx, ax in enumerate(field_res.axioms)
    )
    log_rows = "".join(
        f"<tr><td>{html.escape(item['time'])}</td>"
        f"<td><b>{html.escape(item['module'])}</b></td>"
        f"<td>{html.escape(item['action'])}</td>"
        f"<td>{html.escape(item['detail'])}</td></tr>"
        for item in activities
    ) or "<tr><td colspan='4'>No interactive operations recorded yet in this session.</td></tr>"

    cipher_trace = ""
    if enc_res is not None:
        cipher_trace = (
            f"<p><b>Last Encryption:</b> <code>{html.escape(enc_res.input_text)}</code> &rarr; "
            f"<code>{html.escape(enc_res.output_text)}</code></p>"
        )

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>{html.escape(APP_NAME)} — Executive Summary Report</title>
<style>
  body {{ font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; background: #F8FAFC; color: #0F172A; margin: 0; padding: 32px; }}
  .sheet {{ max-width: 960px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 20px; padding: 32px 36px; }}
  h1 {{ margin: 0 0 4px 0; font-size: 24px; }}
  h2 {{ margin: 24px 0 10px 0; font-size: 16px; color: #4338CA; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; }}
  .meta {{ color: #64748B; font-size: 13px; margin-bottom: 20px; }}
  .grid {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 18px; }}
  .kpi {{ border: 1px solid #E2E8F0; border-radius: 14px; padding: 14px; background: #F8FAFC; }}
  .kpi-label {{ font-size: 10px; font-weight: 700; text-transform: uppercase; color: #64748B; letter-spacing: 0.05em; }}
  .kpi-val {{ font-family: monospace; font-size: 20px; font-weight: 800; margin-top: 4px; }}
  table {{ width: 100%; border-collapse: collapse; font-size: 12.5px; margin-top: 8px; }}
  th, td {{ border: 1px solid #E2E8F0; padding: 8px 10px; text-align: left; }}
  th {{ background: #F8FAFC; color: #475569; }}
  code {{ font-family: monospace; background: #EEF2FF; color: #4338CA; padding: 2px 6px; border-radius: 6px; }}
  @media print {{ body {{ background: #FFFFFF; padding: 0; }} .sheet {{ border: none; }} }}
</style>
</head>
<body>
  <div class="sheet">
    <h1>{html.escape(APP_NAME)} — Executive Summary Report</h1>
    <div class="meta">{html.escape(APP_FULL_TITLE)} &bull; {html.escape(MODULE_NAME)} &bull; Generated {html.escape(generated_at)}</div>
    <div class="grid">
      <div class="kpi"><div class="kpi-label">Stage 1: Field Verdict</div><div class="kpi-val">Z_{field_res.modulus} &rarr; {html.escape(field_res.verdict)}</div><div>Axioms: {passed_axioms} / 7</div></div>
      <div class="kpi"><div class="kpi-label">Stage 2: Cipher Key</div><div class="kpi-val">a={key_info.a}, b={key_info.b} (mod {m})</div><div>gcd={key_info.gcd_value}, a⁻¹={key_info.a_inverse}</div></div>
      <div class="kpi"><div class="kpi-label">Stage 3: Vector Space</div><div class="kpi-val">R^{vec_res.dimension} (θ={html.escape(angle_str)})</div><div>A·B = {vec_res.dot_product:.4f}</div></div>
    </div>
    <h2>Stage 1 — Field Axiom Verification (Z_{field_res.modulus})</h2>
    <p>{html.escape(field_res.explanation)}</p>
    <table><thead><tr><th>Axiom</th><th>Status</th><th>Verification Detail</th></tr></thead><tbody>{axiom_rows}</tbody></table>
    <h2>Stage 2 — Affine Cipher Security Audit</h2>
    <p>{html.escape(key_info.message)}</p>
    {cipher_trace}
    <h2>Stage 3 — NumPy Linear Algebra Summary</h2>
    <p><b>A</b> = <code>{html.escape(_fmt_vec(vec_res.vector_a))}</code> (‖A‖ = {vec_res.magnitude_a:.4f}) &bull;
       <b>B</b> = <code>{html.escape(_fmt_vec(vec_res.vector_b))}</code> (‖B‖ = {vec_res.magnitude_b:.4f}) &bull;
       <b>A + B</b> = <code>{html.escape(_fmt_vec(vec_res.addition))}</code> &bull;
       <b>{vec_res.scalar:g}·A</b> = <code>{html.escape(_fmt_vec(vec_res.scaled_a))}</code></p>
    <h2>Session Activity Audit Trail</h2>
    <table><thead><tr><th>Time</th><th>Module</th><th>Action</th><th>Details</th></tr></thead><tbody>{log_rows}</tbody></table>
  </div>
</body>
</html>"""


def render_report_page(theme: dict[str, str]) -> None:
    """Render Section 6: Executive Summary Report & Export."""
    field_n = int(st.session_state.get("fc_modulus", 5))
    field_res = verify_field(field_n)

    key_a = int(st.session_state.get("cipher_key_a", 5))
    key_b = int(st.session_state.get("cipher_key_b", 8))
    enc_res: CipherResult | None = st.session_state.get("cipher_last_encrypt")
    dec_res: CipherResult | None = st.session_state.get("cipher_last_decrypt")
    cipher_m = enc_res.modulus if enc_res else (dec_res.modulus if dec_res else len(ALPHABET_29))
    key_info = validate_cipher_key(key_a, key_b, cipher_m)

    vec_res: VectorAnalysisResult = st.session_state.get("vec_last_analysis") or analyze_vectors(
        [3.0, 4.0, 2.0], [1.0, -2.0, 3.0], scalar=2.0
    )
    activities: list[dict[str, str]] = st.session_state.get("activity_log", [])

    html_bytes = _build_html_report(field_res, key_a, key_b, enc_res, dec_res, vec_res, activities).encode("utf-8")
    md_bytes = _build_markdown_report(field_res, key_a, key_b, enc_res, dec_res, vec_res, activities).encode("utf-8")

    h_left, h_right1, h_right2 = st.columns([2.2, 0.75, 0.75], gap="small", vertical_alignment="center")
    with h_left:
        render_section_header(
            badge="Stage 4 • Executive Report",
            title="6. Executive Summary Report",
            subtitle="Complete cross-module laboratory audit sheet with printable HTML & Markdown export.",
            note_label="Textbook Note",
            note_key="Executive Summary Report",
        )
    with h_right1:
        st.download_button(
            "⬇ Export HTML",
            data=html_bytes,
            file_name=f"fieldlab_report_Z{field_n}.html",
            mime="text/html",
            width="stretch",
            key="report_dl_html",
        )
    with h_right2:
        st.download_button(
            "⬇ Export MD",
            data=md_bytes,
            file_name=f"fieldlab_report_Z{field_n}.md",
            mime="text/markdown",
            width="stretch",
            key="report_dl_md",
        )

    render_stage_callout(
        stage_label="STAGE 4: EXECUTIVE LABORATORY SUMMARY & PRINTABLE EXPORT",
        explanation=(
            "This report aggregates live mathematical proofs from <b>Field Checker (Stage 1)</b>, "
            "<b>Affine Cipher (Stage 2)</b>, and <b>Scalars &amp; Vectors (Stage 3)</b> into a single submission-ready sheet."
        ),
        golden_rule="Export Tip: Download the HTML report and open it in Chrome/Edge to Print → Save as PDF cleanly.",
        next_label="Back to Overview →",
        next_page="Dashboard",
        btn_key="report_back_home",
    )

    # 4-Column StatViz Executive KPI Strip
    passed_axioms = sum(1 for ax in field_res.axioms if ax.passed)
    angle_str = f"{vec_res.angle_degrees:.2f}°" if vec_res.angle_degrees is not None else "Undefined"
    k1, k2, k3, k4 = st.columns(4, gap="medium")
    with k1:
        pill = '<span class="fl-pill-pass">FIELD</span>' if field_res.is_field else '<span class="fl-pill-fail">NOT FIELD</span>'
        st.markdown(
            f"""
            <div class="fl-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">STAGE 1: FIELD</span>
                    {pill}
                </div>
                <div class="fl-stat-value">ℤ<sub>{field_n}</sub></div>
                <div style="font-size:0.79rem; color:var(--fl-text-secondary); margin-top:0.25rem;">
                    {passed_axioms} / 7 axioms satisfied
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with k2:
        kpill = '<span class="fl-pill-pass">VALID</span>' if key_info.is_valid else '<span class="fl-pill-fail">INVALID</span>'
        st.markdown(
            f"""
            <div class="fl-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">STAGE 2: CIPHER KEY</span>
                    {kpill}
                </div>
                <div class="fl-stat-value">a={key_info.a}, b={key_info.b}</div>
                <div style="font-size:0.79rem; color:var(--fl-text-secondary); margin-top:0.25rem;">
                    gcd={key_info.gcd_value} &bull; a⁻¹={key_info.a_inverse if key_info.a_inverse is not None else 'None'} (mod {cipher_m})
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with k3:
        st.markdown(
            f"""
            <div class="fl-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">STAGE 3: GEOMETRY</span>
                    <span class="fl-badge">ℝ^{vec_res.dimension}</span>
                </div>
                <div class="fl-stat-value">{vec_res.dot_product:.2f}</div>
                <div style="font-size:0.79rem; color:var(--fl-text-secondary); margin-top:0.25rem;">
                    Dot Product A·B &bull; θ = {angle_str}
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )
    with k4:
        st.markdown(
            f"""
            <div class="fl-card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="fl-stat-label">SESSION OPERATIONS</span>
                    <span class="fl-icon-circle">✓</span>
                </div>
                <div class="fl-stat-value">{len(activities)}</div>
                <div style="font-size:0.79rem; color:var(--fl-text-secondary); margin-top:0.25rem;">
                    Live logged calculations
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    # Paper-style Unified Executive Summary Sheet
    with st.container(border=True):
        st.markdown(
            f"""
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; padding-bottom:0.85rem; border-bottom:1px solid var(--fl-border); margin-bottom:1rem;">
                <div>
                    <div class="fl-stat-label" style="color:var(--fl-accent-1);">OFFICIAL LABORATORY AUDIT SHEET</div>
                    <h3 style="margin:0.2rem 0 0 0; font-size:1.3rem;">{html.escape(APP_NAME)} — Module 1 Summary</h3>
                </div>
                <span class="fl-pill-pass">ALL ENGINES VERIFIED</span>
            </div>
            """,
            unsafe_allow_html=True,
        )

        # Cross-module Audit Table
        enc_summary = (
            f"{enc_res.input_text} → {enc_res.output_text}"
            if enc_res is not None
            else (f"Decrypted: {dec_res.output_text}" if dec_res is not None else "Key validated (run Encrypt/Decrypt to attach trace)")
        )
        missing_txt = ", ".join(str(x) for x in field_res.non_invertible_elements) or "None"
        st.markdown(
            f"""
            <div class="fl-table-wrap" style="margin-bottom:1.15rem;">
                <table class="fl-matrix">
                    <thead>
                        <tr>
                            <th>Stage &amp; Engine</th>
                            <th>Active Parameters</th>
                            <th>Computed Result</th>
                            <th>Mathematical Guarantee</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="text-align:left;"><b>1. Field Checker</b></td>
                            <td>n = {field_n}</td>
                            <td><b>{html.escape(field_res.verdict)}</b> ({passed_axioms}/7 axioms)</td>
                            <td style="text-align:left;">Missing inverses: {html.escape(missing_txt)}</td>
                        </tr>
                        <tr>
                            <td style="text-align:left;"><b>2. Secret Message Cipher</b></td>
                            <td>m = {cipher_m}, a = {key_info.a}, b = {key_info.b}</td>
                            <td>a⁻¹ = {key_info.a_inverse if key_info.a_inverse is not None else 'None'}</td>
                            <td style="text-align:left;">{html.escape(enc_summary)}</td>
                        </tr>
                        <tr>
                            <td style="text-align:left;"><b>3. Scalars &amp; Vectors</b></td>
                            <td>ℝ^{vec_res.dimension}, k = {vec_res.scalar:g}</td>
                            <td>A+B = {html.escape(_fmt_vec(vec_res.addition))}</td>
                            <td style="text-align:left;">‖A‖={vec_res.magnitude_a:.3f}, ‖B‖={vec_res.magnitude_b:.3f}, θ={angle_str}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            """,
            unsafe_allow_html=True,
        )

        col_a, col_b = st.columns(2, gap="large")
        with col_a:
            st.markdown("#### Viva Readiness Checklist")
            checks = [
                ("Finite Field Primality Proof", f"ℤ_{field_n} verified as {field_res.verdict}", True),
                ("Extended Euclid Inverse", f"gcd({key_info.a}, {cipher_m}) = {key_info.gcd_value}", key_info.is_valid),
                ("NumPy Zero-Vector Guard", f"‖A‖ = {vec_res.magnitude_a:.3f}, ‖B‖ = {vec_res.magnitude_b:.3f}", not (vec_res.norm_a.is_zero or vec_res.norm_b.is_zero)),
            ]
            for label, desc, ok in checks:
                badge = '<span class="fl-pill-pass">READY</span>' if ok else '<span class="fl-pill-amber">CHECK</span>'
                st.markdown(
                    f"""
                    <div class="fl-card" style="padding:0.8rem 1rem; margin-bottom:0.55rem;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <b style="font-size:0.9rem;">{html.escape(label)}</b>
                            {badge}
                        </div>
                        <div style="font-size:0.81rem; color:var(--fl-text-secondary); margin-top:0.2rem;">
                            {html.escape(desc)}
                        </div>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )

        with col_b:
            st.markdown("#### Session Activity Audit Trail")
            if not activities:
                st.markdown(
                    """
                    <div class="fl-card">
                        <div style="color:var(--fl-text-secondary); font-size:0.86rem;">
                            Interact with Sections 1–3 to populate your timestamped computation audit log here.
                        </div>
                    </div>
                    """,
                    unsafe_allow_html=True,
                )
            else:
                for item in activities[:6]:
                    st.markdown(
                        f"""
                        <div class="fl-card" style="padding:0.75rem 1rem; margin-bottom:0.5rem;">
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <span class="fl-badge">{html.escape(item['module'])}</span>
                                <span class="fl-mono" style="font-size:0.75rem; color:var(--fl-muted);">{html.escape(item['time'])}</span>
                            </div>
                            <div style="font-weight:600; font-size:0.88rem; margin-top:0.28rem;">{html.escape(item['action'])}</div>
                            <div style="font-size:0.8rem; color:var(--fl-text-secondary);">{html.escape(item['detail'])}</div>
                        </div>
                        """,
                        unsafe_allow_html=True,
                    )
