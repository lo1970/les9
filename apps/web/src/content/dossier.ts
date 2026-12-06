import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type ListItem = {
  text: string;
  children: ListItem[];
};

export type Block =
  | { kind: 'h3'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'quote'; paragraphs: string[] }
  | { kind: 'ul'; items: ListItem[] }
  | { kind: 'ol'; items: ListItem[] }
  | { kind: 'table'; headers: string[]; rows: string[][] };

export type Article = { id: string; title: string };
export type Chantier = { id: string; name: string; goal: string; lever: string };
export type FaqItem = { question: string; answer: Block[] };
export type FaqTheme = { title: string; items: FaqItem[] };

export type Dossier = {
  slogan: string;
  short: Block[];
  manifesto: Block[];
  charter: Block[];
  roadmap: Block[];
  faq: Block[];
  articles: Article[];
  chantiers: Chantier[];
  themes: FaqTheme[];
};

function dossierPath(): string {
  const candidates = [
    join(process.cwd(), 'content/fr/dossier-fondateur.md'),
    join(process.cwd(), '../../content/fr/dossier-fondateur.md'),
  ];
  for (const candidate of candidates) {
    try {
      readFileSync(candidate, 'utf8');
      return candidate;
    } catch {
      // essai suivant
    }
  }
  throw new Error('content/fr/dossier-fondateur.md introuvable');
}

function isBlockStart(line: string): boolean {
  return (
    line.startsWith('#') ||
    line.startsWith('>') ||
    line.startsWith('|') ||
    line.startsWith('- ') ||
    /^\d+\. /.test(line) ||
    /^\*\*[^*]+\*\*$/.test(line.trim())
  );
}

function parseList(
  lines: string[],
  start: number,
  ordered: boolean,
): { items: ListItem[]; next: number } {
  const items: ListItem[] = [];
  let index = start;
  while (index < lines.length) {
    const line = lines[index] ?? '';
    const match = ordered ? /^\d+\. (.*)$/.exec(line) : /^- (.*)$/.exec(line);
    if (!match) {
      break;
    }
    const text = match[1] ?? '';
    index += 1;
    const children: ListItem[] = [];
    while (index < lines.length && /^ {2}- /.test(lines[index] ?? '')) {
      children.push({ text: (lines[index] ?? '').replace(/^ {2}- /, ''), children: [] });
      index += 1;
    }
    items.push({ text, children });
  }
  return { items, next: index };
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

export function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index] ?? '';
    if (line.trim() === '') {
      index += 1;
      continue;
    }
    if (line.startsWith('### ')) {
      blocks.push({ kind: 'h3', text: line.slice(4).trim() });
      index += 1;
      continue;
    }
    if (line.startsWith('>')) {
      const quote: string[] = [];
      while (index < lines.length && (lines[index] ?? '').startsWith('>')) {
        quote.push((lines[index] ?? '').replace(/^>\s?/, ''));
        index += 1;
      }
      const paragraphs = quote
        .join('\n')
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.replace(/\n/g, ' ').trim())
        .filter((paragraph) => paragraph.length > 0);
      blocks.push({ kind: 'quote', paragraphs });
      continue;
    }
    if (line.startsWith('|')) {
      const rows: string[][] = [];
      while (index < lines.length && (lines[index] ?? '').startsWith('|')) {
        const raw = lines[index] ?? '';
        if (!/^\|\s*-+/.test(raw)) {
          rows.push(splitRow(raw));
        }
        index += 1;
      }
      const headers = rows[0] ?? [];
      blocks.push({ kind: 'table', headers, rows: rows.slice(1) });
      continue;
    }
    if (line.startsWith('- ')) {
      const list = parseList(lines, index, false);
      blocks.push({ kind: 'ul', items: list.items });
      index = list.next;
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const list = parseList(lines, index, true);
      blocks.push({ kind: 'ol', items: list.items });
      index = list.next;
      continue;
    }
    if (/^\*\*[^*]+\*\*$/.test(line.trim())) {
      blocks.push({ kind: 'p', text: line.trim() });
      index += 1;
      continue;
    }
    const paragraph = [line];
    index += 1;
    while (
      index < lines.length &&
      (lines[index] ?? '').trim() !== '' &&
      !isBlockStart(lines[index] ?? '')
    ) {
      paragraph.push(lines[index] ?? '');
      index += 1;
    }
    blocks.push({ kind: 'p', text: paragraph.join(' ') });
  }
  return blocks;
}

