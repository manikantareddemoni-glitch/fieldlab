"""Core number-theory and finite-field arithmetic utilities for Z_n."""

from __future__ import annotations

import math


def validate_modulus(n: int, min_value: int = 1) -> int:
    """Validate that n is an integer >= min_value."""
    if isinstance(n, bool) or not isinstance(n, int):
        raise ValueError(f"Modulus must be an integer, received {type(n).__name__}.")
    if n < min_value:
        raise ValueError(f"Modulus must be >= {min_value}, received {n}.")
    return n


def is_prime(n: int) -> bool:
    """Return True if integer n is a prime number, False otherwise."""
    if isinstance(n, bool) or not isinstance(n, int) or n < 2:
        return False
    if n in (2, 3):
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    limit = math.isqrt(n)
    divisor = 5
    while divisor <= limit:
        if n % divisor == 0 or n % (divisor + 2) == 0:
            return False
        divisor += 6
    return True


def gcd(a: int, b: int) -> int:
    """Compute the greatest common divisor of integers a and b."""
    a_val = abs(int(a))
    b_val = abs(int(b))
    while b_val != 0:
        a_val, b_val = b_val, a_val % b_val
    return a_val


def extended_gcd(a: int, b: int) -> tuple[int, int, int]:
    """Return (g, x, y) satisfying a*x + b*y = g = gcd(a, b)."""
    old_r, r = int(a), int(b)
    old_s, s = 1, 0
    old_t, t = 0, 1

    while r != 0:
        quotient = old_r // r
        old_r, r = r, old_r - quotient * r
        old_s, s = s, old_s - quotient * s
        old_t, t = t, old_t - quotient * t

    if old_r < 0:
        old_r, old_s, old_t = -old_r, -old_s, -old_t
    return old_r, old_s, old_t


def mod_inverse(a: int, m: int) -> int:
    """Compute the multiplicative inverse of a modulo m using Extended Euclid.

    Raises:
        ValueError: If m <= 1 or gcd(a, m) != 1.
    """
    m = validate_modulus(m, min_value=2)
    a_mod = int(a) % m
    g, x, _ = extended_gcd(a_mod, m)
    if g != 1:
        raise ValueError(
            f"No multiplicative inverse exists for {a_mod} mod {m} because gcd({a_mod}, {m}) = {g} != 1."
        )
    return x % m


def z_n_elements(n: int) -> list[int]:
    """Return the elements [0, 1, ..., n - 1] of Z_n."""
    n = validate_modulus(n, min_value=1)
    return list(range(n))


def addition_table(n: int) -> list[list[int]]:
    """Generate the n x n Cayley addition table for (Z_n, + mod n)."""
    n = validate_modulus(n, min_value=1)
    return [[(i + j) % n for j in range(n)] for i in range(n)]


def multiplication_table(n: int) -> list[list[int]]:
    """Generate the n x n Cayley multiplication table for (Z_n, * mod n)."""
    n = validate_modulus(n, min_value=1)
    return [[(i * j) % n for j in range(n)] for i in range(n)]


def multiplicative_inverse_table(n: int) -> list[dict[str, object]]:
    """Return inverse metadata for every element a in Z_n."""
    n = validate_modulus(n, min_value=1)
    rows: list[dict[str, object]] = []
    for a in range(n):
        if a == 0:
            rows.append(
                {
                    "element": 0,
                    "gcd_with_n": n,
                    "inverse": None,
                    "has_inverse": False,
                    "reason": "0 has no multiplicative inverse in any field (0 * x = 0 != 1).",
                }
            )
            continue

        g = gcd(a, n)
        if n > 1 and g == 1:
            inv = mod_inverse(a, n)
            rows.append(
                {
                    "element": a,
                    "gcd_with_n": 1,
                    "inverse": inv,
                    "has_inverse": True,
                    "reason": f"{a} * {inv} = {a * inv} == 1 (mod {n})",
                }
            )
        else:
            rows.append(
                {
                    "element": a,
                    "gcd_with_n": g,
                    "inverse": None,
                    "has_inverse": False,
                    "reason": f"gcd({a}, {n}) = {g} != 1, so {a} is not coprime to {n}.",
                }
            )
    return rows


def elements_without_inverses(n: int) -> list[int]:
    """Return non-zero elements in Z_n that lack a multiplicative inverse."""
    n = validate_modulus(n, min_value=1)
    return [a for a in range(1, n) if gcd(a, n) != 1]
