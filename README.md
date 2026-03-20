# The Sovereign Mind — Proposition Engine

A structured wizard for formulating propositions compliant with The Sovereign Mind Decision Engine framework. Walks users through claim decomposition, epistemic tagging, grounding, falsification, structural causation analysis, constraint mapping, and carrier-medium screening — with heavy guidance and failure pattern warnings at every step.

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add to `package.json` scripts: `"deploy": "npm run build && gh-pages -d dist"`
4. Run: `npm run deploy`

Or use **Vercel** / **Netlify** — just connect the repo and set:
- Build command: `npm run build`
- Output directory: `dist`

## Usage

Complete all 9 phases of the wizard. The final Export phase runs pre-flight diagnostics, then generates a formatted output document you can copy and submit to the Decision Engine (in Claude) with the prefix `Evaluate:`.

## Framework Reference

Based on *The Sovereign Mind: A Unified Philosophy of Consciousness, Construction, and Praxis* and its Decision Engine Rubric.
