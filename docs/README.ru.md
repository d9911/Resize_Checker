# Resize Checker

<img src="../public/icons/icon-192.png" alt="Resize Checker" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-ff8fb1)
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

HTML, CSS, TypeScript, Vite, WebGL и вариативные шрифты. Зависимостей во время работы нет.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия в файле [LICENSE](../LICENSE).

Шрифты [Anybody](../src/fonts/anybody-LICENSE.txt) и [Rubik](../src/fonts/rubik-LICENSE.txt) распространяются по лицензии SIL Open Font License 1.1.
