import { getCollection, type CollectionEntry } from 'astro:content';
import { links } from './links';

/** The whitepapers listed at /whitepapers/, ported from the old augur.net (src/lib/whitepaper.ts at
 * ba18725; docs/reference/ported-content.md). Only Augur v2 has a web edition. */
export const augurV2 = {
  path: '/whitepapers/augur-v2/',
  title: 'Augur: a Decentralized Oracle and Prediction Market Platform (v2.0)',
  shortTitle: 'Augur v2 Whitepaper',
  description: 'The Augur v2 whitepaper: a decentralized oracle and prediction market platform.',
  release: 'v2.0.16',
  // Commit of AugurProject/whitepaper the web edition was converted from.
  sourceRevision: '69accf630d20af5aee5ff3d78fcf6560f069ccfd',
  pdf: links.whitepaperV2Pdf.url,
  source: links.whitepaperSource.url,
  // Reading order; `index` (the contents page) comes first and has no previous/next.
  sectionOrder: ['abstract-and-introduction', 'how-augur-works', 'incentives-and-security', 'potential-issues-and-risks', 'acknowledgments', 'references', 'appendix-a-finalization-time-and-redistribution', 'appendix-b-bond-size-adjustments'],
} as const;

export const lituusPaper = {
  shortTitle: 'Augur Lituus Whitepaper',
  title: 'A Bribery-Resistant Group-Strategyproof Oracle',
  pdf: links.whitepaper.url,
  source: links.lituusPaperSource.url,
} as const;

export type Section = CollectionEntry<'whitepaperV2'>;

/** Each web-edition page's browser title (60 characters at most, with "Augur") and meta description, written from the
 * section's own headings: the paper's capitals ("I. HOW AUGUR WORKS") read badly in search results, and one shared
 * description told readers nothing about the page. */
export const sectionMeta: Record<string, { title: string; description: string }> = {
  index: { title: 'Augur v2 Whitepaper | Augur', description: 'The Augur v2 whitepaper on the web: a decentralized oracle and prediction market platform, with every section, both appendices, the PDF and the source.' },
  'abstract-and-introduction': { title: 'Abstract and Introduction | Augur v2 Whitepaper', description: 'Augur v2 whitepaper, abstract and introduction: a trustless oracle where REP holders stake on what happened, and why markets should not need a trusted judge.' },
  'how-augur-works': { title: 'How Augur Works | Augur v2 Whitepaper', description: 'Augur v2 whitepaper, section I: how markets are created, traded and reported on, from dispute windows and designated reporting to dispute rounds and forks.' },
  'incentives-and-security': { title: 'Incentives and Security | Augur v2 Whitepaper', description: 'Augur v2 whitepaper, section II: why the forking protocol stays honest, the minimum cost of a successful attack, market cap nudges and the threat of a fork.' },
  'potential-issues-and-risks': { title: 'Potential Issues and Risks | Augur v2 Whitepaper', description: 'Augur v2 whitepaper, section III: parasitic markets, volatile open interest, bad resolution sources, uncertain fork participation and ambiguous markets.' },
  acknowledgments: { title: 'Acknowledgments | Augur v2 Whitepaper', description: 'Acknowledgments of the Augur v2 whitepaper: the people its authors thank for their helpful feedback and suggestions on the decentralized oracle.' },
  references: { title: 'References | Augur v2 Whitepaper', description: 'References of the Augur v2 whitepaper: the papers, books and projects it cites, from research on prediction markets to Bitcoin and Ethereum.' },
  'appendix-a-finalization-time-and-redistribution': { title: 'Appendix A: Finalization Time & Redistribution | Augur v2', description: 'Augur v2 whitepaper, appendix A: the definitions and proofs behind how long a disputed market takes to finalize and how staked REP is redistributed.' },
  'appendix-b-bond-size-adjustments': { title: 'Appendix B: Bond Size Adjustments | Augur v2 Whitepaper', description: 'Augur v2 whitepaper, appendix B: how the validity, no-show and designated reporter bonds adjust to what happened in the previous dispute window.' },
};

/** The contents page first, then the sections in reading order. */
export async function getSections(): Promise<Section[]> {
  const order: readonly string[] = ['index', ...augurV2.sectionOrder];
  const rank = (section: Section) => { const at = order.indexOf(section.id); return at < 0 ? order.length : at; };
  return (await getCollection('whitepaperV2')).sort((a, b) => rank(a) - rank(b));
}

/** A section's own `#` heading; the references file has none. */
export const sectionHeading = (section: Section) => section.body?.match(/^#\s+(.+)$/m)?.[1]?.trim();
export const sectionTitle = (section: Section) => sectionHeading(section) ?? 'References';
/** Shorter label for the breadcrumb and rail, as on the old site. */
export const sectionLabel = (section: Section) => section.id === 'abstract-and-introduction' ? 'Abstract' : sectionTitle(section);
export const sectionPath = (section: Section) => section.id === 'index' ? augurV2.path : `${augurV2.path}${section.id}/`;
/** The section's Markdown source, served at its old URL. */
export const sectionMarkdownPath = (section: Section) => `${augurV2.path}${section.id}.md`;
