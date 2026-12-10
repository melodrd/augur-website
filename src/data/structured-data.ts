import { site } from './site';
import { links } from './links';

/** Schema.org JSON-LD for search engines, built only from facts the site already states: the name and profiles in
 * site.ts and links.ts, the logo in public/brand/kit, and each post's own frontmatter. PageLayout prints it. */
type Thing = Record<string, unknown>;

// The site's address, from astro.config.mjs (`site`), as the canonical and Open Graph URLs take it.
const origin = new URL(import.meta.env.SITE).origin;
const organizationId = `${origin}/#organization`;

export const organization: Thing = {
  '@type': 'Organization',
  '@id': organizationId,
  name: site.name,
  description: site.description,
  url: `${origin}/`,
  logo: `${origin}/brand/kit/glyph/augur-glyph-color.png`,
  // The footer of every page: "Augur's work is funded and coordinated by the Lituus Foundation".
  funder: { '@type': 'Organization', name: 'Lituus Foundation', url: links.foundation.url },
  sameAs: [links.x.url, links.github.url, links.discord.url, links.telegram.url],
};

/** The homepage: who publishes the site, and the site itself. */
export const homeGraph: Thing = {
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    { '@type': 'WebSite', '@id': `${origin}/#website`, name: site.name, url: `${origin}/`, publisher: { '@id': organizationId } },
  ],
};

/** The two bylines the posts use, each an organization: the Foundation, and the project's own X account. */
const authorOf = (byline: string): Thing => byline === 'Lituus Foundation'
  ? { '@type': 'Organization', name: 'Lituus Foundation', url: links.foundation.url }
  : { '@type': 'Organization', name: site.name, url: `${origin}/` };

export function blogPosting({ headline, description, url, image, published, modified, author }: { headline: string; description: string; url: string; image: string; published: Date; modified?: Date; author: string }): Thing {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    description,
    url,
    mainEntityOfPage: url,
    image,
    datePublished: published.toISOString(),
    dateModified: (modified ?? published).toISOString(),
    author: authorOf(author),
    publisher: { '@type': 'Organization', name: site.name, url: `${origin}/`, logo: organization.logo },
  };
}
