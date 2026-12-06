# Kodestan | کدستان

A Persian-first, bilingual (Persian / English) website that teaches programming to children aged 7 to 15 and helps their parents follow along.

**Live demo:** https://AidoMirzababaei.github.io/kodestan/

![Kodestan home page](docs/screenshot-home.png)

---

## Features

- **Hands-on challenges** for drawing, fireworks and a first web interaction, each with Python and JavaScript versions.
- **Run code in the browser.** JavaScript runs in a sandboxed preview. Python runs through [Pyodide](https://pyodide.org) (Python compiled to WebAssembly), so nothing needs to be installed.
- **Hints and a code checker** that explains what is missing, step by step.
- **Friendly error messages** that translate common Python and JavaScript errors into plain language.
- **A learning path** (Python, JavaScript, PHP) that unlocks after all challenges are complete. Each path has three levels.
- **Parent report** with completion status, dates and a print view.
- **Progress saved** in the browser, with a reset option.
- **Bilingual interface** with right-to-left layout for Persian and left-to-right for English.
- **Accessible:** keyboard navigation, visible focus outlines, and reduced-motion support.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 18, React Router |
| Build | Vite |
| Python runtime | Pyodide 0.26.4 |
| Fonts | Vazirmatn, Lalezar (self-hosted via Fontsource) |
| Deployment | GitHub Pages with GitHub Actions |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 18 or newer
- A modern browser (Chrome, Edge, Firefox or Safari)

### Run locally

```bash
git clone https://github.com/AidoMirzababaei/kodestan.git
cd kodestan
npm install
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173/kodestan/`).

### Build for production

```bash
npm run build
npm run preview
```

## Deployment

The site deploys automatically to GitHub Pages on every push to `main`, using `.github/workflows/deploy.yml`.

One-time setup: in the repository, go to **Settings → Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.

## Project structure

```
kodestan/
├── public/              Static files served as-is
├── scripts/
│   └── copy-pyodide.mjs Copies the Python runtime into public/ after install
├── src/
│   ├── components/      Reusable UI pieces (code runner, video card, effects)
│   ├── pages/           One file per route (home, challenges, learning path, parents)
│   ├── data.js          Challenges and interface text
│   ├── learnData.js     Learning path lessons
│   ├── hints.js         Hints and code checks
│   ├── utils.js         Storage helpers and friendly error messages
│   ├── App.jsx          Layout, navigation and routing
│   └── styles.css       All styles
└── vite.config.js
```

## Adding a lesson

1. Open `src/learnData.js`.
2. Add an object to the `lessons` array of the level you want. Each lesson has a `title`, an `explain` text and `code`, with Persian (`fa`) and English (`en`) versions where the text is shown to readers.
3. Save. The lesson appears on the learning path and is counted in the progress report automatically.

## Author

Designed and built by **Aida Mirzababaei**, a designer learning to program. This is my first full project, and feedback is welcome.

- Email: aida.mirzababaei@gmail.com
- GitHub: [@AidoMirzababaei](https://github.com/AidoMirzababaei)

## License

This is an example project shared for learning. All rights reserved.
