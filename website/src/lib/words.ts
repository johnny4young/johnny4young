/** A headline in three parts, the middle one carrying the highlight. */
export interface Headline {
  before: string;
  mark: string;
  after: string;
}

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

function escapeHtml(text: string): string {
  return text.replace(/[&<>"]/g, (char) => ESCAPES[char]);
}

/**
 * Wrap every word in a span with its index, so CSS can bring a headline in and
 * light it up word by word. The marked part gets `markClass` around its words.
 */
export function wordsHtml(headline: Headline, markClass: string): string {
  let index = 0;
  const wrap = (text: string) =>
    text
      .split(/(\s+)/)
      .map((part) => {
        if (!part) return '';
        if (/^\s+$/.test(part)) return ' ';
        return `<span class="wd" style="--i:${index++}">${escapeHtml(part)}</span>`;
      })
      .join('');
  return `${wrap(headline.before)}<span class="${markClass}">${wrap(headline.mark)}</span>${wrap(headline.after)}`;
}

export function plainHeadline(headline: Headline): string {
  return `${headline.before}${headline.mark}${headline.after}`;
}