function section(markdown: string, numeral: 'I' | 'II' | 'III' | 'IV' | 'V'): string {
  const part = markdown
    .split(/^## /m)
    .slice(1)
    .find((chunk) => chunk.startsWith(`${numeral}. `));
  if (!part) {
    throw new Error(`Section ${numeral} absente du dossier fondateur`);
  }
  const body = part.slice(part.indexOf('\n') + 1);
  return body.trim();
}

function sloganOf(markdown: string): string {
  const preamble = markdown.split(/^## /m)[0] ?? '';
  const match = preamble.match(/^> (.+)$/m);
  if (!match?.[1]) {
    throw new Error('Slogan absent du dossier fondateur');
  }
  return match[1].trim();
}

export function articleTitle(text: string): { id: string; title: string } | undefined {
  const match = /^\*\*Article (\d+) — (.+)\*\*$/.exec(text.trim());
  if (!match?.[1] || !match[2]) {
    return undefined;
  }
  return { id: `article-${match[1]}`, title: match[2] };
}

function articlesOf(blocks: Block[]): Article[] {
  const articles: Article[] = [];
  for (const block of blocks) {
    if (block.kind !== 'p') {
      continue;
    }
    const article = articleTitle(block.text);
    if (article) {
      articles.push(article);
    }
  }
  return articles;
}

function chantiersOf(blocks: Block[]): Chantier[] {
  for (const block of blocks) {
    if (block.kind !== 'table') {
      continue;
    }
    return block.rows.map((row) => {
      const name = row[0] ?? '';
      const number = /^(\d+)\./.exec(name)?.[1] ?? name;
      return {
        id: `chantier-${number}`,
        name,
        goal: row[1] ?? '',
        lever: row[2] ?? '',
      };
    });
  }
  return [];
}

function plain(text: string): string {
  return text.replaceAll('**', '').replaceAll('*', '').trim();
}

export function faqThemes(blocks: Block[]): FaqTheme[] {
  const themes: FaqTheme[] = [];
  let theme: FaqTheme | undefined;
  let item: FaqItem | undefined;
  for (const block of blocks) {
    if (block.kind === 'h3') {
      if (item && theme) {
        theme.items.push(item);
      }
      item = undefined;
      theme = { title: block.text, items: [] };
      themes.push(theme);
      continue;
    }
    const question =
      block.kind === 'p' ? /^\*\*([^*]+)\*\*$/.exec(block.text.trim()) : undefined;
    if (question?.[1] && !articleTitle(block.kind === 'p' ? block.text : '')) {
      if (item && theme) {
        theme.items.push(item);
      }
      item = { question: plain(question[1]), answer: [] };
      continue;
    }
    if (item) {
      item.answer.push(block);
    }
  }
  if (item && theme) {
    theme.items.push(item);
  }
  return themes;
}

export function firstSentence(blocks: Block[]): string {
  for (const block of blocks) {
    const text =
      block.kind === 'p'
        ? plain(block.text)
        : block.kind === 'quote'
          ? plain(block.paragraphs[0] ?? '')
          : block.kind === 'ol' || block.kind === 'ul'
            ? plain(block.items[0]?.text ?? '')
            : '';
    if (!text) {
      continue;
    }
    return text.split(/(?<=[.!?])\s/)[0] ?? text;
  }
  return '';
}

export function loadDossier(): Dossier {
  const markdown = readFileSync(dossierPath(), 'utf8');
  const charter = parseBlocks(section(markdown, 'III'));
  const roadmap = parseBlocks(section(markdown, 'IV'));
  const faq = parseBlocks(section(markdown, 'V'));
  return {
    slogan: sloganOf(markdown),
    short: parseBlocks(section(markdown, 'II')),
    manifesto: parseBlocks(section(markdown, 'I')),
    charter,
    roadmap,
    faq,
    articles: articlesOf(charter),
    chantiers: chantiersOf(roadmap),
    themes: faqThemes(faq),
  };
}
