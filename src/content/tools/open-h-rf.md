---
name: Open-H-RF
kind: dataset
summary: Community dataset of raw (pre-beamformed) ultrasound channel data. We contributed three subsets, on cavitation detection, synthetic microbubble RF and a flow phantom.
themes: [cavitation, ultrasound-super-resolution, contrast-enhanced-ultrasound]
repo: https://huggingface.co/datasets/nvidia/Open-H-RF
docs: https://open-h.github.io/Open-H-RF/
license: CC BY 4.0
image: ../../assets/tools/open-h-rf.webp
imageAlt: Collage of reconstructed ultrasound images and raw channel data from the Open-H-RF subsets
order: 10
citation: |
  "Open-H-RF: A Large-Scale Ultrasound Raw Channel Dataset Initiative," arXiv:2610.13616, 2026.
---

[Open-H-RF](https://arxiv.org/abs/2610.13616) is a community-driven collection of ultrasound channel data, stored in the [zea](https://github.com/tue-bmd/zea) HDF5 format, for training and evaluating reconstruction and AI models on pre-beamformed data. It is hosted by NVIDIA, with contributions from about thirty institutions. Each subset has its own data card, and a reference reconstruction script in the [companion repository](https://github.com/open-h/Open-H-RF).

Our subsets:

- **[twente-cavitation](https://huggingface.co/datasets/nvidia/Open-H-RF/tree/main/twente-cavitation)**: passive cavitation detection of microbubbles flowing through a tube and insonified with focused ultrasound at a range of pressures and flow rates. Recorded on a Verasonics system with an L11-4v array.
- **[twente-microbubblesim](https://huggingface.co/datasets/nvidia/Open-H-RF/tree/main/twente-microbubblesim)**: synthetic nonlinear RF responses of microbubbles for twelve transmit waveforms, for deep-learning super-resolution (see [super-resolution-waveforms](../super-resolution-waveforms/)).
- **[twente-vortexflow](https://huggingface.co/datasets/nvidia/Open-H-RF/tree/main/twente-vortexflow)**: channel data from a flow phantom with a von Kármán vortex street (curved array, 3.4 MHz), recorded simultaneously with a high-speed camera.

![Collage of reconstructed ultrasound images (top) and raw channel data (bottom) from the Open-H-RF subsets](../../assets/tools/open-h-rf.webp)

*Collage from the [Open-H-RF dataset card](https://huggingface.co/datasets/nvidia/Open-H-RF), CC BY 4.0.*
