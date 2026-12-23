# Resize Checker

<img src="public/icons/icon-192.png" alt="Resize Checker" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-ff8fb1)
[![Check](https://github.com/d9911/Resize_Checker/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/Resize_Checker/actions/workflows/check.yml)

Pull the giant word and see how a web page behaves at any screen width.

**Live:** [resize-checker.d9911.org](https://resize-checker.d9911.org/)

![The word is pulled, the page below changes its width and the site changes its colours](docs/demo.gif)

## Features

- Sets the preview width from 100 to 3000 px: pull the word **RESIZE**, pull the edge of the preview, press a preset (320, 375, 425, 768, 1024, 1440) or type a number.
- Shows a page by its `http(s)` address or from pasted HTML. Ctrl/⌘ + Enter loads it from the field.
- Starts with a sample page that rebuilds itself while you pull.
- Has a flavour for every size: the colours of the whole site flow from strawberry at 320 px to grape at 1440 px.
- Works in English, Russian and Spanish, in a dark and a light theme, and remembers the choice in the browser.
- Works from the keyboard: arrows change the width by 1 px, Page Up and Page Down by 50 px, Home and End go to the limits.
- Stays still when the system asks for reduced motion.

A site that forbids other pages to show it (`X-Frame-Options` or `frame-ancestors`) leaves the preview empty. The preview runs in a sandbox with scripts and forms only, so pages that need cookies or browser storage may work differently.

## Screenshots

| Six sizes, six flavours, two themes |
| --- |
| ![Six sizes, six flavours, two themes](docs/flavours.png) |

| English, light | Russian, dark | Spanish, preview |
| --- | --- | --- |
| ![Phone: English, light](docs/phone-1.png) | ![Phone: Russian, dark](docs/phone-2.png) | ![Phone: Spanish, preview](docs/phone-3.png) |

## Run locally

Node.js 22.18+ or 24+ and npm are needed.

```bash
npm ci
npm run dev             # development server on port 3000
npm run lint            # ESLint
npm test                # tests
npm run build           # type check, dist/ for the site and the root index.html
```

## Structure

```text
index.html                    ready page, made by the build: open it with any server
public/                       headers, icons, manifest, robots.txt, sitemap.xml
src/index.html                page markup and metadata
src/app/                      entry point that connects the features, global styles
src/features/width/           preview width: rules, presets, custom field
             flavour/         colours of each width
             stretch-word/    giant word and its knob
             taffy/           WebGL background
             preview/         frame, source field, sample page
             gum-scrollbar/   page scrollbar
             language/        translations and menu
             theme/           dark and light themes
             design-prompt/   description of the design
src/shared/                   spring, pulling, notices, storage
src/fonts/                    Anybody, Rubik (SIL OFL 1.1)
tools/                        Vite and ESLint settings, standalone build
```

`domain` holds rules without browser APIs and is covered by tests. Features do not import each other; `src/app/main.ts` connects them. `docs/archive/` keeps files the project no longer uses.

## Technologies

HTML, CSS, TypeScript, Vite, WebGL, and variable fonts. There are no runtime dependencies.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

The fonts [Anybody](src/fonts/anybody-LICENSE.txt) and [Rubik](src/fonts/rubik-LICENSE.txt) are distributed under the SIL Open Font License 1.1.
