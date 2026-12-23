Apply this design to the interface I describe next. Keep the existing behaviour and texts; change only the presentation.

# Pulled gum

## Idea

The interface is made of chewing gum. One main value of the product (a width, an amount, a level) is a thing the user can pull. A giant word on the first screen is the control: pulling its end stretches the letters and changes the value. The colour of the whole page is the flavour of that value and flows with it. The word is the only loud element; everything else is flat, large and quiet.

## Colours

The page uses only two colours at a time, both taken from the current flavour:

| Flavour | Candy | Deep |
| --- | --- | --- |
| Strawberry | #ff8fb1 | #4a0b27 |
| Peach | #ff9d6e | #4a1606 |
| Lemon | #ffd23f | #3d2600 |
| Mint | #5fe3a8 | #04331f |
| Blueberry | #7cc4ff | #072a52 |
| Grape | #c6a4ff | #2b0d57 |

- Light theme: the page is candy, text and solid shapes are deep, fields are candy 35% with white.
- Dark theme: the page is deep, text and solid shapes are candy 88% with white, fields are deep 88% with candy.
- Values between two flavours blend their colours channel by channel, so the page never jumps.
- White appears only inside a content frame. No greys, no shadows, no gradients on controls.

## Typography

- Giant word, value on the knob, small readouts: Anybody (SIL OFL), weight 800, width axis 50–150. Latin letters and digits only.
- Everything else: Rubik (SIL OFL). Body 17px/1.5, lead 18–24px weight 500, headings 20–22px weight 700, labels weight 600.
- Sentence case everywhere. No small caps labels above headings.

## The word

- Height: clamp(8.5rem, 16vw, 17rem), letters stand on one line.
- At the smallest value the word takes 20% of the free width, at the largest one all of it. Use a logarithmic scale if the range is wide.
- Letters stretch with the width axis of the font first and are scaled only beyond its limits. The letters near the pulled end take more of the extra width (up to 2.1 times), the held end takes less.
- The longer the word, the lower it gets: up to 22% of its height.
- At the end sits a round knob, 72–120px, in the text colour, with the value and a two-way arrow in the page colour.

## Layout

- First screen: product name on the left, language and theme buttons on the right, then the word, then one sentence. The gum background ends below it in soft sagging drops.
- Under it the controls on the plain page colour, aligned to the left edge. Side margins clamp(1rem, 4vw, 4rem).
- Presets are drops in a row. Each has its own candy colour in both themes, a 2px outline, and a width that hints at its value; the chosen one gets wider, takes the text colour and has a 3px inner ring in the page colour.
- Fields, buttons and drops are 56px high pills with a radius of 28px. The content frame has a radius of 20px and a pull tab on its right edge.
- Phone: one column, drops in three columns, no horizontal scrolling from 320px.
- Footer: years on the left, a small icon in the centre, the author on the right.

## Motion

- The word, knob and colours follow one spring: stiffness 260, damping 15. A fast pull skews the word by up to 8 degrees and tilts the knob by up to 14.
- A pressed button stretches sideways a little (scaleX 1.05–1.12). Notices pop out from the right edge the same way.
- No entrance animations and no effects on scroll.

## Background

A WebGL fragment shader without libraries: 6–7 horizontal strands with slow waves, each with its own tone, a soft shade near its edges and one thin highlight. A small value gives short wrinkled waves, a large one long and almost straight ones. In the light theme strands are candy mixed with 12–50% white, in the dark theme deep mixed with 5–18% candy.

At most 24 frames per second, drawn at 60% of the screen resolution, 35% on a slow device. It stops outside the screen and in a hidden tab. Without WebGL the plain page colour stays.

## Scrollbar

With a mouse the page scrollbar is a strand of gum: it sticks to the top edge, stretches after a round blob while the page scrolls, gets thinner with length and sways after a fast scroll. The blob can be dragged. The native scrollbar is hidden only while this one is visible; touch screens keep the native one.

## Accessibility

- Text contrast is at least 4.5:1, also over the background.
- The knob is a slider for screen readers: arrows change the value by 1, Page Up and Page Down by 50, Home and End go to the limits.
- Touch targets are at least 44px. Focus is a 3px outline in the text colour with a 3px gap.
- With reduced motion the word jumps to its new width and the background is a still picture.
- Decoration (word, background, scrollbar) is hidden from screen readers.
