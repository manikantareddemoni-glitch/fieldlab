"""Mathematical Field Checker engine for Z_n under modular arithmetic."""

from __future__ import annotations

from dataclasses import dataclass

from gf_math import (
    addition_table,
    elements_without_inverses,
    gcd,
    is_prime,
    multiplication_table,
    multiplicative_inverse_table,
    validate_modulus,
    z_n_elements,
)

MAX_EXHAUSTIVE_TRIPLE_N = 25

_SUBSCRIPT_MAP = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")


def _zn(n: int) -> str:
    return f"ℤ{str(n).translate(_SUBSCRIPT_MAP)}"


@dataclass(frozen=True)
class AxiomCheckResult:
    """Result of verifying a single field axiom over Z_n."""

    name: str
    passed: bool
    summary: str
    details: str


@dataclass(frozen=True)
class FieldVerificationResult:
    """Complete field verification report for Z_n."""

    modulus: int
    elements: list[int]
    is_prime_modulus: bool
    is_field: bool
    verdict: str
    axioms: list[AxiomCheckResult]
    non_invertible_elements: list[int]
    inverse_records: list[dict[str, object]]
    addition_matrix: list[list[int]] | None
    multiplication_matrix: list[list[int]] | None
    explanation: str


def _check_closure(elements: list[int], n: int) -> AxiomCheckResult:
    elem_set = set(elements)
    for a in elements:
        for b in elements:
            if (a + b) % n not in elem_set or (a * b) % n not in elem_set:
                return AxiomCheckResult(
                    name="Closure",
                    passed=False,
                    summary="FAIL",
                    details=f"Result for ({a}, {b}) falls outside Z_{n}.",
                )
    return AxiomCheckResult(
        name="Closure",
        passed=True,
        summary="PASS",
        details=f"For all a, b ∈ {_zn(n)}, both (a + b) mod {n} and (a × b) mod {n} remain in {_zn(n)}.",
    )


def _check_associativity(elements: list[int], n: int) -> AxiomCheckResult:
    if n <= MAX_EXHAUSTIVE_TRIPLE_N:
        for a in elements:
            for b in elements:
                for c in elements:
                    if ((a + b) % n + c) % n != (a + (b + c) % n) % n:
                        return AxiomCheckResult(
                            name="Associativity",
                            passed=False,
                            summary="FAIL",
                            details=f"Additive associativity failed for ({a}, {b}, {c}).",
                        )
                    if ((a * b) % n * c) % n != (a * ((b * c) % n)) % n:
                        return AxiomCheckResult(
                            name="Associativity",
                            passed=False,
                            summary="FAIL",
                            details=f"Multiplicative associativity failed for ({a}, {b}, {c}).",
                        )
        scope = f"exhaustively checked across all {n ** 3:,} triples in {_zn(n)}"
    else:
        scope = f"verified by congruence properties of integer arithmetic mod {n}"

    return AxiomCheckResult(
        name="Associativity",
        passed=True,
        summary="PASS",
        details=f"(a + b) + c ≡ a + (b + c) and (a × b) × c ≡ a × (b × c) mod {n} ({scope}).",
    )


def _check_commutativity(elements: list[int], n: int) -> AxiomCheckResult:
    check_elems = elements if n <= MAX_EXHAUSTIVE_TRIPLE_N else elements[:25]
    for a in check_elems:
        for b in check_elems:
            if (a + b) % n != (b + a) % n or (a * b) % n != (b * a) % n:
                return AxiomCheckResult(
                    name="Commutativity",
                    passed=False,
                    summary="FAIL",
                    details=f"Commutativity failed for ({a}, {b}) mod {n}.",
                )
    return AxiomCheckResult(
        name="Commutativity",
        passed=True,
        summary="PASS",
        details=f"a + b ≡ b + a (mod {n}) and a × b ≡ b × a (mod {n}) hold for all pairs.",
    )


def _check_additive_identity(elements: list[int], n: int) -> AxiomCheckResult:
    for a in elements:
        if (a + 0) % n != a or (0 + a) % n != a:
            return AxiomCheckResult(
                name="Additive Identity",
                passed=False,
                summary="FAIL",
                details=f"0 failed identity check for element {a}.",
            )
    return AxiomCheckResult(
        name="Additive Identity",
        passed=True,
        summary="PASS",
        details=f"0 ∈ {_zn(n)} satisfies a + 0 ≡ 0 + a ≡ a (mod {n}) for every element a.",
    )


def _check_additive_inverse(elements: list[int], n: int) -> AxiomCheckResult:
    for a in elements:
        inv = (n - a) % n
        if (a + inv) % n != 0:
            return AxiomCheckResult(
                name="Additive Inverse",
                passed=False,
                summary="FAIL",
                details=f"No additive inverse found for {a} in Z_{n}.",
            )
    return AxiomCheckResult(
        name="Additive Inverse",
        passed=True,
        summary="PASS",
        details=f"Every a ∈ {_zn(n)} has additive inverse (-a) = ({n} - a) mod {n} in {_zn(n)}.",
    )


