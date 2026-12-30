"""Affine Cipher engine over customizable finite alphabets using modular arithmetic."""

from __future__ import annotations

from dataclasses import dataclass

from config import ALPHABET_29
from gf_math import gcd, mod_inverse


@dataclass(frozen=True)
class KeyValidationResult:
    """Validation report for Affine Cipher keys (a, b) over modulus m."""

    is_valid: bool
    a: int
    b: int
    modulus: int
    gcd_value: int
    a_inverse: int | None
    message: str


@dataclass(frozen=True)
class CipherStep:
    """Single-character transformation trace."""

    position: int
    input_char: str
    input_index: int
    output_index: int
    output_char: str
    formula: str


@dataclass(frozen=True)
class CipherResult:
    """Complete result of an Affine Cipher encryption or decryption operation."""

    mode: str
    alphabet: str
    modulus: int
    a: int
    b: int
    a_inverse: int
    input_text: str
    output_text: str
    input_indices: list[int]
    output_indices: list[int]
    steps: list[CipherStep]


def validate_cipher_key(a: int, b: int, m: int) -> KeyValidationResult:
    """Validate whether Affine Cipher key (a, b) is invertible modulo m.

    Decryption requires D(y) = a^-1 * (y - b) mod m, which exists if and only if
    gcd(a, m) = 1 (even when m is composite, such as m = 26).
    """
    if isinstance(a, bool) or not isinstance(a, int):
        raise ValueError("Key 'a' must be an integer.")
    if isinstance(b, bool) or not isinstance(b, int):
        raise ValueError("Key 'b' must be an integer.")
    if isinstance(m, bool) or not isinstance(m, int) or m < 2:
        raise ValueError("Alphabet modulus 'm' must be an integer >= 2.")

    a_mod = a % m
    b_mod = b % m
    g = gcd(a_mod, m)

    if g != 1:
        return KeyValidationResult(
            is_valid=False,
            a=a_mod,
            b=b_mod,
            modulus=m,
            gcd_value=g,
            a_inverse=None,
            message=(
                f"Invalid key a = {a} (a mod {m} = {a_mod}): gcd({a_mod}, {m}) = {g} != 1. "
                f"Because {a_mod} and {m} share a factor of {g}, a^-1 mod {m} does not exist and "
                f"multiple plaintext letters would collide onto the same ciphertext symbol."
            ),
        )

    a_inv = mod_inverse(a_mod, m)
    return KeyValidationResult(
        is_valid=True,
        a=a_mod,
        b=b_mod,
        modulus=m,
        gcd_value=1,
        a_inverse=a_inv,
        message=(
            f"Valid key: gcd({a_mod}, {m}) = 1, so multiplicative inverse "
            f"a^-1 = {a_inv} (mod {m}) exists ({a_mod} * {a_inv} == 1 mod {m})."
        ),
    )


def _prepare_text(text: str, alphabet: str) -> str:
    if not isinstance(text, str) or not text:
        raise ValueError("Input message cannot be empty.")
    normalized = text.upper()
    unsupported = sorted({ch for ch in normalized if ch not in alphabet})
    if unsupported:
        readable = ", ".join(repr(ch) for ch in unsupported)
        raise ValueError(
            f"Message contains character(s) not in the selected {len(alphabet)}-symbol alphabet: {readable}."
        )
    return normalized


def encrypt_message(
    plaintext: str,
    a: int,
    b: int,
    alphabet: str = ALPHABET_29,
) -> CipherResult:
    """Encrypt plaintext with E(x) = (a * x + b) mod m."""
    m = len(alphabet)
    key_check = validate_cipher_key(a, b, m)
    if not key_check.is_valid or key_check.a_inverse is None:
        raise ValueError(key_check.message)

    normalized = _prepare_text(plaintext, alphabet)
    a_mod = key_check.a
    b_mod = key_check.b

    input_indices: list[int] = []
    output_indices: list[int] = []
    output_chars: list[str] = []
    steps: list[CipherStep] = []

    for idx, ch in enumerate(normalized):
        x = alphabet.index(ch)
        y = (a_mod * x + b_mod) % m
        cipher_ch = alphabet[y]
        input_indices.append(x)
        output_indices.append(y)
        output_chars.append(cipher_ch)
        steps.append(
            CipherStep(
                position=idx,
                input_char=ch,
                input_index=x,
                output_index=y,
                output_char=cipher_ch,
                formula=f"({a_mod} * {x} + {b_mod}) mod {m} = {y}",
            )
        )

    return CipherResult(
        mode="encrypt",
        alphabet=alphabet,
        modulus=m,
        a=a_mod,
        b=b_mod,
        a_inverse=key_check.a_inverse,
        input_text=normalized,
        output_text="".join(output_chars),
        input_indices=input_indices,
        output_indices=output_indices,
        steps=steps,
    )


def decrypt_message(
    ciphertext: str,
    a: int,
    b: int,
    alphabet: str = ALPHABET_29,
) -> CipherResult:
    """Decrypt ciphertext with D(y) = a^-1 * (y - b) mod m."""
    m = len(alphabet)
    key_check = validate_cipher_key(a, b, m)
    if not key_check.is_valid or key_check.a_inverse is None:
        raise ValueError(key_check.message)

    normalized = _prepare_text(ciphertext, alphabet)
    a_mod = key_check.a
    b_mod = key_check.b
    a_inv = key_check.a_inverse

    input_indices: list[int] = []
    output_indices: list[int] = []
    output_chars: list[str] = []
    steps: list[CipherStep] = []

    for idx, ch in enumerate(normalized):
        y = alphabet.index(ch)
        x = (a_inv * (y - b_mod)) % m
        plain_ch = alphabet[x]
        input_indices.append(y)
        output_indices.append(x)
        output_chars.append(plain_ch)
        steps.append(
            CipherStep(
                position=idx,
                input_char=ch,
                input_index=y,
                output_index=x,
                output_char=plain_ch,
                formula=f"{a_inv} * ({y} - {b_mod}) mod {m} = {x}",
            )
        )

    return CipherResult(
        mode="decrypt",
        alphabet=alphabet,
        modulus=m,
        a=a_mod,
        b=b_mod,
        a_inverse=a_inv,
        input_text=normalized,
        output_text="".join(output_chars),
        input_indices=input_indices,
        output_indices=output_indices,
        steps=steps,
    )
