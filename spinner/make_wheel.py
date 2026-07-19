"""Generate the A0 spinner wheel artwork (transparent PNG) with matplotlib.
Colors are drawn from the source poster's palette (cyan/blue/purple family)
so the spinner visually matches the poster it accompanies.
"""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

# Sections mapped from the poster (consolidated to 6 for a legible wheel)
sections = [
    "Motivation",
    "Background",
    "Aim & Datasets",
    "Network\nArchitecture",
    "Results",
    "Conclusions",
]

colors = [
    "#007A9E",  # Motivation - poster primary cyan, darkened for AA contrast
    "#3282B9",  # Background - poster secondary blue
    "#127B90",  # Aim & Datasets - mid teal-blue, darkened for AA contrast
    "#756BB1",  # Network Architecture - poster purple
    "#685F8C",  # Results - poster purple-grey, darkened for AA contrast
    "#1B6E85",  # Conclusions - deep teal
]

n = len(sections)
wedge_angle = 360 / n

fig = plt.figure(figsize=(24, 24), dpi=250)  # 24in x 24in @250dpi = 6000x6000 px
ax = fig.add_axes([0, 0, 1, 1])
ax.set_xlim(-1.15, 1.15)
ax.set_ylim(-1.15, 1.15)
ax.set_aspect("equal")
ax.axis("off")
fig.patch.set_alpha(0.0)

start = 90  # 12 o'clock
for i, (label, color) in enumerate(zip(sections, colors)):
    theta1 = start - (i + 1) * wedge_angle
    theta2 = start - i * wedge_angle
    wedge = plt.matplotlib.patches.Wedge(
        (0, 0), 1.0, theta1, theta2,
        facecolor=color, edgecolor="white", linewidth=10
    )
    ax.add_patch(wedge)

    mid_angle = np.deg2rad((theta1 + theta2) / 2)
    r_text = 0.62
    tx, ty = r_text * np.cos(mid_angle), r_text * np.sin(mid_angle)

    rot = np.degrees(mid_angle) - 90
    # Keep text upright / readable (avoid upside-down labels)
    if 90 < (rot % 360) < 270:
        rot += 180

    ax.text(
        tx, ty, label, ha="center", va="center",
        rotation=rot, rotation_mode="anchor",
        fontsize=46, fontweight="bold", color="white",
        family="DejaVu Sans", linespacing=1.15,
    )

# Outer ring accent
outer_ring = plt.matplotlib.patches.Circle(
    (0, 0), 1.0, facecolor="none", edgecolor="#1B474D", linewidth=6
)
ax.add_patch(outer_ring)

# Center hub (paper-fastener mount point)
hub_white = plt.matplotlib.patches.Circle((0, 0), 0.14, facecolor="white", edgecolor="#1B474D", linewidth=6)
ax.add_patch(hub_white)
hub_dot = plt.matplotlib.patches.Circle((0, 0), 0.02, facecolor="#1B474D", edgecolor="none")
ax.add_patch(hub_dot)

fig.savefig("/home/user/workspace/spinner-scientific-poster-template/spinner/wheel.png", transparent=True)
print("wheel.png written")
