# Resize Checker

<img src="../public/icons/icon-192.png" alt="Resize Checker" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-ff8fb1)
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

HTML, CSS, TypeScript, Vite, WebGL y fuentes variables. No hay dependencias en tiempo de ejecución.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Lee las condiciones completas en [LICENSE](../LICENSE).

Las fuentes [Anybody](../src/fonts/anybody-LICENSE.txt) y [Rubik](../src/fonts/rubik-LICENSE.txt) se distribuyen con la licencia SIL Open Font License 1.1.
