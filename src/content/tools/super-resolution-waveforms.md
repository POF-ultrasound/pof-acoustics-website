---
name: super-resolution-waveforms
kind: code
summary: Code for deep-learning super-resolution of microbubbles in RF signals, and the effect of the transmitted waveform on its performance.
themes: [ultrasound-super-resolution]
repo: https://github.com/POF-ultrasound/super-resolution-waveforms
doi: 10.1109/tuffc.2025.3537298
license: MIT
image: ../../assets/tools/super-resolution-waveforms.png
imageAlt: Pipeline from transmitted waveforms and random microbubble distributions to simulated RF signals and a dilated convolutional network that predicts microbubble positions
order: 2
citation: |
  R. Zorgdrager, N. Blanken, J. M. Wolterink, M. Versluis, G. Lajoinie,
  "Waveform-Specific Performance of Deep Learning-Based Super-Resolution for Ultrasound Contrast Imaging,"
  IEEE Trans. Ultrason. Ferroelectr. Freq. Control, vol. 72, no. 4, pp. 427–439, 2025.
---

Code for the study of how the transmitted pulse affects deep-learning-based super-resolution in contrast-enhanced ultrasound. Short and long pulses, chirps and a delay-pattern transmission are compared under identical conditions.

- **RF_simulator** (MATLAB): pulse definition, RF simulation of randomly distributed microbubbles with a Rayleigh–Plesset solver and nonlinear propagation, ground truth, optional chirp decoding.
- **Network_pulse_types** (Python, PyTorch): training and evaluation of a dilated convolutional network that localises microbubbles in single RF lines.
- **DelayAndSum** (MATLAB): image reconstruction from raw and deconvolved RF data.
- **experimental_validation**: processing of measurements acquired on a Verasonics Vantage 256.

The code builds on [SRML-1D](https://github.com/MIAGroupUT/SRML-1D) (Blanken et al., IEEE TMI 2022).

![Methods overview: waveforms, random microbubble distributions, Rayleigh–Plesset solver, RF signals, preprocessing and the dilated convolutional network](../../assets/tools/super-resolution-waveforms.png)

*Figure from the repository README (MIT licence).*