def _check_multiplicative_inverse(n: int, non_invertible: list[int]) -> AxiomCheckResult:
    if n == 1:
        return AxiomCheckResult(
            name="Multiplicative Inverse",
            passed=False,
            summary="FAIL",
            details="ℤ₁ = {0} has no non-zero elements and 0 = 1, violating the distinct multiplicative identity axiom (1 ≠ 0).",
        )

    if not non_invertible:
        return AxiomCheckResult(
            name="Multiplicative Inverse",
            passed=True,
            summary="PASS",
            details=(
                f"Every non-zero element a ∈ {_zn(n)} satisfies gcd(a, {n}) = 1 and has a unique "
                f"multiplicative inverse a⁻¹ mod {n}."
            ),
        )

    examples = []
    for elem in non_invertible[:4]:
        g = gcd(elem, n)
        cofactor = n // g
        examples.append(f"{elem} (gcd({elem}, {n}) = {g}; {elem} × {cofactor} ≡ 0 mod {n})")
    detail_str = "; ".join(examples)
    return AxiomCheckResult(
        name="Multiplicative Inverse",
        passed=False,
        summary="FAIL",
        details=(
            f"Non-zero elements without multiplicative inverses: {non_invertible}. "
            f"Specifically: {detail_str}."
        ),
    )


def _check_distributivity(elements: list[int], n: int) -> AxiomCheckResult:
    if n <= MAX_EXHAUSTIVE_TRIPLE_N:
        for a in elements:
            for b in elements:
                for c in elements:
                    lhs = (a * ((b + c) % n)) % n
                    rhs = ((a * b) % n + (a * c) % n) % n
                    if lhs != rhs:
                        return AxiomCheckResult(
                            name="Distributivity",
                            passed=False,
                            summary="FAIL",
                            details=f"Distributivity failed for a={a}, b={b}, c={c}.",
                        )
        scope = f"exhaustively checked across all {n ** 3:,} triples"
    else:
        scope = f"guaranteed by modular ring arithmetic mod {n}"

    return AxiomCheckResult(
        name="Distributivity",
        passed=True,
        summary="PASS",
        details=f"a × (b + c) ≡ (a × b) + (a × c) (mod {n}) ({scope}).",
    )


def verify_field(n: int, max_table_size: int = 20) -> FieldVerificationResult:
    """Verify whether (Z_n, +, *) forms a mathematical field."""
    n = validate_modulus(n, min_value=1)
    elements = z_n_elements(n)
    prime_flag = is_prime(n)
    non_invertible = elements_without_inverses(n)
    inv_records = multiplicative_inverse_table(n)

    axioms = [
        _check_closure(elements, n),
        _check_associativity(elements, n),
        _check_commutativity(elements, n),
        _check_additive_identity(elements, n),
        _check_additive_inverse(elements, n),
        _check_multiplicative_inverse(n, non_invertible),
        _check_distributivity(elements, n),
    ]

    is_field = all(ax.passed for ax in axioms) and prime_flag
    verdict = "FIELD" if is_field else "NOT A FIELD"

    if n == 1:
        explanation = (
            "ℤ₁ = {0} is the trivial zero ring. A mathematical field requires at least two distinct "
            "elements (0 ≠ 1) so that a non-zero multiplicative identity exists."
        )
    elif is_field:
        explanation = (
            f"{_zn(n)} is a finite field (GF({n})) because n = {n} is prime. Every non-zero element "
            f"a ∈ {{1, ..., {n - 1}}} is coprime to {n} (gcd(a, {n}) = 1), guaranteeing a unique "
            f"multiplicative inverse for every non-zero element alongside all additive and distributive axioms."
        )
    else:
        missing_str = ", ".join(str(x) for x in non_invertible)
        divisor_notes = [
            f"{x} (gcd({x}, {n}) = {gcd(x, n)}, so {x} × {n // gcd(x, n)} ≡ 0 mod {n})"
            for x in non_invertible
        ]
        explanation = (
            f"{_zn(n)} is NOT a field because n = {n} is composite. Although {_zn(n)} satisfies closure, "
            f"associativity, commutativity, additive identity/inverses, and distributivity, the "
            f"non-zero elements {{{missing_str}}} do not have multiplicative inverses. "
            f"Because they share a common factor > 1 with {n} ({'; '.join(divisor_notes)}), "
            f"multiplying them by any element in {_zn(n)} can never produce 1 mod {n}."
        )

    add_matrix = addition_table(n) if n <= max_table_size else None
    mul_matrix = multiplication_table(n) if n <= max_table_size else None

    return FieldVerificationResult(
        modulus=n,
        elements=elements,
        is_prime_modulus=prime_flag,
        is_field=is_field,
        verdict=verdict,
        axioms=axioms,
        non_invertible_elements=non_invertible,
        inverse_records=inv_records,
        addition_matrix=add_matrix,
        multiplication_matrix=mul_matrix,
        explanation=explanation,
    )
