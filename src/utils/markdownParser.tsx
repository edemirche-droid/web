import React from 'react';
import {normalizeImageUrl} from '../services/sheetsService';

export type ParsedBlock =
  | {type: 'h2'; text: string}
  | {type: 'h3'; text: string}
  | {type: 'p'; text: string}
  | {type: 'quote'; text: string}
  | {type: 'hr'}
  | {type: 'formula'; text: string}
  | {type: 'image'; alt: string; url: string}
  | {type: 'ul'; items: string[]}
  | {type: 'ol'; items: string[]};

export function parseMarkdownBlocks(raw: string): ParsedBlock[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const blocks: ParsedBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
      blocks.push({type: 'hr'});
      i++;
      continue;
    }

    // Formül bloğu ($$ ... $$)
    if (line.startsWith('$$')) {
      if (line.endsWith('$$') && line.length > 4) {
        blocks.push({type: 'formula', text: line.slice(2, -2).trim()});
        i++;
        continue;
      }
      const formulaLines: string[] = [];
      const firstRest = line.slice(2).trim();
      if (firstRest) formulaLines.push(firstRest);
      i++;
      while (i < lines.length && !lines[i].trim().endsWith('$$')) {
        formulaLines.push(lines[i].trim());
        i++;
      }
      if (i < lines.length) {
        const closing = lines[i].trim().slice(0, -2).trim();
        if (closing) formulaLines.push(closing);
        i++;
      }
      blocks.push({type: 'formula', text: formulaLines.join(' ')});
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push({type: 'h3', text: line.slice(4).trim()});
      i++;
      continue;
    }

    if (line.startsWith('## ') || line.startsWith('# ')) {
      const prefixLen = line.startsWith('## ') ? 3 : 2;
      blocks.push({type: 'h2', text: line.slice(prefixLen).trim()});
      i++;
      continue;
    }

    // Google Docs'tan gelen tek satırlık kalın ara başlıkları (**Başlık**) h3 olarak ayrıştır
    const boldHeadingMatch = line.match(/^\*\*([^*]{3,120})\*\*$/);
    if (boldHeadingMatch) {
      blocks.push({type: 'h3', text: boldHeadingMatch[1].trim()});
      i++;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({type: 'quote', text: quoteLines.join(' ')});
      continue;
    }

    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const normalizedUrl = normalizeImageUrl(imgMatch[2]);
      if (normalizedUrl) {
        blocks.push({
          type: 'image',
          alt: imgMatch[1].trim(),
          url: normalizedUrl,
        });
      }
      i++;
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      const items: string[] = [];
      while (
        i < lines.length &&
        (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))
      ) {
        items.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({type: 'ul', items});
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({type: 'ol', items});
      continue;
    }

    // Paragraf biriktirme
    const paraLines: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('$$') &&
      !lines[i].trim().startsWith('> ') &&
      !lines[i].trim().startsWith('- ') &&
      !lines[i].trim().startsWith('* ') &&
      !/^\*\*[^*]{3,120}\*\*$/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim()) &&
      !/^!\[[^\]]*\]\([^)]+\)$/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({type: 'p', text: paraLines.join(' ')});
  }

  return blocks;
}

function isSafeLinkUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // geçersiz URL
  }
  return null;
}

export function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(
    /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)]+\))/g,
  );
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-[#061124] text-[#E0F2FE] border border-[#1E3A6D]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-[#BAE6FD]">
          {part.slice(1, -1)}
        </em>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const safeHref = isSafeLinkUrl(linkMatch[2]);
      if (safeHref) {
        return (
          <a
            key={idx}
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#38BDF8] underline underline-offset-4 hover:text-[#7DD3FC] transition-colors"
          >
            {linkMatch[1]}
          </a>
        );
      }
      return linkMatch[1];
    }
    return part;
  });
}
