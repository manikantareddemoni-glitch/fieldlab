"""Global StatViz-matching SaaS CSS styling for FIELDLAB (Light Studio & Dark Obsidian)."""

from __future__ import annotations

import streamlit as st


def _svg_mask_uri(path_markup: str) -> str:
    """Build a compact data-URI SVG string safe for CSS mask-image."""
    svg = (
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' "
        "stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>"
        f"{path_markup}</svg>"
    )
    encoded = (
        svg.replace("%", "%25")
        .replace("#", "%23")
        .replace("<", "%3C")
        .replace(">", "%3E")
        .replace(" ", "%20")
    )
    return f'url("data:image/svg+xml,{encoded}")'


_NAV_ICON_PATHS = {
    "dashboard": "<rect x='3' y='3' width='7' height='7' rx='1'/><rect x='14' y='3' width='7' height='7' rx='1'/><rect x='14' y='14' width='7' height='7' rx='1'/><rect x='3' y='14' width='7' height='7' rx='1'/>",
    "field_checker": "<path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/><path d='m9 12 2 2 4-4'/>",
    "cipher": "<rect width='18' height='11' x='3' y='11' rx='2' ry='2'/><path d='M7 11V7a5 5 0 0 1 10 0v4'/>",
    "vectors": "<path d='M7 17 17 7'/><path d='M7 7h10v10'/>",
    "learning": "<path d='M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z'/><path d='M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z'/>",
    "about": "<circle cx='12' cy='12' r='10'/><path d='M12 16v-4'/><path d='M12 8h.01'/>",
    "report": "<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><polyline points='14 2 14 8 20 8'/><line x1='16' y1='13' x2='8' y2='13'/><line x1='16' y1='17' x2='8' y2='17'/><polyline points='10 9 9 9 8 9'/>",
}


