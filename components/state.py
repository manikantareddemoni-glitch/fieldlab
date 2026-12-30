"""Session state management, navigation helpers, and real activity logging."""

from __future__ import annotations

from datetime import datetime
import streamlit as st

from config import NAV_ITEMS, THEMES


def init_session_state() -> None:
    """Initialize required Streamlit session state keys once."""
    if "show_landing" not in st.session_state:
        st.session_state["show_landing"] = True
    if "current_page" not in st.session_state:
        st.session_state["current_page"] = NAV_ITEMS[0]
    if "theme_name" not in st.session_state or st.session_state["theme_name"] not in THEMES:
        st.session_state["theme_name"] = list(THEMES.keys())[0]
    if "student_mode" not in st.session_state:
        st.session_state["student_mode"] = True
    if "activity_log" not in st.session_state:
        st.session_state["activity_log"] = []
    if "fc_modulus" not in st.session_state:
        st.session_state["fc_modulus"] = 5
    if "cipher_key_a" not in st.session_state:
        st.session_state["cipher_key_a"] = 5
    if "cipher_key_b" not in st.session_state:
        st.session_state["cipher_key_b"] = 8
    if "vec_dim_choice" not in st.session_state:
        st.session_state["vec_dim_choice"] = "3D (ℝ³)"


def navigate_to(page_name: str, exit_landing: bool = True) -> None:
    """Switch active page and optionally leave the landing screen."""
    if page_name in NAV_ITEMS:
        st.session_state["current_page"] = page_name
    if exit_landing:
        st.session_state["show_landing"] = False


def log_activity(module: str, action: str, detail: str) -> None:
    """Append a real mathematical operation to the session activity feed."""
    timestamp = datetime.now().strftime("%H:%M:%S")
    entry = {
        "time": timestamp,
        "module": module,
        "action": action,
        "detail": detail,
    }
    log = st.session_state.get("activity_log", [])
    if log and log[0]["module"] == module and log[0]["action"] == action and log[0]["detail"] == detail:
        return
    log.insert(0, entry)
    st.session_state["activity_log"] = log[:15]
