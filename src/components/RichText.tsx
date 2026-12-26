import type { ReactNode } from 'react';

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g;

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    parts.push(text.slice(last, match.index));
    parts.push(
      match[1]
        ? <strong key={match.index}>{match[1]}</strong>
        : <a key={match.index} className="link" href={match[3]}>{match[2]}</a>,
    );
    last = match.index + match[0].length;
  }
  return [...parts, text.slice(last)];
}

/**
 * A small, safe part of Markdown: blank lines between paragraphs, "## " headings,
 * "- " lists, **bold**, [links](https://...) and ![photos](/uploads/...).
 */
export default function RichText({ text }: { text: string }) {
  return (
    <div className="space-y-5 leading-relaxed text-body">
      {text.replace(/\r/g, '').split(/\n\s*\n/).filter((b) => b.trim()).map((block, i) => {
        const value = block.trim();
        const photo = value.match(/^!\[([^\]]*)\]\((\/(?:uploads|images)\/[\w-]+\.webp)\)$/);
        if (photo) return <img key={i} src={photo[2]} alt={photo[1]} loading="lazy" className="w-full rounded-2xl" />;
        if (value.startsWith('## ')) return <h2 key={i} className="pt-3 font-serif text-2xl font-semibold text-charcoal">{inline(value.slice(3))}</h2>;
        const lines = value.split('\n');
        if (lines.every((line) => line.startsWith('- '))) {
          return <ul key={i} className="list-disc space-y-1.5 pl-6">{lines.map((line, j) => <li key={j}>{inline(line.slice(2))}</li>)}</ul>;
        }
        return <p key={i} className="whitespace-pre-line">{inline(value)}</p>;
      })}
    </div>
  );
}
