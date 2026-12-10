/* Cross-links between the reading companions.
 *
 * For a chapter in one book, the chapter in each OTHER book that covers the
 * same ground — judged by the labs the two chapters send a reader to, which is
 * the one thing every companion records the same way. A pair qualifies only
 * when it shares at least MIN_SHARED labs, so a single common lab (Hidden Bit
 * appears in many introductions) does not make two chapters "the same idea".
 * One link per other book at most: the best match, ties broken by chapter
 * order.
 *
 * Read by each learn/<book>/build.mjs. The historical 1996 companion is left
 * out in both directions, for the reason the catalog keeps it behind
 * "Historical reading": it is not a current recommendation.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {entries as understanding} from '../understanding-cryptography/chapters.mjs';
import {chapters as modern} from '../modern-cryptography/chapters.mjs';
import {chapters as bonehShoup} from '../boneh-shoup/chapters.mjs';
import {entries as bellareRogaway} from '../bellare-rogaway/chapters.mjs';
import {entries as joy} from '../joy-of-cryptography/chapters.mjs';

const MIN_SHARED = 2;
const dir = path.dirname(fileURLToPath(import.meta.url));
const catalog = JSON.parse(fs.readFileSync(path.join(dir, '../../knowledge-map/catalog.json'), 'utf8'));
const slugOfTitle = new Map(catalog.exhibits.map((e) => [e.title, (/github\.io\/([^/]+)\//.exec(e.href) || [])[1]]));

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const labSlugs = (labs) => new Set((labs || []).map((l) => l.slug || slugOfTitle.get(l.title)).filter(Boolean));
const entryLabel = (e) => (e.kind === 'focus' ? 'SHA-3 focus' : e.id && e.id.startsWith('appendix') ? 'appendix' : `ch. ${e.chapter}`);

const BOOKS = [
  {slug: 'understanding-cryptography', short: 'Understanding Cryptography', items: understanding.map((e) => ({id: e.id, label: entryLabel(e), title: e.bookTitle, labs: labSlugs(e.labs)}))},
  {slug: 'modern-cryptography', short: 'Katz & Lindell', items: modern.map((c) => ({id: `chapter-${c.chapter}`, label: `ch. ${c.chapter}`, title: c.bookTitle, labs: labSlugs(c.labs)}))},
  {slug: 'boneh-shoup', short: 'Boneh & Shoup', items: bonehShoup.map((c) => ({id: `chapter-${c.chapter}`, label: `ch. ${c.chapter}`, title: c.bookTitle, labs: labSlugs(c.labs)}))},
  {slug: 'bellare-rogaway', short: 'Bellare & Rogaway', items: bellareRogaway.map((e) => ({id: e.id, label: entryLabel(e), title: e.bookTitle, labs: labSlugs(e.labs)}))},
  {slug: 'joy-of-cryptography', short: 'The Joy of Cryptography', items: joy.map((e) => ({id: e.id, label: entryLabel(e), title: e.bookTitle, labs: labSlugs(e.labs)}))},
];

/** The related chapters in the other books, best first. */
export function relatedFor(bookSlug, id) {
  const book = BOOKS.find((b) => b.slug === bookSlug);
  const me = book && book.items.find((i) => i.id === id);
  if (!me) return [];
  const out = [];
  for (const other of BOOKS) {
    if (other === book) continue;
    let best = null;
    for (const item of other.items) {
      let shared = 0;
      for (const lab of item.labs) if (me.labs.has(lab)) shared += 1;
      if (shared >= MIN_SHARED && (!best || shared > best.shared)) best = {book: other, item, shared};
    }
    if (best) out.push(best);
  }
  return out.sort((a, b) => b.shared - a.shared);
}

/** The paragraph a chapter carries, or '' when no other book matches. */
export function crossLinkHtml(bookSlug, id) {
  const related = relatedFor(bookSlug, id);
  if (!related.length) return '';
  const links = related.map((r) => `<a href="../${r.book.slug}/#${esc(r.item.id)}">${esc(r.book.short)}, ${esc(r.item.label)}: ${esc(r.item.title)}</a>`).join(' · ');
  return `<p class="small chapter-cross"><strong>The same idea in other companions:</strong> ${links}</p>`;
}
