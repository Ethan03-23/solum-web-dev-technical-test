"""
Task A – Mystic Waves
---------------------

This program calculates the total energy of a magical sequence:
    x, -x, x, -x, x, ...

RULE:
- If n is EVEN → energy cancels out → total = 0
- If n is ODD  → one extra +x remains → total = x

This logic allows us to compute the answer in O(1) time.
"""

import sys


def total_energy(x: int, n: int) -> int:
    """
    Computes the total energy of the alternating sequence.

    Parameters:
        x (int): Base energy value
        n (int): Number of terms in the sequence

    Returns:
        int: Total sum of the sequence
    """
    # Even number of terms → pairs cancel (x + -x = 0)
    if n % 2 == 0:
        return 0

    # Odd number of terms → one extra +x remains
    return x


def main():
    """Reads input, processes t test cases, outputs results."""
    data = sys.stdin.read().strip().split()

    # Number of test cases
    t = int(data[0])
    index = 1

    outputs = []

    for _ in range(t):
        x = int(data[index])
        n = int(data[index + 1])
        index += 2

        result = total_energy(x, n)
        outputs.append(str(result))

    # Print each result on its own line
    print("\n".join(outputs))


if __name__ == "__main__":
    main()