def inject_global_styles(theme: dict[str, str]) -> None:
    """Inject StatViz-matching CSS tokens, components, and Lucide SVG sidebar icons."""
    is_light = theme["mode"] == "light"

    shadow_xs = "0 1px 2px rgba(15, 23, 42, 0.05)" if is_light else "0 1px 3px rgba(0, 0, 0, 0.35)"
    shadow_card = (
        "0 1px 3px rgba(15, 23, 42, 0.05), 0 6px 20px rgba(15, 23, 42, 0.04)"
        if is_light
        else "0 10px 28px rgba(0, 0, 0, 0.45)"
    )
    shadow_hover = (
        "0 8px 24px rgba(79, 70, 229, 0.10), 0 2px 6px rgba(15, 23, 42, 0.05)"
        if is_light
        else "0 14px 36px rgba(0, 0, 0, 0.65), 0 0 22px rgba(99, 102, 241, 0.18)"
    )
    shadow_hero = (
        "0 10px 30px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)"
        if is_light
        else "0 18px 42px rgba(0, 0, 0, 0.55)"
    )

    input_bg = "#FFFFFF" if is_light else "#0F172A"
    tab_bg = "#F1F5F9" if is_light else "#0F172A"
    tab_active_bg = "#FFFFFF" if is_light else "#1E293B"
    sidebar_hover = "rgba(241, 245, 249, 0.85)" if is_light else "rgba(30, 41, 59, 0.65)"
    sidebar_inactive_text = "#475569" if is_light else "#94A3B8"
    sidebar_title_inactive = "#334155" if is_light else "#E2E8F0"
    sidebar_hover_text = "#0F172A" if is_light else "#F1F5F9"
    sidebar_active_bg = (
        "linear-gradient(to right, rgba(99, 102, 241, 0.14), rgba(139, 92, 246, 0.09))"
        if is_light
        else "linear-gradient(to right, rgba(99, 102, 241, 0.22), rgba(139, 92, 246, 0.14))"
    )
    sidebar_active_text = "#4F46E5" if is_light else "#818CF8"
    sidebar_active_border = "rgba(99, 102, 241, 0.30)" if is_light else "rgba(99, 102, 241, 0.45)"

    table_header_bg = "#F8FAFC" if is_light else "rgba(30, 41, 59, 0.65)"
    table_header_text = "#475569" if is_light else "#CBD5E1"
    table_row_hover = "rgba(248, 250, 252, 0.85)" if is_light else "rgba(30, 41, 59, 0.45)"

    pass_bg = "#D1FAE5" if is_light else "#022C22"
    pass_text = "#047857" if is_light else "#34D399"
    pass_border = "#A7F3D0" if is_light else "rgba(6, 95, 70, 0.7)"

    fail_bg = "#FFF1F2" if is_light else "#4C0519"
    fail_text = "#BE123C" if is_light else "#FDA4AF"
    fail_border = "#FDA4AF" if is_light else "#9F1239"

    pill_bg = "#EEF2FF" if is_light else "#1E1B4B"
    pill_text = "#4338CA" if is_light else "#A5B4FC"
    pill_border = "#C7D2FE" if is_light else "#3730A3"

    amber_bg = "rgba(255, 251, 235, 0.78)" if is_light else "rgba(69, 26, 3, 0.32)"
    amber_border = "#FDE68A" if is_light else "rgba(146, 64, 14, 0.6)"
    amber_text = "#78350F" if is_light else "#FDE68A"

    roadmap_bg = "rgba(248, 250, 252, 0.85)" if is_light else "rgba(15, 23, 42, 0.55)"
    cheatsheet_bg = (
        "linear-gradient(135deg, rgba(99, 102, 241, 0.09), rgba(168, 85, 247, 0.05), rgba(6, 182, 212, 0.09))"
        if is_light
        else "linear-gradient(135deg, rgba(99, 102, 241, 0.14), rgba(168, 85, 247, 0.08), rgba(6, 182, 212, 0.12))"
    )
    cheatsheet_text = "#475569" if is_light else "#94A3B8"
    modal_bg = "#FFFFFF" if is_light else "#0F172A"

    icon_rules = "\n".join(
        f"""
        section[data-testid="stSidebar"] .st-key-nav_{key} button::before {{
            -webkit-mask-image: {_svg_mask_uri(path)};
            mask-image: {_svg_mask_uri(path)};
        }}
        """
        for key, path in _NAV_ICON_PATHS.items()
    )

    css = f"""
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

    :root {{
        --fl-bg-primary: {theme["bg_primary"]};
        --fl-bg-secondary: {theme["bg_secondary"]};
        --fl-sidebar-bg: {theme["sidebar_bg"]};
        --fl-header-bg: {theme["header_bg"]};
        --fl-card-bg: {theme["card_bg"]};
        --fl-callout-bg: {theme["callout_bg"]};
        --fl-callout-border: {theme["callout_border"]};
        --fl-accent-1: {theme["accent_primary"]};
        --fl-accent-2: {theme["accent_secondary"]};
        --fl-accent-3: {theme["accent_tertiary"]};
        --fl-text: {theme["text_primary"]};
        --fl-text-secondary: {theme["text_secondary"]};
        --fl-muted: {theme["text_muted"]};
        --fl-border: {theme["border_color"]};
        --fl-border-subtle: {theme["border_subtle"]};
        --fl-amber: {theme["amber"]};
        --fl-amber-bg: {amber_bg};
        --fl-amber-border: {amber_border};
        --fl-amber-text: {amber_text};
        --fl-pill-bg: {pill_bg};
        --fl-pill-text: {pill_text};
        --fl-pill-border: {pill_border};
        --fl-pass-bg: {pass_bg};
        --fl-pass-text: {pass_text};
        --fl-pass-border: {pass_border};
        --fl-fail-bg: {fail_bg};
        --fl-fail-text: {fail_text};
        --fl-fail-border: {fail_border};
        --fl-cheatsheet-bg: {cheatsheet_bg};
        --fl-cheatsheet-text: {cheatsheet_text};
        --fl-roadmap-bg: {roadmap_bg};
    }}

    /* === Global Font Enforcement (Inter + JetBrains Mono) === */
    html, body, .stApp,
    [data-testid="stAppViewContainer"],
    [data-testid="stMarkdownContainer"],
    [data-testid="stMarkdownContainer"] p,
    [data-testid="stMarkdownContainer"] li,
    [data-testid="stMarkdownContainer"] div,
    [data-testid="stWidgetLabel"] p,
    .stButton button,
    .stDownloadButton button,
    input, textarea, select {{
        font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif !important;
        -webkit-font-smoothing: antialiased;
    }}

    .stApp {{
        background: var(--fl-bg-primary) !important;
        color: var(--fl-text) !important;
    }}

    /* StatViz max-w-7xl centered content container */
    [data-testid="stMainBlockContainer"] {{
        padding-top: 0.65rem !important;
        padding-bottom: 3rem !important;
        padding-left: 2rem !important;
        padding-right: 2rem !important;
        max-width: 1280px !important;
    }}

    /* Hide Streamlit header chrome while keeping sidebar toggle usable */
    header[data-testid="stHeader"] {{
        background: transparent !important;
        height: 0.5rem !important;
        min-height: 0.5rem !important;
    }}
    [data-testid="stToolbarActions"], .stAppDeployButton, footer, #MainMenu,
    [data-testid="stHeaderActionElements"], .stHeadingWithActionElements a {{
        display: none !important;
        visibility: hidden !important;
    }}

    /* === Typography === */
    h1, h2, h3, h4, .fl-display {{
        font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif !important;
        letter-spacing: -0.025em;
        color: var(--fl-text) !important;
    }}
    code, pre, .fl-mono, .fl-float-chip {{
        font-family: 'JetBrains Mono', 'Fira Code', monospace !important;
    }}

    [data-testid="stWidgetLabel"] p,
    [data-testid="stWidgetLabel"] label,
    .stRadio label,
    .stCheckbox label {{
        color: var(--fl-text-secondary) !important;
        font-weight: 700 !important;
        font-size: 0.72rem !important;
        letter-spacing: 0.04em;
        text-transform: uppercase;
    }}

    @keyframes flFadeSlideIn {{
        from {{ opacity: 0; transform: translateY(6px); }}
        to {{ opacity: 1; transform: translateY(0); }}
    }}
    .fl-animate-in {{
        animation: flFadeSlideIn 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
    }}

    /* === Fixed Left Sidebar (StatViz 288px) === */
    section[data-testid="stSidebar"] {{
        background: var(--fl-sidebar-bg) !important;
        border-right: 1px solid var(--fl-border) !important;
        min-width: 288px !important;
        max-width: 288px !important;
    }}
    section[data-testid="stSidebar"] [data-testid="stSidebarContent"] {{
        padding: 0 0.75rem 0.9rem 0.75rem !important;
    }}
    section[data-testid="stSidebar"] [data-testid="stVerticalBlock"] {{
        gap: 0.24rem !important;
    }}

    .fl-stage-label {{
        display: block;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--fl-muted);
        padding: 0.72rem 0.5rem 0.22rem 0.5rem;
        margin: 0;
        line-height: 1.25;
    }}

    section[data-testid="stSidebar"] div.stButton {{
        margin: 0 !important;
    }}

    section[data-testid="stSidebar"] div.stButton > button {{
        display: flex !important;
        flex-direction: row !important;
        align-items: flex-start !important;
        justify-content: flex-start !important;
        gap: 0.625rem !important;
        text-align: left !important;
        background: transparent !important;
        border: 1px solid transparent !important;
        border-radius: 12px !important;
        padding: 0.48rem 0.72rem !important;
        color: {sidebar_inactive_text} !important;
        box-shadow: none !important;
        min-height: 2.45rem !important;
        transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease !important;
    }}
    section[data-testid="stSidebar"] div.stButton > button::before {{
        content: "";
        display: inline-block;
        width: 16px;
        height: 16px;
        min-width: 16px;
        margin-top: 2px;
        background-color: currentColor;
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-position: center;
        -webkit-mask-size: contain;
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: contain;
        flex-shrink: 0;
    }}
    {icon_rules}

    section[data-testid="stSidebar"] .st-key-nav_dashboard button {{
        align-items: center !important;
        min-height: 2.3rem !important;
        padding: 0.5rem 0.75rem !important;
        margin-bottom: 0.25rem !important;
    }}
    section[data-testid="stSidebar"] .st-key-nav_dashboard button::before {{
        margin-top: 0 !important;
    }}
    section[data-testid="stSidebar"] .st-key-nav_dashboard button p {{
        font-size: 13px !important;
        font-weight: 600 !important;
        color: {sidebar_title_inactive} !important;
    }}

    section[data-testid="stSidebar"] div.stButton > button > div,
    section[data-testid="stSidebar"] div.stButton > button p {{
        width: 100% !important;
        text-align: left !important;
        justify-content: flex-start !important;
        margin: 0 !important;
        line-height: 1.32 !important;
        font-size: 10.5px !important;
        font-weight: 400 !important;
        color: var(--fl-muted) !important;
    }}
    section[data-testid="stSidebar"] div.stButton > button p::first-line {{
        font-size: 12.5px !important;
        font-weight: 600 !important;
        color: {sidebar_title_inactive} !important;
    }}
    section[data-testid="stSidebar"] div.stButton > button:hover {{
        background: {sidebar_hover} !important;
        color: {sidebar_hover_text} !important;
        border-color: transparent !important;
    }}
    section[data-testid="stSidebar"] div.stButton > button:hover p::first-line {{
        color: {sidebar_hover_text} !important;
    }}

    /* Solid Indigo Pill ONLY for Home & Overview when active */
    section[data-testid="stSidebar"] .st-key-nav_dashboard button[kind="primary"] {{
        background: #4F46E5 !important;
        color: #FFFFFF !important;
        border: none !important;
        box-shadow: 0 4px 10px -1px rgba(79, 70, 229, 0.30) !important;
    }}
    section[data-testid="stSidebar"] .st-key-nav_dashboard button[kind="primary"] *,
    section[data-testid="stSidebar"] .st-key-nav_dashboard button[kind="primary"] p,
    section[data-testid="stSidebar"] .st-key-nav_dashboard button[kind="primary"] p::first-line {{
        color: #FFFFFF !important;
        font-size: 13px !important;
        font-weight: 600 !important;
    }}

    /* Soft Gradient Indigo Pill for Active Stage Items (Exact StatViz Pattern) */
    section[data-testid="stSidebar"] div.stButton:not(.st-key-nav_dashboard) button[kind="primary"] {{
        background: {sidebar_active_bg} !important;
        border: 1px solid {sidebar_active_border} !important;
        color: {sidebar_active_text} !important;
        box-shadow: none !important;
    }}
    section[data-testid="stSidebar"] div.stButton:not(.st-key-nav_dashboard) button[kind="primary"] p::first-line {{
        color: {sidebar_active_text} !important;
        font-weight: 700 !important;
    }}

    /* === Sticky Glassmorphic Top Header Bar (StatViz h-16) === */
    .st-key-fl_topbar_bar {{
        position: sticky !important;
        top: 0.45rem !important;
        z-index: 30 !important;
        background: var(--fl-header-bg) !important;
        backdrop-filter: blur(22px) !important;
        -webkit-backdrop-filter: blur(22px) !important;
        border: 1px solid var(--fl-border) !important;
        border-radius: 16px !important;
        padding: 0.55rem 1.15rem !important;
        margin-bottom: 1.25rem !important;
        box-shadow: {shadow_xs} !important;
    }}
    .st-key-fl_topbar_bar [data-testid="stVerticalBlockBorderWrapper"] {{
        background: transparent !important;
        border: none !important;
        padding: 0 !important;
        box-shadow: none !important;
    }}
    .st-key-fl_topbar_bar [data-testid="stHorizontalBlock"] {{
        align-items: center !important;
    }}
    .st-key-fl_topbar_bar [data-testid="stMarkdownContainer"] p {{
        margin: 0 !important;
    }}
    .st-key-fl_topbar_bar div.stButton > button {{
        border-radius: 11px !important;
        padding: 0.38rem 0.78rem !important;
        font-size: 12px !important;
        min-height: 2.05rem !important;
        box-shadow: {shadow_xs} !important;
    }}
    .st-key-topbar_student_mode button[kind="primary"] {{
        background: #4F46E5 !important;
        border: none !important;
        box-shadow: 0 2px 8px rgba(79, 70, 229, 0.25) !important;
    }}

    .fl-context-chip {{
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.3rem 0.68rem;
        border-radius: 9px;
        background: rgba(99, 102, 241, 0.10);
        border: 1px solid rgba(99, 102, 241, 0.22);
        font-size: 12px;
        font-weight: 600;
        color: var(--fl-pill-text);
        white-space: nowrap;
    }}

    /* === Textbook Note Inline Pill Button (Header Row) === */
    .st-key-btn_textbook_note button {{
        background: var(--fl-pill-bg) !important;
        border: 1px solid var(--fl-pill-border) !important;
        color: var(--fl-pill-text) !important;
        border-radius: 9999px !important;
        padding: 0.26rem 0.78rem !important;
        font-size: 12px !important;
        font-weight: 600 !important;
        min-height: 1.9rem !important;
        white-space: nowrap !important;
        box-shadow: none !important;
    }}
    .st-key-btn_textbook_note button:hover {{
        filter: brightness(0.97);
        border-color: var(--fl-accent-1) !important;
    }}

    /* === StatViz Student Guide Banner (rounded-3xl) === */
    .st-key-fl_stage_callout {{
        background: var(--fl-callout-bg) !important;
        border: 1px solid var(--fl-callout-border) !important;
        border-radius: 24px !important;
        padding: 1.15rem 1.45rem !important;
        margin-bottom: 1.25rem !important;
        box-shadow: {shadow_xs} !important;
    }}
    .st-key-fl_stage_callout [data-testid="stVerticalBlockBorderWrapper"] {{
        background: transparent !important;
        border: none !important;
        padding: 0 !important;
        box-shadow: none !important;
    }}
    .st-key-fl_stage_callout [data-testid="stHorizontalBlock"] {{
        align-items: center !important;
    }}
    .st-key-fl_stage_callout [data-testid="stMarkdownContainer"] p {{
        margin: 0 !important;
    }}
    .st-key-fl_stage_callout div.stButton > button[kind="primary"] {{
        border-radius: 16px !important;
        padding: 0.65rem 1.1rem !important;
        font-size: 13px !important;
        background: #4F46E5 !important;
        box-shadow: 0 4px 12px rgba(79, 70, 229, 0.28) !important;
    }}
    .fl-callout-inner {{
        display: flex;
        align-items: flex-start;
        gap: 1rem;
    }}
    .fl-callout-icon {{
        width: 40px;
        height: 40px;
        min-width: 40px;
        border-radius: 12px;
        background: linear-gradient(135deg, #4F46E5, #7C3AED);
        color: #FFFFFF;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.05rem;
        box-shadow: 0 4px 10px rgba(79, 70, 229, 0.22);
    }}

    /* === StatViz Cards & Containers (rounded-3xl / rounded-2xl) === */
    [data-testid="stVerticalBlockBorderWrapper"] {{
        background: var(--fl-card-bg) !important;
        border: 1px solid var(--fl-border) !important;
        border-radius: 24px !important;
        padding: 1.35rem 1.45rem !important;
        box-shadow: {shadow_card} !important;
        transition: border-color 0.2s ease, box-shadow 0.2s ease !important;
    }}
    [data-testid="stVerticalBlockBorderWrapper"]:hover {{
        border-color: var(--fl-callout-border) !important;
        box-shadow: {shadow_hover} !important;
    }}

    .fl-card {{
        background: var(--fl-card-bg);
        border: 1px solid var(--fl-border);
        border-radius: 16px;
        padding: 1.15rem 1.25rem;
        box-shadow: {shadow_xs};
        transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        margin-bottom: 0.9rem;
    }}
    .fl-card:hover {{
        transform: translateY(-2px);
        box-shadow: {shadow_hover};
        border-color: var(--fl-callout-border);
    }}
    .fl-card-lg {{
        background: var(--fl-card-bg);
        border: 1px solid var(--fl-border);
        border-radius: 24px;
        padding: 1.45rem 1.65rem;
        box-shadow: {shadow_card};
        margin-bottom: 1rem;
    }}

    .fl-hero-card {{
        background: {theme["hero_bg"]};
        border: 1px solid var(--fl-border);
        border-radius: 24px;
        padding: 2rem 2.25rem;
        box-shadow: {shadow_hero};
        animation: flFadeSlideIn 0.3s ease both;
    }}

    .fl-roadmap-shell {{
        background: var(--fl-roadmap-bg);
        border: 1px solid var(--fl-border);
        border-radius: 24px;
        padding: 1.65rem;
        margin-top: 0.75rem;
    }}

    .fl-gradient-text {{
        background: linear-gradient(100deg, #4F46E5 0%, #7C3AED 55%, #06B6D4 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-weight: 800;
    }}

    /* Semantic Pills */
    .fl-badge {{
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.22rem 0.68rem;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        border: 1px solid var(--fl-pill-border);
        background: var(--fl-pill-bg);
        color: var(--fl-pill-text);
    }}
    .fl-pill-pass {{
        display: inline-flex;
        align-items: center;
        gap: 0.28rem;
        padding: 0.22rem 0.68rem;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: var(--fl-pass-text);
        background: var(--fl-pass-bg);
        border: 1px solid var(--fl-pass-border);
    }}
    .fl-pill-fail {{
        display: inline-flex;
        align-items: center;
        gap: 0.28rem;
        padding: 0.22rem 0.68rem;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: var(--fl-fail-text);
        background: var(--fl-fail-bg);
        border: 1px solid var(--fl-fail-border);
    }}
    .fl-pill-amber {{
        display: inline-flex;
        align-items: center;
        gap: 0.28rem;
        padding: 0.22rem 0.68rem;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: var(--fl-amber-text);
        background: var(--fl-amber-bg);
        border: 1px solid var(--fl-amber-border);
    }}

    .fl-stat-label {{
        font-size: 10.5px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--fl-muted);
        font-weight: 700;
    }}
    .fl-stat-value {{
        font-family: 'JetBrains Mono', 'Fira Code', monospace !important;
        font-size: 1.78rem;
        font-weight: 800;
        color: var(--fl-text);
        margin-top: 0.3rem;
        line-height: 1.15;
    }}
    .fl-icon-circle {{
        width: 32px;
        height: 32px;
        border-radius: 10px;
        background: var(--fl-pill-bg);
        color: var(--fl-accent-1);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.88rem;
    }}

    /* Formula Pills */
    .fl-float-wrap {{
        display: flex;
        flex-wrap: wrap;
        gap: 0.45rem;
        margin: 0.7rem 0 0.85rem 0;
    }}
    .fl-float-chip {{
        padding: 0.3rem 0.68rem;
        border-radius: 9px;
        background: var(--fl-pill-bg);
        border: 1px solid var(--fl-pill-border);
        color: var(--fl-pill-text);
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
    }}

    /* === Main Content Buttons & Download Buttons === */
    div.stButton > button,
    div.stDownloadButton > button {{
        background: var(--fl-card-bg);
        color: var(--fl-text);
        border: 1px solid var(--fl-border-subtle);
        border-radius: 12px;
        padding: 0.5rem 0.95rem;
        font-size: 13px;
        font-weight: 600;
        box-shadow: {shadow_xs};
        transition: all 0.16s ease;
    }}
    div.stButton > button:hover,
    div.stDownloadButton > button:hover {{
        border-color: var(--fl-accent-1);
        color: var(--fl-accent-1);
        background: var(--fl-pill-bg);
    }}
    div.stButton > button[kind="primary"] {{
        background: #4F46E5;
        color: #FFFFFF !important;
        border: none;
        font-weight: 600;
        box-shadow: 0 4px 10px -1px rgba(79, 70, 229, 0.28);
    }}
    div.stButton > button[kind="primary"] * {{
        color: #FFFFFF !important;
    }}
    div.stButton > button[kind="primary"]:hover {{
        background: #6366F1 !important;
        box-shadow: 0 6px 16px rgba(79, 70, 229, 0.34);
        color: #FFFFFF !important;
    }}

    /* === Inputs, Selects, Tabs & Dialog Modals === */
    [data-baseweb="input"], [data-baseweb="textarea"], [data-baseweb="select"] > div {{
        background-color: {input_bg} !important;
        border-color: var(--fl-border-subtle) !important;
        border-radius: 12px !important;
        color: var(--fl-text) !important;
    }}
    [data-baseweb="input"] input, [data-baseweb="textarea"] textarea {{
        color: var(--fl-text) !important;
    }}
    [data-baseweb="input"]:focus-within, [data-baseweb="textarea"]:focus-within {{
        border-color: var(--fl-accent-1) !important;
        box-shadow: 0 0 0 2px var(--fl-callout-border) !important;
    }}
    span[data-baseweb="tag"],
    [data-testid="stMultiSelect"] span[data-baseweb="tag"] {{
        background-color: var(--fl-pill-bg) !important;
        color: var(--fl-pill-text) !important;
        border: 1px solid var(--fl-pill-border) !important;
        border-radius: 8px !important;
    }}
    span[data-baseweb="tag"] *,
    [data-testid="stMultiSelect"] span[data-baseweb="tag"] * {{
        color: var(--fl-pill-text) !important;
        fill: var(--fl-pill-text) !important;
        font-weight: 600 !important;
        font-size: 12px !important;
    }}

    .stTabs [data-baseweb="tab-list"] {{
        gap: 0.35rem;
        background: {tab_bg};
        padding: 0.32rem;
        border-radius: 14px;
        border: 1px solid var(--fl-border);
    }}
    .stTabs [data-baseweb="tab"] {{
        border-radius: 10px !important;
        padding: 0.45rem 0.95rem !important;
        color: var(--fl-text-secondary) !important;
        font-weight: 600 !important;
        font-size: 13px !important;
    }}
    .stTabs [aria-selected="true"] {{
        background: {tab_active_bg} !important;
        color: var(--fl-text) !important;
        box-shadow: {shadow_xs} !important;
    }}
    .stTabs [data-baseweb="tab-highlight"] {{
        display: none !important;
    }}

    [data-testid="stExpander"] {{
        background: var(--fl-card-bg) !important;
        border: 1px solid var(--fl-border) !important;
        border-radius: 16px !important;
    }}

    /* Dialog Modal Styling */
    [data-testid="stDialog"] [role="dialog"] {{
        background: {modal_bg} !important;
        color: var(--fl-text) !important;
        border: 1px solid var(--fl-border-subtle) !important;
        border-radius: 24px !important;
    }}

    /* === StatViz Precision Tables (rounded-3xl) === */
    .fl-table-wrap {{
        overflow-x: auto;
        border-radius: 24px;
        border: 1px solid var(--fl-border);
        background: var(--fl-card-bg);
        padding: 0;
        box-shadow: {shadow_xs};
    }}
    table.fl-matrix {{
        width: 100%;
        border-collapse: collapse;
        font-family: 'JetBrains Mono', monospace !important;
        font-size: 0.82rem;
        text-align: center;
    }}
    table.fl-matrix th {{
        background: {table_header_bg};
        color: {table_header_text};
        padding: 0.72rem 0.9rem;
        border-bottom: 1px solid var(--fl-border);
        border-right: 1px solid var(--fl-border);
        font-weight: 600;
    }}
    table.fl-matrix td {{
        padding: 0.6rem 0.9rem;
        border-bottom: 1px solid var(--fl-border);
        border-right: 1px solid var(--fl-border);
        color: var(--fl-text);
    }}
    table.fl-matrix tr:last-child td {{
        border-bottom: none;
    }}
    table.fl-matrix th:last-child,
    table.fl-matrix td:last-child {{
        border-right: none;
    }}
    table.fl-matrix tbody tr:hover td {{
        background: {table_row_hover};
    }}
    table.fl-matrix td.fl-highlight-one {{
        background: var(--fl-pass-bg);
        color: var(--fl-pass-text);
        font-weight: 700;
    }}
    table.fl-matrix td.fl-highlight-zero {{
        background: var(--fl-fail-bg);
        color: var(--fl-fail-text);
    }}

    @media (max-width: 768px) {{
        [data-testid="stMainBlockContainer"] {{
            padding: 0.75rem 1rem 2rem 1rem !important;
        }}
        .fl-hero-card {{
            padding: 1.4rem 1.2rem;
        }}
        .fl-stat-value {{
            font-size: 1.45rem;
        }}
    }}
    </style>
    """
    st.markdown(css, unsafe_allow_html=True)
