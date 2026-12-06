import type { ReactNode } from 'react';
import type { Block, ListItem } from './dossier';
import { articleTitle } from './dossier';

function Inlines({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) {
      nodes.push(text.slice(last, index));
    }
    if (match[1]) {
      nodes.push(<strong key={`${index}-s`}>{match[1]}</strong>);
    } else if (match[2]) {
      nodes.push(<em key={`${index}-e`}>{match[2]}</em>);
    }
    last = index + match[0].length;
  }
  if (last < text.length) {
    nodes.push(text.slice(last));
  }
  return <>{nodes}</>;
}

function Items({
  items,
  ordered,
  className,
}: {
  items: ListItem[];
  ordered: boolean;
  className?: string;
}) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={className}>
      {items.map((item) => (
        <li key={item.text}>
          <Inlines text={item.text} />
          {item.children.length > 0 ? (
            <Items items={item.children} ordered={false} />
          ) : null}
        </li>
      ))}
    </Tag>
  );
}

export function Prose({ blocks }: { blocks: Block[] }) {
  let timeline = false;
  return (
    <div className="prose">
      {blocks.map((block, index) => {
        if (block.kind === 'h3') {
          timeline = block.text.includes('3 phases');
          const slug = block.text
            .normalize('NFD')
            .replace(/\p{M}/gu, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
          return (
            <h2 key={slug} id={slug}>
              {block.text}
            </h2>
          );
        }
        if (block.kind === 'p') {
          const article = articleTitle(block.text);
          if (article) {
            const number = article.id.replace('article-', '');
            return (
              <h3 key={article.id} id={article.id}>
                {`Article ${number} — ${article.title}`}
              </h3>
            );
          }
          return (
            <p key={`${index}-p`}>
              <Inlines text={block.text} />
            </p>
          );
        }
        if (block.kind === 'quote') {
          return (
            <blockquote key={`${index}-q`}>
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>
                  <Inlines text={paragraph} />
                </p>
              ))}
            </blockquote>
          );
        }
        if (block.kind === 'ul' || block.kind === 'ol') {
          return (
            <Items
              key={`${index}-l`}
              items={block.items}
              ordered={block.kind === 'ol' || timeline}
              className={timeline ? 'frise' : undefined}
            />
          );
        }
        return (
          <div key={`${index}-t`} className="table-wrap">
            <table>
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => {
                  const number = /^(\d+)\./.exec(row[0] ?? '')?.[1];
                  return (
                    <tr key={row[0]} id={number ? `chantier-${number}` : undefined}>
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`${row[0]}-${cellIndex}`}
                          data-label={block.headers[cellIndex] ?? ''}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
