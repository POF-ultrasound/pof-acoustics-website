---
name: PROTEUS
kind: software
summary: A physically realistic contrast-enhanced ultrasound simulator.
themes: [contrast-enhanced-ultrasound, ultrasound-super-resolution, microbubble-dynamics]
repo: https://github.com/PROTEUS-SIM/PROTEUS
doi: 10.1109/TUFFC.2024.3427850
featured: true
image: ../../assets/tools/proteus-card.png
imageAlt: Rat renal vascular tree used as a flow geometry in PROTEUS
order: 1
citation: |
  N. Blanken, B. Heiles, A. Kuliesh, M. Versluis, K. Jain, D. Maresca, G. Lajoinie,
  "PROTEUS: A Physically Realistic Contrast-Enhanced Ultrasound Simulator—Part I: Numerical Methods,"
  IEEE Trans. Ultrason. Ferroelectr. Freq. Control, vol. 72, no. 7, pp. 848–865, 2025.
---

PROTEUS simulates contrast-enhanced ultrasound acquisitions end to end. Microbubble trajectories are computed from blood-flow simulations in realistic vascular geometries. The radial response of each microbubble is modelled with a Rayleigh–Plesset-type equation that includes shell viscoelasticity, and the scattered pressure is propagated through tissue with a nonlinear acoustic solver. The result is channel RF data with known microbubble positions, suited to developing and validating contrast-specific pulse schemes, beamforming and super-resolution algorithms (including comparison with ULM), and training deep-learning models.

The numerical methods are described in [Part I](https://doi.org/10.1109/TUFFC.2024.3427850).

![The PROTEUS main window with a rat renal vascular tree loaded](../../assets/tools/proteus-gui.png)

Imaging applications are described in [Part II](https://doi.org/10.1109/TUFFC.2025.3566437).
