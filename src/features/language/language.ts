import './language.css';
import { find } from '../../shared/dom.ts';
import { readPreference, savePreference } from '../../shared/preferences.ts';
import { translations, type Language, type TranslationKey } from './translations.ts';

const STORAGE_KEY = 'resizeCheckerLanguage';

const isLanguage = (value: string | null | undefined): value is Language => typeof value === 'string' && Object.hasOwn(translations, value);

function resolveLanguage(): Language {
  const query = new URLSearchParams(location.search).get('lang');
  if (isLanguage(query)) return query;
  const saved = readPreference(STORAGE_KEY);
  if (isLanguage(saved)) return saved;
  const browser = navigator.language.slice(0, 2).toLowerCase();
  return isLanguage(browser) ? browser : 'en';
}

interface LanguageOptions {
  onChange: () => void;
}

/** Translates the page and runs the language menu. */
export function createLanguage({ onChange }: LanguageOptions) {
  const trigger = find<HTMLButtonElement>('#language-trigger');
  const menu = find<HTMLElement>('#language-options');
  const options = Array.from(menu.querySelectorAll<HTMLButtonElement>('[data-language]'));
  let current = resolveLanguage();

  const translate = (key: TranslationKey): string => translations[current][key];

  function translateAll(attribute: string, apply: (element: Element, text: string) => void): void {
    document.querySelectorAll(`[${attribute}]`).forEach(element => {
      apply(element, translate(element.getAttribute(attribute) as TranslationKey));
    });
  }

  function apply(language: Language): void {
    current = language;
    savePreference(STORAGE_KEY, language);
    document.documentElement.lang = language;
    document.title = translate('pageTitle');
    find('meta[name="description"]').setAttribute('content', translate('description'));
    translateAll('data-i18n', (element, text) => (element.textContent = text));
    for (const name of ['placeholder', 'aria-label', 'title']) {
      translateAll(`data-i18n-${name}`, (element, text) => element.setAttribute(name, text));
    }
    find('#language-current').textContent = language.toUpperCase();
    trigger.setAttribute('aria-label', `${translate('language')}: ${language.toUpperCase()}`);
    options.forEach(option => option.setAttribute('aria-selected', String(option.dataset['language'] === language)));
  }

  function close(restoreFocus = false): void {
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus();
  }

  function open(): void {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    options.find(option => option.dataset['language'] === current)?.focus();
  }

  trigger.addEventListener('click', () => (menu.hidden ? open() : close()));

  options.forEach((option, index) => {
    option.addEventListener('click', () => {
      apply(option.dataset['language'] as Language);
      onChange();
      close(true);
    });
    option.addEventListener('keydown', event => {
      const next = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: -1 }[event.key];
      if (event.key === 'Escape') close(true);
      else if (next !== undefined) options.at(next % options.length)?.focus();
      else return;
      event.preventDefault();
    });
  });

  document.addEventListener('click', ({ target }) => {
    if (!trigger.contains(target as Node) && !menu.contains(target as Node)) close();
  });
  menu.addEventListener('focusout', ({ relatedTarget }) => {
    if (relatedTarget && relatedTarget !== trigger && !menu.contains(relatedTarget as Node)) close();
  });

  apply(current);
  return { translate, current: () => current };
}
