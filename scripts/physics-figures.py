"""Redraws public/graphics/*.svg from the parameters in the original C# repos.

Lorentz-Attractor, DLA-Cluster-Growth_Model and Ising_Monte_Carlo on
github.com/Ibtasam-Ahmad. Run from the project root: python3 scripts/physics-figures.py
"""
import math
import random

LINE, HOT = '#c3ccff', '#ffb224'


def save(name, body):
    with open(f'public/graphics/{name}.svg', 'w') as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">{body}</svg>\n')


def lorenz():
    x = y = z = 1.0
    rho, sigma, beta, dt = 28.0, 10.0, 2.66667, 0.01
    pts = []
    for _ in range(4999):
        x += sigma * (y - x) * dt
        y += -(x * z - rho * x + y) * dt
        z += (x * y - beta * z) * dt
        pts.append((200 + x * 9, 390 - z * 7.6))
    d = 'M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in pts)
    a, b = pts[-1]
    save('lorenz', f'<path d="{d}" fill="none" stroke="{LINE}" stroke-width=".9" stroke-linejoin="round"/>'
                   f'<circle cx="{a:.1f}" cy="{b:.1f}" r="6" fill="{HOT}"/>')


def dla(count=2600):
    rng = random.Random(3)
    n = 100
    stuck = {(0, 0)}
    radius = 1
    steps = ((1, 0), (-1, 0), (0, 1), (0, -1))
    while len(stuck) < count and radius < n - 6:
        t = rng.random() * 2 * math.pi
        x, y = round((radius + 4) * math.cos(t)), round((radius + 4) * math.sin(t))
        while True:
            if any((x + a, y + b) in stuck for a, b in steps):
                stuck.add((x, y))
                radius = max(radius, math.hypot(x, y))
                break
            a, b = rng.choice(steps)
            x, y = x + a, y + b
            if math.hypot(x, y) > radius + 20:
                break
    s = 190 / radius
    d = ''.join(f'M{200 + x * s:.1f} {200 + y * s:.1f}h0' for x, y in sorted(stuck))
    save('dla', f'<path d="{d}" stroke="{LINE}" stroke-width="{s:.2f}" stroke-linecap="round"/>'
                f'<circle cx="200" cy="200" r="6" fill="{HOT}"/>')


def ising(t_end=2.3):
    rng = random.Random(8)
    n = 51
    s = [[1] * n for _ in range(n)]
    t = 0.001
    while t < t_end:
        for _ in range(5):
            for i in range(1, n - 1):
                for j in range(1, n - 1):
                    de = 2 * s[i][j] * (s[i - 1][j] + s[i + 1][j] + s[i][j - 1] + s[i][j + 1])
                    if de <= 0 or math.exp(-de / t) >= rng.random():
                        s[i][j] = -s[i][j]
        t += 0.01
    c = 390 / n
    up = ''.join(f'M{9 + i * c:.1f} {9 + j * c:.1f}h0' for i in range(n) for j in range(n) if s[i][j] == 1)
    down = ''.join(f'M{9 + i * c:.1f} {9 + j * c:.1f}h0' for i in range(n) for j in range(n) if s[i][j] == -1)
    save('ising', f'<g stroke-width="5.4" stroke-linecap="round"><path d="{up}" stroke="{LINE}"/>'
                  f'<path d="{down}" stroke="{HOT}"/></g>')


lorenz()
dla()
ising()
