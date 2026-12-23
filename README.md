# Resize Checker

<img src="public/icons/icon-192.png" alt="Resize Checker" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-GLSL-ff8fb1?logo=webgl&logoColor=white)
![0 dependencies](https://img.shields.io/badge/runtime_dependencies-0-5fe3a8)
![Node.js 22.18+](https://img.shields.io/badge/Node.js-22.18%2B-5fa04e?logo=nodedotjs&logoColor=white)
![Languages EN, RU, ES](https://img.shields.io/badge/Languages-EN%2C_RU%2C_ES-7cc4ff)
![Themes light, dark](https://img.shields.io/badge/Themes-light%2C_dark-c6a4ff)
![Width 100–3000 px](https://img.shields.io/badge/Width-100%E2%80%933000_px-ffd23f)
[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](LICENSE)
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

| Six sizes, six flavours, two themes                       |
| --------------------------------------------------------- |
| ![Six sizes, six flavours, two themes](docs/flavours.png) |

| English, light                             | Russian, dark                             | Spanish, preview                             |
| ------------------------------------------ | ----------------------------------------- | -------------------------------------------- |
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

Everything that stretches here is written by hand: no frameworks, no animation or 3D libraries, **0 runtime dependencies**.

```mermaid
flowchart LR
  word["Pull the word"] --> width(("Width, px"))
  edge["Pull the preview edge"] --> width
  preset["Preset or number"] --> width
  width --> frame["Preview frame"]
  width --> spring{{"Spring"}}
  spring --> letters["Letters stretch"]
  spring --> colours["Colours flow"]
  spring --> gum["Gum background"]
```

The frame gets the exact width at once, and the word, the colours and the background follow it on one spring.

### What it is made of

| Technology            | What it does here                                                                                                                                                            | Code                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-ff8fb1?logo=webgl&logoColor=white) | Draws the gum: one shader makes the strands, highlights and sagging drops. At most 24 frames per second, a smaller picture on a slow device, a full stop outside the screen. | [taffy.frag](src/features/taffy/taffy.frag)                     |
| ![Variable font Anybody](https://img.shields.io/badge/Variable_font-Anybody-ff9d6e?logo=googlefonts&logoColor=white) | Anybody has a width axis from 50 to 150, so letters really get wider instead of being flattened. The pulled end gives more than the held one, like real gum.                 | [stretch.ts](src/features/stretch-word/domain/stretch.ts)       |
| ![Spring 260 / 15](https://img.shields.io/badge/Spring-260_%2F_15-ffd23f) | A small physics loop with stiffness 260 and damping 15 makes the word sway after you let it go.                                                                              | [motion.ts](src/shared/motion.ts)                               |
| ![CSS color-mix()](https://img.shields.io/badge/CSS-color--mix%28%29-663399?logo=css&logoColor=white) | Builds the light and dark themes from just two colours of the current flavour.                                                                                               | [tokens.css](src/app/styles/tokens.css)                         |
| ![SVG scrollbar](https://img.shields.io/badge/SVG-scrollbar-ffb13b?logo=svg&logoColor=ffb13b) | The page scrollbar is a strand of gum: its outline is redrawn while you scroll and gets thinner with length.                                                                 | [gum-scrollbar.ts](src/features/gum-scrollbar/gum-scrollbar.ts) |
| ![Pointer Events mouse, touch, pen](https://img.shields.io/badge/Pointer_Events-mouse%2C_touch%2C_pen-5fe3a8) | One piece of code pulls the word, the frame and the scrollbar with a mouse, a finger or a pen.                                                                               | [pull.ts](src/shared/pull.ts)                                   |
| ![iframe sandbox](https://img.shields.io/badge/iframe-sandbox-e34f26?logo=html5&logoColor=white) | Runs the checked page apart from the site: it cannot read the site or its storage.                                                                                           | [preview.ts](src/features/preview/preview.ts)                   |
| ![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white) | Strict types for all the code. Node.js runs the tests straight from `.ts` files, without a build.                                                                            | [tsconfig.json](src/tsconfig.json)                              |
| ![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white) | Makes two versions from one source: a site for hosting and a single page with fonts, styles and code inside.                                                                 | [vite.config.ts](tools/vite.config.ts)                          |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | Checks style, tests, types and the build on every push.                                                                                                                      | [check.yml](.github/workflows/check.yml)                        |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Serves the finished static files; there is no server code.                                                                                                                   | [wrangler.jsonc](wrangler.jsonc)                                |

### Six flavours

![320 px](https://img.shields.io/badge/320_px-ff8fb1) ![375 px](https://img.shields.io/badge/375_px-ff9d6e) ![425 px](https://img.shields.io/badge/425_px-ffd23f) ![768 px](https://img.shields.io/badge/768_px-5fe3a8) ![1024 px](https://img.shields.io/badge/1024_px-7cc4ff) ![1440 px](https://img.shields.io/badge/1440_px-c6a4ff)

Between the sizes the colours are blended. A [test](src/features/flavour/domain/flavour.test.ts) goes through all 2901 widths from 100 to 3000 px and checks that the contrast of the two main colours is at least 6:1.

### Size of the site

![JavaScript 23.4 KB → 10.0 KB gzip](https://img.shields.io/badge/JavaScript-23.4_KB_%E2%86%92_10.0_KB_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![CSS 9.8 KB → 3.0 KB gzip](https://img.shields.io/badge/CSS-9.8_KB_%E2%86%92_3.0_KB_gzip-663399?logo=css&logoColor=white)
![Fonts 107.3 KB](https://img.shields.io/badge/Fonts-107.3_KB-4285f4?logo=googlefonts&logoColor=white)

Measured in `dist/` after `npm run build`, 23 December 2026.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

The code is under the GNU General Public License v3 with additional terms of the author at the end of the file: publishing copies and commercial use need written permission. The complete text is in [LICENSE](LICENSE).

The fonts [Anybody](src/fonts/anybody-LICENSE.txt) and [Rubik](src/fonts/rubik-LICENSE.txt) are under the SIL Open Font License 1.1.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](LICENSE)
[![Anybody: OFL-1.1](https://img.shields.io/badge/Anybody-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](src/fonts/anybody-LICENSE.txt)
[![Rubik: OFL-1.1](https://img.shields.io/badge/Rubik-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](src/fonts/rubik-LICENSE.txt)
