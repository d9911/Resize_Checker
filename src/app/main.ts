import '../fonts/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import '../features/width/width-controls.css';
import { createDesignPrompt } from '../features/design-prompt/design-prompt.ts';
import { createFlavour } from '../features/flavour/flavour.ts';
import { createGumScrollbar } from '../features/gum-scrollbar/gum-scrollbar.ts';
import { createLanguage } from '../features/language/language.ts';
import { createPreview } from '../features/preview/preview.ts';
import { createStretchWord } from '../features/stretch-word/stretch-word.ts';
import { createTaffy } from '../features/taffy/taffy.ts';
import { createTheme } from '../features/theme/theme.ts';
import {
  clampWidth,
  DEFAULT_WIDTH,
  MAX_WIDTH,
  MIN_WIDTH,
  shareToWidth,
  stickToPreset,
  widthToShare,
} from '../features/width/domain/width.ts';
import { createWidthControls } from '../features/width/width-controls.ts';
import { showCurrentYear } from '../shared/current-year.ts';
import { createSpring } from '../shared/motion.ts';

const language = createLanguage({ onChange: showLanguage });
const { translate } = language;
const theme = createTheme({ translate, onChange: paint });
const flavour = createFlavour();
const taffy = createTaffy();
const controls = createWidthControls({ onChange: setWidth });
const word = createStretchWord({ min: MIN_WIDTH, max: MAX_WIDTH, shareToWidth, onPull: pullTo, onStep: setWidth });
const preview = createPreview({ translate, onPull: pullTo });

let share = widthToShare(DEFAULT_WIDTH);
const gum = createSpring({
  value: share,
  stiffness: 260,
  damping: 15,
  onChange(value, velocity) {
    share = value;
    word.stretch(value, velocity);
    paint();
  },
});

/** Colours follow the drawn gum, so they flow together with it. */
function paint(): void {
  const isDark = theme.current() === 'dark';
  taffy.paint({ ...flavour.apply(shareToWidth(share), isDark), isDark, share });
}

function setWidth(px: number): void {
  const width = clampWidth(px);
  controls.show(width);
  word.show(width);
  preview.setWidth(width);
  gum.to(widthToShare(width));
}

function pullTo(px: number): void {
  setWidth(stickToPreset(clampWidth(px)));
}

function showLanguage(): void {
  theme.refresh();
  showSample();
}

function showSample(): void {
  preview.showSample({
    language: language.current(),
    brand: 'Gum & Co',
    title: translate('sampleTitle'),
    text: translate('sampleText'),
    menu: translate('sampleMenu').split('|'),
    cards: translate('sampleCards').split('|'),
    states: translate('sampleStates').split('|') as [string, string, string],
  });
}

word.stretch(share, 0);
setWidth(DEFAULT_WIDTH);
paint();
showSample();
showCurrentYear();
createGumScrollbar();
createDesignPrompt({ translate });
