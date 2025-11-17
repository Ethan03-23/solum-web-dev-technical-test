#!/usr/bin/env python3
"""
A. Mystic Waves

Given x and n, produce a sequence of:
    x, -x, x, -x, ...
of length n.

Observation:
- If n is even, pairs (x + -x) sum to 0.
- If n is odd, one extra x remains → total = x.
"""

import sys

def total_energy(x: int, n: int) -> int:
    if n % 2 == 0:
        return 0
    else:
        return x

def main() -> None:
    data = sys.stdin.read().strip().split()
    t = int(data[0])
    idx = 1
    outputs = []

    for _ in range(t):
        x = int(data[idx])
        n = int(data[idx + 1])
        idx += 2
        outputs.append(str(total_energy(x, n)))

    print("\n".join(outputs))

if __name__ == "__main__":
    main()
