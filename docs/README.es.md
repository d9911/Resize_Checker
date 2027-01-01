# Resize Checker

<img src="../public/icons/icon-192.png" alt="Resize Checker" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-GLSL-ff8fb1?logo=webgl&logoColor=white)
![0 dependencies](https://img.shields.io/badge/runtime_dependencies-0-5fe3a8)
![Node.js 22.18+](https://img.shields.io/badge/Node.js-22.18%2B-5fa04e?logo=nodedotjs&logoColor=white)
![Languages EN, RU, ES](https://img.shields.io/badge/Languages-EN%2C_RU%2C_ES-7cc4ff)
![Themes light, dark](https://img.shields.io/badge/Themes-light%2C_dark-c6a4ff)
![Width 100–3000 px](https://img.shields.io/badge/Width-100%E2%80%933000_px-ffd23f)
[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Check](https://github.com/d9911/Resize_Checker/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/Resize_Checker/actions/workflows/check.yml)

Tira de la palabra gigante y mira cómo se comporta una página web con cualquier ancho de pantalla.

**Sitio:** [resize-checker.d9911.org](https://resize-checker.d9911.org/)

![La palabra se estira, la página de abajo cambia de ancho y el sitio cambia de colores](demo.gif)

## Funciones

- Cambia el ancho de la vista previa de 100 a 3000 px: tira de la palabra **RESIZE** o del borde de la vista previa, pulsa un tamaño (320, 375, 425, 768, 1024, 1440) o escribe un número.
- Muestra una página por su dirección `http(s)` o a partir de HTML pegado. Ctrl/⌘ + Enter la carga desde el campo.
- Empieza con una página de ejemplo que se reorganiza mientras tiras.
- Cada tamaño tiene su sabor: los colores de todo el sitio pasan de fresa a 320 px a uva a 1440 px.
- Funciona en español, inglés y ruso, con tema oscuro y claro, y recuerda la elección en el navegador.
- Se maneja con el teclado: las flechas cambian el ancho 1 px, Page Up y Page Down 50 px, Home y End van a los límites.
- Se queda quieto si el sistema pide reducir el movimiento.

Si un sitio prohíbe mostrarse dentro de otras páginas (`X-Frame-Options` o `frame-ancestors`), la vista previa queda vacía. La vista previa funciona en un entorno aislado que solo permite scripts y formularios, así que las páginas que necesitan cookies o almacenamiento pueden comportarse de otra forma.

## Capturas

| Seis tamaños, seis sabores, dos temas |
| --- |
| ![Seis tamaños, seis sabores, dos temas](flavours.png) |

| Inglés, claro | Ruso, oscuro | Español, vista previa |
| --- | --- | --- |
| ![Móvil: Inglés, claro](phone-1.png) | ![Móvil: Ruso, oscuro](phone-2.png) | ![Móvil: Español, vista previa](phone-3.png) |

## Ejecución local

Se necesitan Node.js 22.18+ o 24+ y npm.

```bash
npm ci
npm run dev             # servidor de desarrollo en el puerto 3000
npm run lint            # ESLint
npm test                # pruebas
npm run build           # comprobación de tipos, dist/ para el sitio e index.html en la raíz
```

## Estructura

```text
index.html                    página lista, creada por la compilación; se abre con cualquier servidor
public/                       cabeceras, iconos, manifiesto, robots.txt, sitemap.xml
src/index.html                marcado y metadatos
src/app/                      punto de entrada que conecta las funciones y estilos globales
src/features/width/           ancho: reglas, tamaños y campo propio
             flavour/         colores de cada ancho
             stretch-word/    palabra gigante y su tirador
             taffy/           fondo en WebGL
             preview/         marco, campo de origen, página de ejemplo
             gum-scrollbar/   barra de desplazamiento
             language/        traducciones y menú
             theme/           temas oscuro y claro
             design-prompt/   descripción del diseño
src/shared/                   muelle, arrastre, avisos, almacenamiento
src/fonts/                    Anybody, Rubik (SIL OFL 1.1)
tools/                        ajustes de Vite y ESLint, compilación en un archivo
```

`domain` contiene reglas sin API del navegador y está cubierto por pruebas. Las funciones no se importan entre sí; las conecta `src/app/main.ts`. `docs/archive/` guarda archivos que el proyecto ya no usa.

## Tecnologías

Todo lo que se estira aquí está escrito a mano: sin frameworks, sin bibliotecas de animación ni 3D, **0 dependencias en tiempo de ejecución**.

```mermaid
flowchart LR
  word["Tirar de la palabra"] --> width(("Ancho, px"))
  edge["Tirar del borde de la vista previa"] --> width
  preset["Tamaño fijo o número"] --> width
  width --> frame["Marco de la vista previa"]
  width --> spring{{"Muelle"}}
  spring --> letters["Las letras se estiran"]
  spring --> colours["Los colores fluyen"]
  spring --> gum["Fondo de chicle"]
```

El marco recibe el ancho exacto al instante; la palabra, los colores y el fondo lo siguen con un mismo muelle.

### De qué está hecho

| Tecnología | Qué hace aquí | Código |
| --- | --- | --- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-ff8fb1?logo=webgl&logoColor=white) | Dibuja el chicle: un solo shader crea las hebras, los brillos y las gotas que cuelgan. Como máximo 24 fotogramas por segundo, una imagen más pequeña en un dispositivo lento y parada total fuera de la pantalla. | [taffy.frag](../src/features/taffy/taffy.frag) |
| ![Variable font Anybody](https://img.shields.io/badge/Variable_font-Anybody-ff9d6e?logo=googlefonts&logoColor=white) | Anybody tiene un eje de ancho de 50 a 150, así que las letras se ensanchan de verdad en vez de aplastarse. El extremo del que se tira cede más, como el chicle real. | [stretch.ts](../src/features/stretch-word/domain/stretch.ts) |
| ![Spring 260 / 15](https://img.shields.io/badge/Spring-260_%2F_15-ffd23f) | Un pequeño cálculo físico con rigidez 260 y amortiguación 15 hace que la palabra oscile al soltarla. | [motion.ts](../src/shared/motion.ts) |
| ![CSS color-mix()](https://img.shields.io/badge/CSS-color--mix%28%29-663399?logo=css&logoColor=white) | Crea los temas claro y oscuro con solo dos colores del sabor actual. | [tokens.css](../src/app/styles/tokens.css) |
| ![SVG scrollbar](https://img.shields.io/badge/SVG-scrollbar-ffb13b?logo=svg&logoColor=ffb13b) | La barra de desplazamiento es una hebra de chicle: su contorno se redibuja al desplazarse y se afina con la longitud. | [gum-scrollbar.ts](../src/features/gum-scrollbar/gum-scrollbar.ts) |
| ![Pointer Events mouse, touch, pen](https://img.shields.io/badge/Pointer_Events-mouse%2C_touch%2C_pen-5fe3a8) | El mismo código tira de la palabra, del marco y de la barra con ratón, dedo o lápiz. | [pull.ts](../src/shared/pull.ts) |
| ![iframe sandbox](https://img.shields.io/badge/iframe-sandbox-e34f26?logo=html5&logoColor=white) | La página que se comprueba funciona aparte del sitio y no puede leer ni el sitio ni su almacenamiento. | [preview.ts](../src/features/preview/preview.ts) |
| ![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white) | Tipos estrictos en todo el código. Node.js ejecuta las pruebas directamente desde los archivos `.ts`, sin compilar. | [tsconfig.json](../src/tsconfig.json) |
| ![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white) | Crea dos versiones de una misma fuente: un sitio para el alojamiento y una sola página con fuentes, estilos y código dentro. | [vite.config.ts](../tools/vite.config.ts) |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | Comprueba el estilo, las pruebas, los tipos y la compilación en cada push. | [check.yml](../.github/workflows/check.yml) |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Sirve los archivos estáticos terminados; no hay código de servidor. | [wrangler.jsonc](../wrangler.jsonc) |

### Seis sabores

![320 px](https://img.shields.io/badge/320_px-ff8fb1) ![375 px](https://img.shields.io/badge/375_px-ff9d6e) ![425 px](https://img.shields.io/badge/425_px-ffd23f) ![768 px](https://img.shields.io/badge/768_px-5fe3a8) ![1024 px](https://img.shields.io/badge/1024_px-7cc4ff) ![1440 px](https://img.shields.io/badge/1440_px-c6a4ff)

Entre los tamaños los colores se mezclan. Una [prueba](../src/features/flavour/domain/flavour.test.ts) recorre los 2901 anchos de 100 a 3000 px y comprueba que el contraste de los dos colores principales sea al menos 6:1.

### Cuánto pesa el sitio

![JavaScript 23,4 KB → 10,0 KB gzip](https://img.shields.io/badge/JavaScript-23%2C4_KB_%E2%86%92_10%2C0_KB_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![CSS 9,8 KB → 3,0 KB gzip](https://img.shields.io/badge/CSS-9%2C8_KB_%E2%86%92_3%2C0_KB_gzip-663399?logo=css&logoColor=white)
![Fuentes 107,3 KB](https://img.shields.io/badge/Fuentes-107%2C3_KB-4285f4?logo=googlefonts&logoColor=white)

Medido en `dist/` después de `npm run build`, 23 de diciembre de 2026.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2027.

## Licencia

El código usa la GNU General Public License v3 con condiciones adicionales del autor al final del archivo: publicar copias y el uso comercial requieren permiso por escrito. El texto completo está en [LICENSE](../LICENSE).

Las fuentes [Anybody](../src/fonts/anybody-LICENSE.txt) y [Rubik](../src/fonts/rubik-LICENSE.txt) usan la SIL Open Font License 1.1.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Anybody: OFL-1.1](https://img.shields.io/badge/Anybody-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/anybody-LICENSE.txt)
[![Rubik: OFL-1.1](https://img.shields.io/badge/Rubik-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/rubik-LICENSE.txt)
