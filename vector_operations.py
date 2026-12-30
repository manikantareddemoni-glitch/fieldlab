"""NumPy-backed scalar and vector operations for R^2, R^3, and R^n."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Sequence

import numpy as np


@dataclass(frozen=True)
class NormalizationResult:
    """Result of vector normalization with explicit zero-vector handling."""

    vector: np.ndarray
    magnitude: float
    is_zero: bool
    unit_vector: np.ndarray | None
    message: str


@dataclass(frozen=True)
class VectorAnalysisResult:
    """Aggregated scalar and vector operation outputs."""

    dimension: int
    scalar: float
    vector_a: np.ndarray
    vector_b: np.ndarray
    addition: np.ndarray
    subtraction: np.ndarray
    scaled_a: np.ndarray
    scaled_b: np.ndarray
    dot_product: float
    magnitude_a: float
    magnitude_b: float
    norm_a: NormalizationResult
    norm_b: NormalizationResult
    angle_degrees: float | None


def parse_vector(values: Sequence[float]) -> np.ndarray:
    """Convert a numeric sequence into a finite 1-D float64 NumPy vector."""
    arr = np.asarray(values, dtype=np.float64)
    if arr.ndim != 1 or arr.size == 0:
        raise ValueError("Vector must be a non-empty 1-D sequence of numbers.")
    if not np.all(np.isfinite(arr)):
        raise ValueError("Vector components must be finite numbers.")
    return arr


def _ensure_same_dimension(a: np.ndarray, b: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    vec_a = parse_vector(a)
    vec_b = parse_vector(b)
    if vec_a.shape != vec_b.shape:
        raise ValueError(
            f"Dimension mismatch: Vector A has dimension {vec_a.size}, "
            f"while Vector B has dimension {vec_b.size}."
        )
    return vec_a, vec_b


def vector_add(a: Sequence[float] | np.ndarray, b: Sequence[float] | np.ndarray) -> np.ndarray:
    """Return vector sum A + B."""
    vec_a, vec_b = _ensure_same_dimension(np.asarray(a), np.asarray(b))
    return np.add(vec_a, vec_b)


def vector_subtract(a: Sequence[float] | np.ndarray, b: Sequence[float] | np.ndarray) -> np.ndarray:
    """Return vector difference A - B."""
    vec_a, vec_b = _ensure_same_dimension(np.asarray(a), np.asarray(b))
    return np.subtract(vec_a, vec_b)


def scalar_multiply(scalar: float, v: Sequence[float] | np.ndarray) -> np.ndarray:
    """Return scaled vector k * v."""
    if not np.isfinite(scalar):
        raise ValueError("Scalar must be a finite number.")
    vec = parse_vector(v)
    return np.multiply(float(scalar), vec)


def dot_product(a: Sequence[float] | np.ndarray, b: Sequence[float] | np.ndarray) -> float:
    """Return Euclidean inner (dot) product A . B."""
    vec_a, vec_b = _ensure_same_dimension(np.asarray(a), np.asarray(b))
    return float(np.dot(vec_a, vec_b))


def vector_magnitude(v: Sequence[float] | np.ndarray) -> float:
    """Return Euclidean norm ||v||_2."""
    vec = parse_vector(v)
    return float(np.linalg.norm(vec))


def normalize_vector(v: Sequence[float] | np.ndarray, tol: float = 1e-12) -> NormalizationResult:
    """Normalize vector v into a unit vector u = v / ||v||, handling zero vectors safely."""
    vec = parse_vector(v)
    mag = float(np.linalg.norm(vec))
    if mag <= tol:
        return NormalizationResult(
            vector=vec,
            magnitude=0.0,
            is_zero=True,
            unit_vector=None,
            message="Zero vector (||v|| = 0) cannot be normalized because division by zero is undefined.",
        )

    unit = vec / mag
    return NormalizationResult(
        vector=vec,
        magnitude=mag,
        is_zero=False,
        unit_vector=unit,
        message=f"Unit vector computed by dividing each component by ||v|| = {mag:.4f}.",
    )


def analyze_vectors(
    a: Sequence[float] | np.ndarray,
    b: Sequence[float] | np.ndarray,
    scalar: float,
) -> VectorAnalysisResult:
    """Compute all scalar and vector operations for vectors A, B and scalar k."""
    vec_a, vec_b = _ensure_same_dimension(np.asarray(a), np.asarray(b))
    if not np.isfinite(scalar):
        raise ValueError("Scalar must be a finite number.")
    k = float(scalar)

    add_vec = vector_add(vec_a, vec_b)
    sub_vec = vector_subtract(vec_a, vec_b)
    scaled_a = scalar_multiply(k, vec_a)
    scaled_b = scalar_multiply(k, vec_b)
    dot_val = dot_product(vec_a, vec_b)
    norm_a = normalize_vector(vec_a)
    norm_b = normalize_vector(vec_b)

    angle_deg: float | None = None
    if not norm_a.is_zero and not norm_b.is_zero:
        cosine = np.clip(dot_val / (norm_a.magnitude * norm_b.magnitude), -1.0, 1.0)
        angle_deg = float(np.degrees(np.arccos(cosine)))

    return VectorAnalysisResult(
        dimension=int(vec_a.size),
        scalar=k,
        vector_a=vec_a,
        vector_b=vec_b,
        addition=add_vec,
        subtraction=sub_vec,
        scaled_a=scaled_a,
        scaled_b=scaled_b,
        dot_product=dot_val,
        magnitude_a=norm_a.magnitude,
        magnitude_b=norm_b.magnitude,
        norm_a=norm_a,
        norm_b=norm_b,
        angle_degrees=angle_deg,
    )
