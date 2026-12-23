export interface SampleTexts {
  language: string;
  brand: string;
  menu: readonly string[];
  title: string;
  text: string;
  cards: readonly string[];
  states: readonly [phone: string, tablet: string, desktop: string];
}

/** A tiny responsive page for the first visit: it rebuilds itself while the frame is pulled. */
export const createSample = ({ language, brand, menu, title, text, cards, states }: SampleTexts): string => `<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${brand}</title>
<style>
* { box-sizing: border-box; margin: 0 }
body { min-height: 100vh; font: 16px/1.5 system-ui, sans-serif; color: #1d1530; background: #fff }
header { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 20px; border-bottom: 2px solid #1d1530 }
header b { font-size: 20px }
nav { display: none; gap: 24px }
.burger { width: 26px; height: 18px; border-block: 3px solid; position: relative }
.burger::after { content: ""; position: absolute; inset: 4.5px 0 auto; border-top: 3px solid }
main { display: grid; gap: 24px; padding: 24px 20px 32px }
h1 { font-size: clamp(30px, 6.4vw, 64px); line-height: 1.05; letter-spacing: -.02em; text-wrap: balance }
.lead p { margin-top: 12px; max-width: 46ch }
.lead strong { display: inline-block; margin-top: 16px; padding: 6px 14px; border-radius: 99px; background: #1d1530; color: #fff; font-weight: 600 }
.lead strong::before { content: "${states[0]}" }
.cards { display: grid; gap: 16px }
.cards div { min-height: 104px; padding: 16px; border-radius: 6px 28px 28px 28px; font-weight: 600; display: flex; align-items: end }
.cards div:nth-child(1) { background: #ff8fb1 }
.cards div:nth-child(2) { background: #ffd23f }
.cards div:nth-child(3) { background: #7cc4ff }
@media (min-width: 600px) {
  nav { display: flex }
  .burger { display: none }
  .cards { grid-template-columns: repeat(3, 1fr) }
  .cards div { min-height: 180px }
  .lead strong::before { content: "${states[1]}" }
}
@media (min-width: 1000px) {
  header, main { padding-inline: 48px }
  main { grid-template-columns: 1.1fr 1fr; align-items: center; min-height: 480px }
  .cards div { min-height: 300px }
  .lead strong::before { content: "${states[2]}" }
}
</style>
</head>
<body>
<header><b>${brand}</b><nav>${menu.map(item => `<span>${item}</span>`).join('')}</nav><i class="burger"></i></header>
<main>
<section class="lead"><h1>${title}</h1><p>${text}</p><strong></strong></section>
<section class="cards">${cards.map(card => `<div>${card}</div>`).join('')}</section>
</main>
</body>
</html>`;
