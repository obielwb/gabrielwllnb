import { Newsletter } from '@/components/newsletter';
import { site } from '@/lib/site';

const person = { '@type': 'Person', '@id': `${site.url}/#person`, name: site.author, url: site.url, sameAs: site.sameAs };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, description: site.description, inLanguage: 'en', publisher: { '@id': person['@id'] } },
    {
      '@type': 'WebPage', '@id': `${site.url}/#webpage`, url: site.url, name: site.title, description: site.description, inLanguage: 'en',
      isPartOf: { '@id': `${site.url}/#website` }, author: { '@id': person['@id'] },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${site.url}/assets/share.jpg`, width: 1200, height: 630 },
      about: { '@type': 'CreativeWorkSeries', name: site.headline, description: site.short, author: { '@id': person['@id'] }, audience: { '@type': 'Audience', audienceType: 'Junior software developers' } },
    },
  ],
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <Newsletter />
  </>;
}
