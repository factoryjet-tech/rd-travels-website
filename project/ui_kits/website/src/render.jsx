import React from 'react';
import { renderToString } from 'react-dom/server';
import { App, META } from './App.jsx';
import business from './business.json';
import { fleet, cars } from './catalog.js';
import { TripPage, trips } from './TripPage.jsx';
import { HOME_FAQ_DATA } from './home-faq.js';
import { writeFileSync } from 'node:fs';

const faqSchema = rows => ({
  '@context':'https://schema.org', '@type':'FAQPage',
  mainEntity: rows.map(([name,text]) => ({
    '@type':'Question', name, acceptedAnswer:{'@type':'Answer', text}
  }))
});

const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

for (const [page, meta] of Object.entries({...META,...trips})) {
  const {canonical, title, desc} = meta;
  const schema = [business];
  const trip = trips[page];
  if (trip) {
    schema.push(
      {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
        {'@type':'ListItem',position:1,name:'RDB Travels',item:META.home.canonical},
        {'@type':'ListItem',position:2,name:trip.heading,item:canonical}
      ]},
      {'@context':'https://schema.org','@type':'Service',serviceType:trip.heading,description:desc,
        url:canonical,provider:{'@id':business['@id']}},
      faqSchema(trip.faq)
    );
  } else if (page === 'home') {
    schema.push({'@context':'https://schema.org','@graph':fleet.map(id => ({
      '@type':'Service', serviceType:cars[id][0]+' with driver', description:cars[id][3],
      provider:{'@id':business['@id']}
    }))}, faqSchema(Object.values(HOME_FAQ_DATA).flat().map(({q,a}) => [q,a])));
  } else {
    schema.push({
      '@context': 'https://schema.org', '@type': page === 'about' ? 'AboutPage' : 'ContactPage',
      name: title, url: canonical, about: {'@id':business['@id']}
    });
  }
  const file = page === 'home' ? 'index' : page;
  writeFileSync(file + '.html', `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <!-- Generated from src/render.jsx by npm run build. -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(desc)}">
  <link rel="canonical" href="${canonical}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <link rel="icon" href="/public/images/road.svg">
  <link rel="preload" as="font" href="/public/fonts/switzer.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css?v=5">
  <link rel="stylesheet" href="/journey.css?v=6">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_IN">
  <meta property="og:site_name" content="RDB Travels">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(desc)}">
  <meta property="og:image" content="https://www.rdbtravels.com/public/images/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(desc)}">
  <meta name="twitter:image" content="https://www.rdbtravels.com/public/images/og-image.jpg">
  ${schema.map(s => '<script type="application/ld+json">' + JSON.stringify(s).replaceAll('<', '\\u003c') + '</script>').join('\n  ')}
</head>
<body>
  <a class="skip-to-content" href="#${trip?"main":"main-content"}">Skip to main content</a>
  <div id="root" data-page="${page}">${renderToString(trip ? <TripPage trip={trip}/> : <App page={page} />)}</div>
  <script defer src="/motion.js?v=5"></script>
  <script defer src="/${trip?"navigation":"dist/bundle"}.js?v=6"></script>
</body>
</html>
`);
}
