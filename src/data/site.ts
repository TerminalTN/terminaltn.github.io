export type Lang = 'fr' | 'en';

export const SITE = {
  name: 'TerminalTN',
  author: 'Amine Brini',
  url: 'https://terminaltn.github.io',
  links: {
    github: 'https://github.com/TerminalTN',
    youtube: 'https://www.youtube.com/@TerminalTN',
    youtubeRagEp1: 'https://youtu.be/FlMJh3KRops',
    youtubeHarness: 'https://youtu.be/Jcv5jXjKvq0',
    colabHarness:
      'https://colab.research.google.com/github/TerminalTN/terminaltn.github.io/blob/main/public/notebooks/harness_couffin_de_la_semaine.ipynb',
    notebookHarnessDownload: '/notebooks/harness_couffin_de_la_semaine.ipynb',
    linkedin: 'https://www.linkedin.com/in/amine-brini/',
    radartn: 'https://radartn.pages.dev',
    fatouraRepo: 'https://github.com/TerminalTN/fatoura-vl-4b',
    fatouraHf: 'https://huggingface.co/ABrini/fatoura-vl-4b-v0.4',
    ragRepo: 'https://github.com/TerminalTN/rag-bm25-md',
  },
} as const;

export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  if (lang === 'en') {
    return withTrailing === '/' ? '/en/' : `/en${withTrailing}`;
  }
  return withTrailing;
}

export function getAlternatePath(pathname: string, targetLang: Lang): string {
  let normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (normalized.startsWith('/en/')) {
    normalized = normalized.slice(3);
  }
  if (!normalized.startsWith('/')) {
    normalized = `/${normalized}`;
  }
  return localizePath(normalized, targetLang);
}
