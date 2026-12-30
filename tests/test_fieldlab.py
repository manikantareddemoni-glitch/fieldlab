"""Automated mathematical unit tests for FIELDLAB core modules."""

import numpy as np
import pytest

from cipher import decrypt_message, encrypt_message, validate_cipher_key
from config import ALPHABET_26, ALPHABET_29
from field_checker import verify_field
from gf_math import gcd, is_prime, mod_inverse
from vector_operations import (
    analyze_vectors,
    dot_product,
    normalize_vector,
    scalar_multiply,
    vector_add,
    vector_magnitude,
    vector_subtract,
)


# ---------------------------------------------------------------------------
# Finite Field Checker Tests
# ---------------------------------------------------------------------------

def test_z5_is_field():
    result = verify_field(5)
    assert result.is_field is True
    assert result.verdict == "FIELD"
    assert result.non_invertible_elements == []
    assert all(axiom.passed for axiom in result.axioms)


def test_z7_is_field():
    result = verify_field(7)
    assert result.is_field is True
    assert result.verdict == "FIELD"
    assert result.non_invertible_elements == []
    assert all(axiom.passed for axiom in result.axioms)


def test_z6_is_not_field():
    result = verify_field(6)
    assert result.is_field is False
    assert result.verdict == "NOT A FIELD"
    assert result.non_invertible_elements == [2, 3, 4]
    inv_axiom = next(ax for ax in result.axioms if ax.name == "Multiplicative Inverse")
    assert inv_axiom.passed is False
    assert "2" in result.explanation and "3" in result.explanation and "4" in result.explanation


def test_z8_is_not_field():
    result = verify_field(8)
    assert result.is_field is False
    assert result.verdict == "NOT A FIELD"
    assert result.non_invertible_elements == [2, 4, 6]


def test_z1_and_invalid_modulus():
    z1 = verify_field(1)
    assert z1.is_field is False
    assert z1.verdict == "NOT A FIELD"

    with pytest.raises(ValueError):
        verify_field(0)
    with pytest.raises(ValueError):
        verify_field(-5)


def test_primality_and_modular_inverses():
    assert is_prime(2) is True
    assert is_prime(29) is True
    assert is_prime(1) is False
    assert is_prime(6) is False

    assert mod_inverse(3, 26) == 9
    assert (3 * 9) % 26 == 1
    assert mod_inverse(5, 29) == 6
    assert (5 * 6) % 29 == 1
    assert mod_inverse(3, 7) == 5

    with pytest.raises(ValueError):
        mod_inverse(2, 6)
    with pytest.raises(ValueError):
        mod_inverse(13, 26)
    with pytest.raises(ValueError):
        mod_inverse(0, 5)


# ---------------------------------------------------------------------------
# Secret Message Cipher Tests
# ---------------------------------------------------------------------------

def test_valid_encryption_and_decryption_29_symbol():
    message = "HELLO FIELDLAB? YES."
    enc = encrypt_message(message, a=5, b=8, alphabet=ALPHABET_29)
    assert enc.modulus == 29
    assert enc.output_text != message

    dec = decrypt_message(enc.output_text, a=5, b=8, alphabet=ALPHABET_29)
    assert dec.output_text == message


def test_valid_encryption_and_decryption_26_symbol_composite_modulus():
    # m = 26 is composite, yet a = 3 satisfies gcd(3, 26) = 1 and MUST work.
    assert gcd(3, 26) == 1
    message = "LINEAR ALGEBRA"
    # ALPHABET_26 does not contain space, so test pure A-Z message:
    pure_alpha = "LINEARALGEBRA"
    enc = encrypt_message(pure_alpha, a=3, b=7, alphabet=ALPHABET_26)
    dec = decrypt_message(enc.output_text, a=3, b=7, alphabet=ALPHABET_26)
    assert dec.output_text == pure_alpha

    with pytest.raises(ValueError):
        encrypt_message(message, a=3, b=7, alphabet=ALPHABET_26)


def test_invalid_cipher_key_handling():
    # For m = 26, a = 2 and a = 13 share factors with 26
    bad_even = validate_cipher_key(a=2, b=5, m=26)
    assert bad_even.is_valid is False
    assert bad_even.gcd_value == 2
    assert bad_even.a_inverse is None

    bad_thirteen = validate_cipher_key(a=13, b=4, m=26)
    assert bad_thirteen.is_valid is False
    assert bad_thirteen.gcd_value == 13

    # For m = 29, a = 0 (or 29) has gcd(0, 29) = 29 != 1
    bad_zero = validate_cipher_key(a=0, b=3, m=29)
    assert bad_zero.is_valid is False

    with pytest.raises(ValueError):
        encrypt_message("SECRET", a=2, b=5, alphabet=ALPHABET_26)
    with pytest.raises(ValueError):
        decrypt_message("SECRET", a=13, b=5, alphabet=ALPHABET_26)


# ---------------------------------------------------------------------------
# Scalars & Vectors Explorer Tests
# ---------------------------------------------------------------------------

def test_vector_addition_and_subtraction():
    a = [3.0, -1.0, 2.0]
    b = [1.0, 4.0, -2.0]
    np.testing.assert_allclose(vector_add(a, b), np.array([4.0, 3.0, 0.0]))
    np.testing.assert_allclose(vector_subtract(a, b), np.array([2.0, -5.0, 4.0]))


def test_scalar_multiplication():
    v = [2.0, -3.0, 5.0]
    np.testing.assert_allclose(scalar_multiply(-2.5, v), np.array([-5.0, 7.5, -12.5]))


def test_dot_product_and_magnitude():
    a = [3.0, 4.0]
    b = [2.0, -1.0]
    assert dot_product(a, b) == pytest.approx(2.0)
    assert vector_magnitude(a) == pytest.approx(5.0)


def test_vector_normalization_and_zero_vector():
    non_zero = normalize_vector([3.0, 4.0, 0.0])
    assert non_zero.is_zero is False
    assert non_zero.magnitude == pytest.approx(5.0)
    assert non_zero.unit_vector is not None
    np.testing.assert_allclose(non_zero.unit_vector, np.array([0.6, 0.8, 0.0]))
    assert vector_magnitude(non_zero.unit_vector) == pytest.approx(1.0)

    zero_res = normalize_vector([0.0, 0.0, 0.0])
    assert zero_res.is_zero is True
    assert zero_res.magnitude == 0.0
    assert zero_res.unit_vector is None
    assert "undefined" in zero_res.message.lower()


def test_analyze_vectors_end_to_end():
    res = analyze_vectors([1.0, 0.0, 0.0], [0.0, 1.0, 0.0], scalar=3.0)
    assert res.dimension == 3
    assert res.dot_product == pytest.approx(0.0)
    assert res.angle_degrees == pytest.approx(90.0)
    np.testing.assert_allclose(res.scaled_a, np.array([3.0, 0.0, 0.0]))
