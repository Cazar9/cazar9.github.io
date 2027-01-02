# Taha Utkan Özbay

[Research portfolio](https://cazar9.github.io/) · Computer Engineering at Gebze Technical University

## Selected work

- [JEPA Diffusion Microscope](https://github.com/Cazar9/jepa-diffusion-microscope) compares I-JEPA and MAE using frozen image features. [Explore four reconstructions](https://cazar9.github.io/) and switch between a global vector and a 4 × 4 grid. The global results average three seeds. The spatial results are a single-seed pilot.
- [C++17 scalar autodiff](public/work/autodiff) includes numerical gradient checks and a shared-input test. The [interactive TypeScript demo](https://cazar9.github.io/#autodiff-lab) shows the forward and reverse passes of one neuron.

## Research data

The comparison uses [Table 3 source data](https://github.com/Cazar9/jepa-diffusion-microscope/blob/main/results/breed_eval.csv) at guidance 2.0. The images come from the two layer 32, guidance 2.0 visual microscope figures in the same repository. The viewer shows the first reconstruction per encoder. Accuracy is aggregated across the evaluation set.

The portfolio and CV share [project data](src/data/portfolio.ts). [DecoderComparison](src/components/DecoderComparison.tsx) controls the image windows and score display.

## Local Development

```bash
npm ci
npm run lint
npm run build
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
