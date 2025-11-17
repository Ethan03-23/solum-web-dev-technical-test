#!/usr/bin/env python3

"""
B. CargoCraft Fleet

Find the minimum and maximum number of crafts (a + b)
such that:

    4a + 6b = n
    a >= 0
    b >= 0
"""

import sys

def compute_min_max_crafts(n: int):
    if n % 2 == 1:
        return None

    m = n // 2

    c_min = (m + 2) // 3     # ceil(m / 3)
    c_max = m // 2           # floor(m / 2)

    if c_min > c_max:
        return None

    return c_min, c_max

def main() -> None:
    data = sys.stdin.read().strip().split()
    t = int(data[0])
    idx = 1
    outputs = []

    for _ in range(t):
        n = int(data[idx])
        idx += 1

        result = compute_min_max_crafts(n)
        if result is None:
            outputs.append("-1")
        else:
            outputs.append(f"{result[0]} {result[1]}")

    print("\n".join(outputs))

if __name__ == "__main__":
    main()
