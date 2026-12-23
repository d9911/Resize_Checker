import { find } from '../../shared/dom.ts';
import { isValidWidth } from './domain/width.ts';

interface WidthControlsOptions {
  onChange: (px: number) => void;
}

/** Preset buttons and the field for any other width. */
export function createWidthControls({ onChange }: WidthControlsOptions) {
  const presets = document.querySelectorAll<HTMLInputElement>('input[name="preset-width"]');
  const customInput = find<HTMLInputElement>('#custom-breakpoint');

  const clearCustom = (): void => {
    customInput.value = '';
    customInput.removeAttribute('aria-invalid');
  };

  presets.forEach(preset => {
    preset.addEventListener('change', () => {
      clearCustom();
      onChange(Number(preset.value));
    });
  });

  customInput.addEventListener('input', () => {
    const { valid } = customInput.validity;
    customInput.setAttribute('aria-invalid', String(!valid));
    if (valid && isValidWidth(customInput.valueAsNumber)) onChange(customInput.valueAsNumber);
  });

  return {
    show(px: number): void {
      let isPreset = false;
      presets.forEach(preset => {
        preset.checked = Number(preset.value) === px;
        isPreset ||= preset.checked;
      });
      if (document.activeElement === customInput) return;
      clearCustom();
      if (!isPreset) customInput.value = String(px);
    },
  };
}
