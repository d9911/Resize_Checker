import { find } from '../../shared/dom.ts';
import { readPreference, savePreference } from '../../shared/preferences.ts';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'resizeCheckerTheme';

interface ThemeOptions {
  translate: (key: 'lightTheme' | 'darkTheme') => string;
  onChange: (theme: Theme) => void;
}

export function createTheme({ translate, onChange }: ThemeOptions) {
  const button = find<HTMLButtonElement>('#theme-toggle');
  let current: Theme = readPreference(STORAGE_KEY) === 'light' ? 'light' : 'dark';

  function show(): void {
    document.documentElement.dataset['theme'] = current;
    button.setAttribute('aria-label', translate(current === 'dark' ? 'lightTheme' : 'darkTheme'));
  }

  button.addEventListener('click', () => {
    current = current === 'dark' ? 'light' : 'dark';
    savePreference(STORAGE_KEY, current);
    show();
    onChange(current);
  });

  show();
  return { current: () => current, refresh: show };
}
