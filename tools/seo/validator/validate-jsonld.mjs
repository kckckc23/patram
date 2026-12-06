/**
 * Runtime validation of generated JSON-LD in tool pages.
 * Checks:
 * - each tool page has FAQPage and SoftwareApplication JSON-LD blocks
 * - required fields exist and are non-empty
 * - FAQ answers are 2-3 sentences-ish (not empty, not huge) and questions end with '?'
 * - values match on-device/privacy claims (no upload/server-processing claims)
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..', '..', '..');
const files = readdirSync(ROOT).filter((f) => f.endsWith('.html'));

const toolPages = files.filter((f) => {
  if (['index.html', 'privacy.html', 'ilovepdf-alternative.html'].includes(f)) return false;
  return true;
});

let errors = [];
let okCount = 0;

function getJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    try {
      blocks.push(JSON.parse(m[1]));
    } catch (e) {
      blocks.push({ __parseError: String(e), raw: m[1].slice(0, 120) });
    }
  }
  return blocks;
}

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

for (const file of toolPages) {
  const html = readFileSync(join(ROOT, file), 'utf8');
  const blocks = getJsonLdBlocks(html);
  const types = blocks.map((b) => b['@type']);
  assert(types.includes('FAQPage'), `${file}: missing FAQPage JSON-LD`);
  assert(types.includes('SoftwareApplication'), `${file}: missing SoftwareApplication JSON-LD`);
  assert(types.includes('WebPage'), `${file}: missing WebPage JSON-LD`);

  const faq = blocks.find((b) => b['@type'] === 'FAQPage');
  if (faq) {
    assert(faq['@context'] === 'https://schema.org', `${file}: FAQPage @context wrong`);
    const count = faq.mainEntity?.length ?? 0;
    assert(Array.isArray(faq.mainEntity) && count >= 4 && count <= 6, `${file}: FAQPage must have 4-6 questions (${count})`);
    const seenQs = new Set();
    for (const q of (faq.mainEntity || [])) {
      assert(q['@type'] === 'Question', `${file}: FAQ entry not Question`);
      assert(typeof q.name === 'string' && q.name.endsWith('?'), `${file}: question not ending with '?': ${q.name}`);
      const normQ = q.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      assert(!seenQs.has(normQ), `${file}: duplicate question: ${q.name}`);
      seenQs.add(normQ);
      assert(q.acceptedAnswer?.['@type'] === 'Answer', `${file}: missing Answer for ${q.name}`);
      const ans = q.acceptedAnswer?.text || '';
      assert(typeof ans === 'string' && ans.length > 20, `${file}: answer too short for ${q.name}`);
      const sentences = ans.split(/(?<=[.!?])\s+/).filter(Boolean);
      assert(sentences.length >= 2 && sentences.length <= 3, `${file}: answer must be 2-3 sentences (got ${sentences.length}) for ${q.name} :: ${ans}`);
      // honesty/privacy checks
      const low = ans.toLowerCase();
      assert(!low.includes('upload your files to our server'), `${file}: answer claims upload: ${q.name}`);
      assert(!low.includes('we store your'), `${file}: answer claims storage: ${q.name}`);
    }
  }

  const app = blocks.find((b) => b['@type'] === 'SoftwareApplication');
  if (app) {
    assert(app['@context'] === 'https://schema.org', `${file}: SoftwareApplication @context wrong`);
    assert(app.name && String(app.name).includes('Patram PDF'), `${file}: SoftwareApplication name missing Patram PDF`);
    assert(app.applicationCategory === 'UtilitiesApplication', `${file}: bad applicationCategory`);
    assert(app.operatingSystem === 'Any (Web browser)', `${file}: bad operatingSystem`);
    assert(app.isAccessibleForFree === true, `${file}: isAccessibleForFree not true`);
    assert(app.offers?.['@type'] === 'Offer', `${file}: missing Offer`);
    assert(app.offers?.price === '0', `${file}: offer price not 0`);
    assert(app.offers?.priceCurrency === 'USD', `${file}: offer currency not USD`);
    assert(typeof app.url === 'string' && app.url.startsWith('https://patrampdf.karanchauhan.me/'), `${file}: bad url`);
    assert(typeof app.description === 'string' && app.description.toLowerCase().includes('never uploaded'), `${file}: description missing privacy claim`);
    assert(Array.isArray(app.featureList) && app.featureList.length >= 3, `${file}: featureList too small`);
    assert(app.publisher?.['@type'] === 'Organization', `${file}: missing publisher Organization`);
  }

  if (!errors.some((e) => e.startsWith(file + ':'))) okCount++;
}

console.log(`Validated ${toolPages.length} tool pages. OK: ${okCount}. Errors: ${errors.length}.`);
for (const e of errors) console.log('ERROR:', e);
if (errors.length) process.exit(1);
