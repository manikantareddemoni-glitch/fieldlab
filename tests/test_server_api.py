"""ASGI integration tests for the Starlette backend endpoints."""

import json
import anyio
import pytest

from server import app


async def _asgi_request(method: str, path: str, body: dict | None = None) -> tuple[int, dict]:
    raw_body = json.dumps(body).encode("utf-8") if body is not None else b""
    headers = [(b"content-type", b"application/json")] if body is not None else []
    scope = {
        "type": "http",
        "asgi": {"version": "3.0"},
        "http_version": "1.1",
        "method": method,
        "scheme": "http",
        "path": path,
        "raw_path": path.encode("utf-8"),
        "query_string": b"",
        "headers": headers,
        "server": ("127.0.0.1", 8501),
    }

    sent_once = False
    response_status = 500
    response_chunks: list[bytes] = []

    async def receive() -> dict:
        nonlocal sent_once
        if not sent_once:
            sent_once = True
            return {"type": "http.request", "body": raw_body, "more_body": False}
        return {"type": "http.disconnect"}

    async def send(message: dict) -> None:
        nonlocal response_status
        if message["type"] == "http.response.start":
            response_status = message["status"]
        elif message["type"] == "http.response.body":
            response_chunks.append(message.get("body", b""))

    await app(scope, receive, send)
    return response_status, json.loads(b"".join(response_chunks).decode("utf-8"))


async def _asgi_raw(method: str, path: str) -> tuple[int, bytes]:
    scope = {
        "type": "http",
        "asgi": {"version": "3.0"},
        "http_version": "1.1",
        "method": method,
        "scheme": "http",
        "path": path,
        "raw_path": path.encode("utf-8"),
        "query_string": b"",
        "headers": [],
        "server": ("127.0.0.1", 8501),
    }
    sent_once = False
    done_event = anyio.Event()
    response_status = 500
    response_chunks: list[bytes] = []

    async def receive() -> dict:
        nonlocal sent_once
        if not sent_once:
            sent_once = True
            return {"type": "http.request", "body": b"", "more_body": False}
        await done_event.wait()
        return {"type": "http.disconnect"}

    async def send(message: dict) -> None:
        nonlocal response_status
        if message["type"] == "http.response.start":
            response_status = message["status"]
        elif message["type"] == "http.response.body":
            response_chunks.append(message.get("body", b""))
            if not message.get("more_body", False):
                done_event.set()

    await app(scope, receive, send)
    return response_status, b"".join(response_chunks)


def test_api_meta_and_math_endpoints():
    async def _run():
        status, html_bytes = await _asgi_raw("GET", "/")
        assert status == 200
        assert b"FieldLab" in html_bytes

        status, meta = await _asgi_request("GET", "/api/meta")
        assert status == 200
        assert meta["app_name"] == "FIELDLAB"
        assert len(meta["syllabus_topics"]) == 12
        assert meta["syllabus_topics"][10]["feature"].startswith("11.")
        assert meta["syllabus_topics"][11]["feature"].startswith("12.")

        status, fc = await _asgi_request("POST", "/api/field-check", {"n": 6})
        assert status == 200
        assert fc["is_field"] is False
        assert fc["non_invertible_elements"] == [2, 3, 4]

        status, c_data = await _asgi_request(
            "POST",
            "/api/cipher/run",
            {"mode": "encrypt", "text": "HELLO FIELDLAB?", "a": 5, "b": 8, "alphabet_mode": "29"},
        )
        assert status == 200
        assert c_data["decrypt"]["output_text"] == "HELLO FIELDLAB?"

        status, v_data = await _asgi_request(
            "POST",
            "/api/vectors/analyze",
            {"vector_a": [3, 4, 0], "vector_b": [0, 0, 1], "scalar": 2},
        )
        assert status == 200
        assert v_data["dot_product"] == 0.0
        assert v_data["magnitude_a"] == 5.0

    anyio.run(_run)
