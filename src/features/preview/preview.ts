import './preview.css';
import { find } from '../../shared/dom.ts';
import { showNotice } from '../../shared/notice.ts';
import { makePullable } from '../../shared/pull.ts';
import { parseSource } from './domain/source.ts';
import { createSample, type SampleTexts } from './sample.ts';

interface PreviewOptions {
  translate: (key: 'load' | 'loading' | 'enterSource' | 'unsupportedUrl') => string;
  onPull: (px: number) => void;
}

/** The frame with the checked page and the field that fills it. */
export function createPreview({ translate, onPull }: PreviewOptions) {
  const viewport = find<HTMLElement>('[data-preview-viewport]');
  const frame = find<HTMLElement>('[data-preview-frame]');
  const handle = find<HTMLElement>('[data-preview-handle]');
  const widthLabel = find<HTMLElement>('[data-preview-width]');
  const iframe = find<HTMLIFrameElement>('#preview-frame');
  const sourceInput = find<HTMLTextAreaElement>('#input-source');
  const goButton = find<HTMLButtonElement>('#go-button');
  let current = 0;
  let isSampleShown = true;

  function showHtml(html: string): void {
    iframe.removeAttribute('src');
    iframe.srcdoc = html;
  }

  function loadContent(): void {
    const source = parseSource(sourceInput.value);
    if (source.kind === 'empty' || source.kind === 'unsupported-url') {
      showNotice(translate(source.kind === 'empty' ? 'enterSource' : 'unsupportedUrl'));
      sourceInput.focus();
      return;
    }
    isSampleShown = false;
    goButton.textContent = translate('loading');
    if (source.kind === 'url') {
      iframe.removeAttribute('srcdoc');
      iframe.src = source.content;
    } else {
      showHtml(source.content);
    }
  }

  goButton.addEventListener('click', loadContent);
  iframe.addEventListener('load', () => (goButton.textContent = translate('load')));
  sourceInput.addEventListener('keydown', event => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) loadContent();
  });

  makePullable({
    handle,
    onStart() {
      const room = viewport.clientWidth - handle.offsetWidth;
      const startEdge = current <= room ? (room + current) / 2 : current;
      frame.classList.add('frame--pulled');
      // A frame narrower than the page stays centred, so its edge moves half as far as its width.
      return distance => {
        const edge = startEdge + distance;
        onPull(edge <= room ? edge * 2 - room : edge);
      };
    },
    onEnd: () => frame.classList.remove('frame--pulled'),
  });

  return {
    setWidth(px: number): void {
      current = px;
      frame.style.width = `${px}px`;
      widthLabel.textContent = `${px} px`;
    },
    /** Keeps the texts of the first page in the chosen language until something else is loaded. */
    showSample(texts: SampleTexts): void {
      if (isSampleShown) showHtml(createSample(texts));
    },
  };
}
