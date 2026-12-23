export type Source = { kind: 'url'; content: string } | { kind: 'html'; content: string } | { kind: 'empty' } | { kind: 'unsupported-url' };

/** Decides whether the pasted text is a web address or HTML code. */
export function parseSource(text: string): Source {
  const content = text.trim();
  if (!content) return { kind: 'empty' };
  let protocol: string;
  try {
    ({ protocol } = new URL(content));
  } catch {
    return { kind: 'html', content };
  }
  return protocol === 'http:' || protocol === 'https:' ? { kind: 'url', content } : { kind: 'unsupported-url' };
}
