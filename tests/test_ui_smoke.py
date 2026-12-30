"""End-to-end Streamlit UI smoke tests for FIELDLAB across all 6 sections, modal, and themes."""

from pathlib import Path
from streamlit.testing.v1 import AppTest

APP_PATH = Path(__file__).resolve().parent.parent / "app.py"


def test_landing_and_navigation_across_all_pages():
    at = AppTest.from_file(str(APP_PATH), default_timeout=15)
    at.run()
    assert not at.exception

    # Click Get Started on Landing page -> Dashboard
    at.button(key="landing_get_started").click().run()
    assert not at.exception
    assert at.session_state["show_landing"] is False
    assert at.session_state["current_page"] == "Dashboard"

    # Open Textbook Note modal on Dashboard
    at.button(key="btn_textbook_note").click().run()
    assert not at.exception

    # Toggle Dark Theme and back
    at.button(key="topbar_theme_toggle").click().run()
    assert not at.exception
    assert at.session_state["theme_name"] == "StatViz Dark (Obsidian)"
    at.button(key="topbar_theme_toggle").click().run()
    assert not at.exception

    # Visit Section 1: Field Checker & click preset Z_6
    at.button(key="nav_field_checker").click().run()
    assert not at.exception
    at.button(key="fc_preset_6").click().run()
    assert not at.exception
    assert at.session_state["fc_modulus"] == 6

    # Visit Section 2: Secret Message Cipher, Encrypt, then Clear
    at.button(key="nav_cipher").click().run()
    assert not at.exception
    at.button(key="cipher_encrypt_btn").click().run()
    assert not at.exception
    assert at.session_state["cipher_last_encrypt"] is not None
    at.button(key="cipher_clear_btn").click().run()
    assert not at.exception
    assert at.session_state["cipher_last_encrypt"] is None

    # Visit Section 3: Scalars & Vectors
    at.button(key="nav_vectors").click().run()
    assert not at.exception

    # Visit Section 4: Learn Mathematics
    at.button(key="nav_learning").click().run()
    assert not at.exception

    # Visit Section 5: About Project
    at.button(key="nav_about").click().run()
    assert not at.exception

    # Visit Section 6: Executive Summary Report via sidebar
    at.button(key="nav_report").click().run()
    assert not at.exception
    assert at.session_state["current_page"] == "Executive Summary Report"

    # Return to Home & Overview and verify real activity log was populated
    at.button(key="nav_dashboard").click().run()
    assert not at.exception
    assert len(at.session_state["activity_log"]) >= 2
