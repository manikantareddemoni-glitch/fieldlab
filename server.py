"""Starlette + Uvicorn backend serving FIELDLAB mathematical APIs and the compiled React UI."""

from __future__ import annotations

from dataclasses import asdict
from pathlib import Path
from typing import Any

import numpy as np
from starlette.applications import Starlette
from starlette.middleware.cors import CORSMiddleware
from starlette.requests import Request
from starlette.responses import FileResponse, JSONResponse
from starlette.routing import Mount, Route
from starlette.staticfiles import StaticFiles

from cipher import decrypt_message, encrypt_message, validate_cipher_key
from config import (
    ALPHABET_26,
    ALPHABET_29,
    ALPHABET_OPTIONS,
    APP_FULL_TITLE,
    APP_NAME,
    MODULE_NAME,
    SUBJECT_NAME,
    SYLLABUS_TOPICS,
    TECH_STACK,
    TEXTBOOK_NOTES,
)
from field_checker import verify_field
from vector_operations import analyze_vectors

FRONTEND_DIST = Path(__file__).resolve().parent / "frontend" / "dist"


def _serialize_numpy(obj: Any) -> Any:
    """Recursively convert NumPy arrays and dataclasses into JSON-safe Python values."""
    if isinstance(obj, np.ndarray):
        return [float(x) for x in obj.tolist()]
    if isinstance(obj, (np.floating, np.integer)):
        return obj.item()
    if isinstance(obj, dict):
        return {k: _serialize_numpy(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_serialize_numpy(v) for v in obj]
    return obj


async def api_meta(_: Request) -> JSONResponse:
    """Return app metadata, alphabets, textbook notes, and syllabus topics."""
    return JSONResponse(
        {
            "app_name": APP_NAME,
            "app_full_title": APP_FULL_TITLE,
            "subject_name": SUBJECT_NAME,
            "module_name": MODULE_NAME,
            "tech_stack": TECH_STACK,
            "alphabets": ALPHABET_OPTIONS,
            "syllabus_topics": SYLLABUS_TOPICS,
            "textbook_notes": TEXTBOOK_NOTES,
        }
    )


async def api_field_check(request: Request) -> JSONResponse:
    """Verify field axioms, inverses, and Cayley tables for Z_n."""
    try:
        payload = await request.json()
        n = int(payload.get("n", 5))
        if n < 1 or n > 50:
            return JSONResponse({"error": "Modulus n must be between 1 and 50."}, status_code=400)
        res = verify_field(n)
        return JSONResponse(_serialize_numpy(asdict(res)))
    except (ValueError, TypeError) as exc:
        return JSONResponse({"error": str(exc)}, status_code=400)


async def api_cipher_validate(request: Request) -> JSONResponse:
    """Validate Affine cipher keys (a, b) modulo m."""
    try:
        payload = await request.json()
        a = int(payload.get("a", 5))
        b = int(payload.get("b", 8))
        alphabet_key = payload.get("alphabet_mode", "29")
        alphabet = ALPHABET_26 if str(alphabet_key) == "26" else ALPHABET_29
        res = validate_cipher_key(a, b, len(alphabet))
        data = asdict(res)
        data["alphabet"] = alphabet
        return JSONResponse(data)
    except (ValueError, TypeError) as exc:
        return JSONResponse({"error": str(exc)}, status_code=400)


async def api_cipher_run(request: Request) -> JSONResponse:
    """Run Affine cipher encryption (with verification decryption) or direct decryption."""
    try:
        payload = await request.json()
        mode = str(payload.get("mode", "encrypt")).lower()
        text = str(payload.get("text", ""))
        a = int(payload.get("a", 5))
        b = int(payload.get("b", 8))
        alphabet_key = payload.get("alphabet_mode", "29")
        alphabet = ALPHABET_26 if str(alphabet_key) == "26" else ALPHABET_29

        if mode == "decrypt":
            dec = decrypt_message(text, a, b, alphabet=alphabet)
            return JSONResponse({"encrypt": None, "decrypt": asdict(dec)})

        enc = encrypt_message(text, a, b, alphabet=alphabet)
        dec_verify = decrypt_message(enc.output_text, a, b, alphabet=alphabet)
        return JSONResponse({"encrypt": asdict(enc), "decrypt": asdict(dec_verify)})
    except (ValueError, TypeError) as exc:
        return JSONResponse({"error": str(exc)}, status_code=400)


async def api_vectors_analyze(request: Request) -> JSONResponse:
    """Compute NumPy vector algebra for vectors A, B and scalar k."""
    try:
        payload = await request.json()
        vec_a = [float(x) for x in payload.get("vector_a", [3.0, 4.0, 2.0])]
        vec_b = [float(x) for x in payload.get("vector_b", [1.0, -2.0, 3.0])]
        scalar = float(payload.get("scalar", 2.0))
        res = analyze_vectors(vec_a, vec_b, scalar=scalar)
        return JSONResponse(_serialize_numpy(asdict(res)))
    except (ValueError, TypeError) as exc:
        return JSONResponse({"error": str(exc)}, status_code=400)


async def serve_spa(request: Request) -> Any:
    """Serve built React SPA index.html or fallback message if frontend is not built yet."""
    req_path = request.path_params.get("full_path", "").lstrip("/")
    if req_path.startswith("_stcore"):
        return JSONResponse({"detail": "Not found"}, status_code=404)
    index_file = FRONTEND_DIST / "index.html"
    if not index_file.exists():
        return JSONResponse(
            {"status": "backend_ready", "message": "Run frontend build to serve the web UI."},
            status_code=200,
        )
    if req_path:
        candidate = (FRONTEND_DIST / req_path).resolve()
        if candidate.is_file() and str(candidate).startswith(str(FRONTEND_DIST.resolve())):
            return FileResponse(candidate)
    return FileResponse(index_file, headers={"Cache-Control": "no-store"})


routes: list[Route | Mount] = [
    Route("/api/meta", api_meta, methods=["GET"]),
    Route("/api/field-check", api_field_check, methods=["POST"]),
    Route("/api/cipher/validate", api_cipher_validate, methods=["POST"]),
    Route("/api/cipher/run", api_cipher_run, methods=["POST"]),
    Route("/api/vectors/analyze", api_vectors_analyze, methods=["POST"]),
]

if (FRONTEND_DIST / "assets").is_dir():
    routes.append(Mount("/assets", StaticFiles(directory=str(FRONTEND_DIST / "assets")), name="assets"))

routes.append(Route("/{full_path:path}", serve_spa, methods=["GET"]))

app = Starlette(debug=False, routes=routes)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("server:app", host="0.0.0.0", port=8501, reload=False)
