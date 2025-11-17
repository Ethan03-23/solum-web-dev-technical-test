"""
Task B – CargoCraft Fleet
-------------------------

We need to determine the MINIMUM and MAXIMUM number of crafts (a + b)
that can produce exactly `n` propulsion units.

Craft types:
- Type A → 4 units
- Type B → 6 units

Equation:
    4a + 6b = n
    a >= 0, b >= 0

MATHEMATICAL INSIGHT:
1. n must be EVEN because both 4 and 6 are even.
2. Divide both sides by 2:
       2a + 3b = n / 2 = m
3. Let total crafts = c = a + b.
4. Solving the system gives:
       ceil(m / 3) ≤ c ≤ floor(m / 2)

If the range is invalid → impossible → output -1.
"""

import sys


def compute_min_max(n: int):
    """
    Computes the minimum and maximum possible total crafts.

    Parameters:
        n (int): Total propulsion units.

    Returns:
        (min_crafts, max_crafts) or None if impossible.
    """

    # If n is odd → can't be made from even units
    if n % 2 == 1:
        return None

    m = n // 2  # Reduced form of the equation

    # Calculate the valid range for c = a + b
    c_min = (m + 2) // 3      # ceil(m / 3)
    c_max = m // 2            # floor(m / 2)

    if c_min > c_max:
        return None

    return c_min, c_max


def main():
    """Reads t test cases and prints min/max craft counts."""
    data = sys.stdin.read().strip().split()
    t = int(data[0])
    index = 1

    results = []

    for _ in range(t):
        n = int(data[index])
        index += 1

        result = compute_min_max(n)

        if result is None:
            results.append("-1")
        else:
            results.append(f"{result[0]} {result[1]}")

    print("\n".join(results))


if __name__ == "__main__":
    main()
