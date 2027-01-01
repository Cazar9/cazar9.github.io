# Taha Utkan Özbay — Bonfire of Dreams

Interactive twilight camp portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Inspired by the quiet *Bonfire of Dreams* atmosphere — warm firelight, distant valley campfires, hand-inked silhouettes, and zero blood or gore.

## Features

- **Interactive Twilight Camp Diorama:** 5-layer cursor parallax, spring camera zoom, drifting velocity-trailed embers, shooting stars, and reactive **Puck** companion.
- **Astral Sight (`Tab`):** Toggles a glowing latent computation graph & JEPA representation overlay linking every camp artifact.
- **Interactive Autodiff Forge:** Live reverse-mode automatic differentiation playground inside **The Armory → C++ Autodiff Engine**.
- **Artifact Sections:** Projects (*Dragon Slayer*), Journey (*Hawk Banner*), Skills (*Iron Gauntlet*), About (*Cloak & Pack*), Chronicles (*Elf-Dust Scroll*), Contact (*Signal Horn*), and a secret 3D-flip **Astral Memory** mini-game (*Elf Crystal*).
- **Struggler's Log:** 14 discoverable camp secrets (including a hidden iron key, locked chest, lute ambience, sky cycle, and Konami code aura).
- **Quick Dossier:** Zero-friction one-page CV modal with Print / Save PDF support.

## Updating Content

All portfolio data lives in a single file:

```
src/data/portfolio.ts
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Configured for **GitHub Pages** static export via `.github/workflows/deploy.yml` on pushes to `master`.

```bash
npm run lint && npm run build
```
