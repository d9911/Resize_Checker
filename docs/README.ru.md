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

Потяните огромное слово и посмотрите, как веб-страница ведёт себя на экране любой ширины.

**Сайт:** [resize-checker.d9911.org](https://resize-checker.d9911.org/)

![Слово тянется, страница ниже меняет ширину, а сайт меняет цвета](demo.gif)

## Возможности

- Меняет ширину предпросмотра от 100 до 3000 px: потяните слово **RESIZE** или край предпросмотра, нажмите готовый размер (320, 375, 425, 768, 1024, 1440) или введите число.
- Показывает страницу по адресу `http(s)` или из вставленного HTML. Ctrl/⌘ + Enter загружает её прямо из поля.
- Сразу показывает пример страницы, который перестраивается, пока вы тянете.
- У каждого размера свой вкус: цвета всего сайта перетекают от клубники на 320 px до винограда на 1440 px.
- Работает на русском, английском и испанском, в тёмной и светлой теме, и запоминает выбор в браузере.
- Управляется с клавиатуры: стрелки меняют ширину на 1 px, Page Up и Page Down на 50 px, Home и End ведут к границам.
- Не двигается, если в системе включено уменьшение движения.

Если сайт запрещает показывать себя внутри других страниц (`X-Frame-Options` или `frame-ancestors`), предпросмотр останется пустым. Предпросмотр работает в песочнице, где разрешены только скрипты и формы, поэтому страницы с cookie или хранилищем браузера могут вести себя иначе.

## Скриншоты

| Шесть размеров, шесть вкусов, две темы |
| --- |
| ![Шесть размеров, шесть вкусов, две темы](flavours.png) |

| Английский, светлая | Русский, тёмная | Испанский, предпросмотр |
| --- | --- | --- |
| ![Телефон: Английский, светлая](phone-1.png) | ![Телефон: Русский, тёмная](phone-2.png) | ![Телефон: Испанский, предпросмотр](phone-3.png) |

## Запуск локально

Нужны Node.js 22.18+ или 24+ и npm.

```bash
npm ci
npm run dev             # сервер разработки на порту 3000
npm run lint            # ESLint
npm test                # тесты
npm run build           # проверка типов, dist/ для сайта и index.html в корне
```

## Структура

```text
index.html                    готовая страница, её делает сборка; открывается любым сервером
public/                       заголовки, иконки, манифест, robots.txt, sitemap.xml
src/index.html                разметка и метаданные
src/app/                      точка входа, которая соединяет функции, и общие стили
src/features/width/           ширина: правила, готовые размеры, своё число
             flavour/         цвета каждой ширины
             stretch-word/    огромное слово и его ручка
             taffy/           фон на WebGL
             preview/         рамка, поле источника, пример страницы
             gum-scrollbar/   полоса прокрутки
             language/        переводы и меню
             theme/           тёмная и светлая темы
             design-prompt/   описание дизайна
src/shared/                   пружина, перетаскивание, сообщения, хранилище
src/fonts/                    Anybody, Rubik (SIL OFL 1.1)
tools/                        настройки Vite и ESLint, сборка в один файл
```

В `domain` лежат правила без API браузера, они покрыты тестами. Функции не импортируют друг друга, их соединяет `src/app/main.ts`. В `docs/archive/` хранятся файлы, которые проект больше не использует.

## Технологии

Всё, что здесь тянется, написано вручную: без фреймворков, без библиотек анимации и 3D, **0 зависимостей во время работы**.

```mermaid
flowchart LR
  word["Тянем слово"] --> width(("Ширина, px"))
  edge["Тянем край превью"] --> width
  preset["Готовый размер или число"] --> width
  width --> frame["Рамка превью"]
  width --> spring{{"Пружина"}}
  spring --> letters["Буквы тянутся"]
  spring --> colours["Цвета перетекают"]
  spring --> gum["Фон из жвачки"]
```

Рамка получает точную ширину сразу, а слово, цвета и фон догоняют её на одной общей пружине.

### Из чего сделано

| Технология | Что делает здесь | Код |
| --- | --- | --- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-ff8fb1?logo=webgl&logoColor=white) | Рисует жвачку: один шейдер создаёт пряди, блики и провисающие капли. Не больше 24 кадров в секунду, на слабом устройстве картинка меньше, за пределами экрана полная остановка. | [taffy.frag](../src/features/taffy/taffy.frag) |
| ![Variable font Anybody](https://img.shields.io/badge/Variable_font-Anybody-ff9d6e?logo=googlefonts&logoColor=white) | У Anybody есть ось ширины от 50 до 150, поэтому буквы правда становятся шире, а не сплющиваются. Край, за который тянут, поддаётся сильнее, как у настоящей жвачки. | [stretch.ts](../src/features/stretch-word/domain/stretch.ts) |
| ![Spring 260 / 15](https://img.shields.io/badge/Spring-260_%2F_15-ffd23f) | Небольшой физический расчёт с жёсткостью 260 и затуханием 15: слово покачивается, когда его отпускают. | [motion.ts](../src/shared/motion.ts) |
| ![CSS color-mix()](https://img.shields.io/badge/CSS-color--mix%28%29-663399?logo=css&logoColor=white) | Собирает светлую и тёмную темы всего из двух цветов текущего вкуса. | [tokens.css](../src/app/styles/tokens.css) |
| ![SVG scrollbar](https://img.shields.io/badge/SVG-scrollbar-ffb13b?logo=svg&logoColor=ffb13b) | Полоса прокрутки страницы сделана как нить жвачки: контур перерисовывается при прокрутке и тоньшает с длиной. | [gum-scrollbar.ts](../src/features/gum-scrollbar/gum-scrollbar.ts) |
| ![Pointer Events mouse, touch, pen](https://img.shields.io/badge/Pointer_Events-mouse%2C_touch%2C_pen-5fe3a8) | Один и тот же код тянет слово, рамку и полосу прокрутки мышью, пальцем или пером. | [pull.ts](../src/shared/pull.ts) |
| ![iframe sandbox](https://img.shields.io/badge/iframe-sandbox-e34f26?logo=html5&logoColor=white) | Проверяемая страница работает отдельно от сайта и не может прочитать ни его, ни его хранилище. | [preview.ts](../src/features/preview/preview.ts) |
| ![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white) | Строгие типы во всём коде. Node.js запускает тесты прямо из файлов `.ts`, без сборки. | [tsconfig.json](../src/tsconfig.json) |
| ![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white) | Делает из одного исходника две версии: сайт для хостинга и одну страницу, где шрифты, стили и код уже внутри. | [vite.config.ts](../tools/vite.config.ts) |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | При каждом пуше проверяет стиль кода, тесты, типы и сборку. | [check.yml](../.github/workflows/check.yml) |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Раздаёт готовые статические файлы, серверного кода нет. | [wrangler.jsonc](../wrangler.jsonc) |

### Шесть вкусов

![320 px](https://img.shields.io/badge/320_px-ff8fb1) ![375 px](https://img.shields.io/badge/375_px-ff9d6e) ![425 px](https://img.shields.io/badge/425_px-ffd23f) ![768 px](https://img.shields.io/badge/768_px-5fe3a8) ![1024 px](https://img.shields.io/badge/1024_px-7cc4ff) ![1440 px](https://img.shields.io/badge/1440_px-c6a4ff)

Между размерами цвета смешиваются. [Тест](../src/features/flavour/domain/flavour.test.ts) проходит все 2901 значение ширины от 100 до 3000 px и проверяет, что контраст двух главных цветов не ниже 6:1.

### Сколько весит сайт

![JavaScript 23,4 КБ → 10,0 КБ gzip](https://img.shields.io/badge/JavaScript-23%2C4_%D0%9A%D0%91_%E2%86%92_10%2C0_%D0%9A%D0%91_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![CSS 9,8 КБ → 3,0 КБ gzip](https://img.shields.io/badge/CSS-9%2C8_%D0%9A%D0%91_%E2%86%92_3%2C0_%D0%9A%D0%91_gzip-663399?logo=css&logoColor=white)
![Шрифты 107,3 КБ](https://img.shields.io/badge/%D0%A8%D1%80%D0%B8%D1%84%D1%82%D1%8B-107%2C3_%D0%9A%D0%91-4285f4?logo=googlefonts&logoColor=white)

Измерено в `dist/` после `npm run build`, 23 декабря 2026.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2027.

## Лицензия

Код распространяется по GNU General Public License v3 с дополнительными условиями автора в конце файла: публиковать копии и использовать проект коммерчески можно только с письменного разрешения. Полный текст в файле [LICENSE](../LICENSE).

Шрифты [Anybody](../src/fonts/anybody-LICENSE.txt) и [Rubik](../src/fonts/rubik-LICENSE.txt) распространяются по SIL Open Font License 1.1.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Anybody: OFL-1.1](https://img.shields.io/badge/Anybody-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/anybody-LICENSE.txt)
[![Rubik: OFL-1.1](https://img.shields.io/badge/Rubik-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/rubik-LICENSE.txt)
