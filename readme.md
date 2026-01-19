# BIT-STROYER 01: Industrial Bitcrusher & Wavefolder

An aggressive digital degradation engine built with the **Web Audio API**. This project moves beyond standard clipping distortion to implement intentional quantization errors and recursive waveform folding.

## 🛠 DSP Architecture

- **Quantization Truncation (Bitcrushing):** Implements a custom amplitude-reduction algorithm. By forcing 32-bit floating-point data onto a lower-resolution integer grid, the engine introduces intentional quantization noise.
- **Sample-Rate Decimation (Aliasing):** Utilizes a sample-skipping logic to reduce the effective sample rate. This intentionally violates the Nyquist-Shannon sampling theorem to generate aliasing artifacts and metallic sidebands.
- **Recursive Wavefolding:** A non-linear transfer function that "reflects" signal peaks back toward the zero-crossing instead of hard-clipping. This creates complex odd-order harmonics.
- **Direct Buffer Manipulation:** Uses a `ScriptProcessorNode` to perform real-time mathematical operations on individual PCM samples.

## 🚀 Technical Implementation

- **Folding Logic:** `sample = (fold - (sample - fold))` — mathematically mirroring the signal at the threshold.
- **Step Quantization:** `step * Math.round(sample / step)` — snapping values to a low-bit depth grid.
- **Resampling:** Modulo-based sample-and-hold logic to simulate low-fidelity hardware converters.

## 🧠 Concepts Explored

- Digital Signal Degradation
- Aliasing & Anti-aliasing (Nyquist Theory)
- Non-linear Waveform Transfer Functions
- PCM Buffer Iteration

![preview img](/CRUSH-LAB-Industrial-Distortion.png)
