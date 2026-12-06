/**
 * Compile-time check: the JSON-LD shapes we emit conform to schema-dts types.
 * This is not a runtime validator; it ensures our generator's JSON-LD structure
 * is type-compatible with Schema.org types from schema-dts.
 */
import type { FAQPage, Question, Answer, SoftwareApplication, WebPage, WebApplication, Offer, Organization, WithContext } from 'schema-dts';

type FaqEntry = { q: string; a: string };

export function makeFaqPage(faqs: FaqEntry[]): WithContext<FAQPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f): Question => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      } satisfies Answer,
    })),
  };
}

export function makeSoftwareApplication(opts: {
  name: string;
  url: string;
  description: string;
  featureList: string[];
}): WithContext<SoftwareApplication> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: opts.name,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (Web browser)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    } satisfies Offer,
    url: opts.url,
    description: opts.description,
    isAccessibleForFree: true,
    featureList: opts.featureList,
    publisher: {
      '@type': 'Organization',
      name: 'Patram PDF',
      url: 'https://patrampdf.karanchauhan.me/',
    } satisfies Organization,
  };
}

export function makeWebPage(opts: {
  name: string;
  description: string;
  url: string;
}): WithContext<WebPage> {
  const app: WebApplication = {
    '@type': 'WebApplication',
    name: 'Patram PDF',
    url: 'https://patrampdf.karanchauhan.me/',
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    isPartOf: app,
  };
}

// sample usage to make sure types are exercised
const sampleFaq = makeFaqPage([{ q: 'Is it free?', a: 'Yes.' }]);
const sampleApp = makeSoftwareApplication({
  name: 'Merge PDF - Patram PDF',
  url: 'https://patrampdf.karanchauhan.me/merge-pdf',
  description: 'Merge PDFs. Runs locally in your browser; files are never uploaded.',
  featureList: ['Merge PDFs', 'On-device processing', 'No account required', 'Free to use'],
});
const samplePage = makeWebPage({
  name: 'Merge PDF Online Free - No Upload | Patram PDF',
  description: 'Merge PDF files in your browser.',
  url: 'https://patrampdf.karanchauhan.me/merge-pdf',
});
void sampleFaq;
void sampleApp;
void samplePage;
