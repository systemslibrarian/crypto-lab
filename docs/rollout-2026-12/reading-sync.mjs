// The end of every lab page: Further reading, then Related demos, then the lab's scripture footer (audits/_MASTER-TEMPLATE.md).
// The same file in every crypto-lab repository; never edit it in one lab.
// Data: src/reading.json (the papers and specifications, in reading order) and src/related.json (the related labs).
// Views: README.md and index.html, each between the BEGIN/END GENERATED FURTHER READING and BEGIN/END GENERATED RELATED
// DEMOS markers. `npm run reading:write` rewrites them; `npm run reading:check` fails when they differ from the data. A lab whose page or README is elsewhere names its files in package.json
// ("readingTargets": [{"file": "README.md", "format": "markdown"}, {"file": "index.html", "format": "html"}]),
// with paths relative to the folder that holds package.json.
import { URL } from 'node:url';
import process from 'node:process';
import console from 'node:console';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const records = JSON.parse(readFileSync(new URL('src/reading.json', root), 'utf8'));
const related = JSON.parse(readFileSync(new URL('src/related.json', root), 'utf8'));
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
const targets = pkg.readingTargets ?? [{ file: 'README.md', format: 'markdown' }, { file: 'index.html', format: 'html' }];

if (!Array.isArray(records) || records.length === 0) throw new Error('src/reading.json must be a non-empty array');
const escape = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const seen = new Set();
for (const r of records) {
  for (const field of ['label', 'citation', 'note']) if (!String(r[field] ?? '').trim()) throw new Error(`Missing ${field}: ${r.doi ?? r.label}`);
  if (/^\s*\./.test(r.citation)) throw new Error(`Missing author byline: ${r.doi ?? r.label}`);
  if (r.doi && !/^10\.\d{4,9}\/\S+$/.test(r.doi)) throw new Error(`Not a DOI: ${r.doi}`);
  const key = (r.doi ?? r.officialSource ?? '').toLowerCase();
  if (seen.has(key)) throw new Error(`Listed twice: ${key}`);
  seen.add(key);
}
if (!Array.isArray(related) || related.length < 2 || related.length > 6) throw new Error('src/related.json must list 2 to 6 related labs');
for (const d of related) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.id ?? '') || !String(d.title ?? '').trim()) throw new Error(`A related lab needs an id (as in crypto-lab-<id>) and a title: ${JSON.stringify(d)}`);
}
const reference = (r) => {
  if (r.doi) return { url: `https://doi.org/${r.doi}`, label: `doi:${r.doi}` };
  if (!r.officialSource?.startsWith('https://') || !r.noDoiReason || !r.linkLabel) throw new Error(`Missing official source metadata: ${r.label}`);
  return { url: r.officialSource, label: r.linkLabel };
};
const intro = 'The research papers and specifications behind this lab: where each construction comes from, the attacks and analyses that test it, and the standards it follows. Each note says what that source adds to this lab.';
const markdown = [intro, '', ...records.map((r) => {
  const link = reference(r);
  return `- **${r.label}.** ${r.citation} [${link.label}](${link.url}). ${r.note}`;
})].join('\n');
const items = records.map((r) => {
  const link = reference(r);
  return `      <li><strong>${escape(r.label)}.</strong> ${escape(r.citation)} <a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer">${escape(link.label)}</a>. ${escape(r.note)}</li>`;
}).join('\n');
const html = `<section id="further-reading" aria-labelledby="further-reading-title">
    <h2 id="further-reading-title">Further reading</h2>
    <p>${escape(intro)}</p>
    <ul role="list">
${items}
    </ul>
  </section>`;
const labUrl = (d) => `https://systemslibrarian.github.io/crypto-lab-${d.id}/`;
const relatedMarkdown = related.map((d) => `- [${d.title}](${labUrl(d)})`).join('\n');
const relatedHtml = `<nav class="related-demos" aria-labelledby="related-demos-title">
    <h2 id="related-demos-title">Related demos</h2>
    <ul role="list">
${related.map((d) => `      <li><a href="${escape(labUrl(d))}">${escape(d.title)}</a></li>`).join('\n')}
    </ul>
  </nav>`;
const blocks = [
  { name: 'FURTHER READING', markdown, html },
  { name: 'RELATED DEMOS', markdown: relatedMarkdown, html: relatedHtml },
];
for (const { file: name, format } of targets) {
  const file = new URL(name, root);
  const before = readFileSync(file, 'utf8');
  let after = before;
  let last = -1;
  for (const block of blocks) {
    const start = `<!-- BEGIN GENERATED ${block.name} -->`;
    const end = `<!-- END GENERATED ${block.name} -->`;
    if (after.split(start).length !== 2 || after.split(end).length !== 2 || after.indexOf(start) >= after.indexOf(end)) throw new Error(`Invalid ${block.name} markers in ${name}`);
    if (after.indexOf(start) < last) throw new Error(`${name}: Related demos must come after Further reading`);
    last = after.indexOf(start);
    const content = format === 'html' ? block.html : block.markdown;
    after = after.slice(0, after.indexOf(start)) + `${start}\n\n${content}\n\n${end}` + after.slice(after.indexOf(end) + end.length);
  }
  if (process.argv[2] === 'write') writeFileSync(file, after);
  else if (before !== after) throw new Error(`Further reading or Related demos is stale in ${name}; run npm run reading:write`);
}
console.log(`Further reading: ${records.length} entries; Related demos: ${related.length} labs; ${targets.map((t) => t.file).join(' and ')} match the data.`);
