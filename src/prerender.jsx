import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';
import { SITE, SUPPORTED_LANGUAGES } from './config/site';
import { SERVICES } from './data/services';
import { PROJECT_ITEMS } from './data/projects';
import { FABRICATION_GUIDES } from './data/guides';
import { CAMPAIGN_LANDINGS } from './data/campaigns';

export const base = SITE.url;
export const languages = SUPPORTED_LANGUAGES;
export const routes = [
  '',
  '/about',
  '/services',
  '/projects',
  '/residential-fabrication',
  '/commercial-industrial-fabrication',
  '/partnerships',
  '/contact',
  '/request-quote',
  '/guides',
  '/privacy-policy',
  ...SERVICES.map((s) => '/services/' + s.slug),
  ...PROJECT_ITEMS.map((p) => '/projects/' + p.slug),
  ...FABRICATION_GUIDES.map((g) => '/guides/' + g.slug),
  ...CAMPAIGN_LANDINGS.map((c) => '/nashik/' + c.slug),
];

// Render lazy routes to completion. React collects each page's metadata in <head>.
export async function render(pathname) {
  const errors = [];
  const { prelude } = await prerender(
    <html>
      <head />
      <body>
        <div id="root">
          <StaticRouter location={pathname}>
            <App />
          </StaticRouter>
        </div>
      </body>
    </html>,
    { onError: (error) => errors.push(error) }
  );
  const html = await new Response(prelude).text();
  if (errors.length) throw errors[0];
  return {
    head: html.match(/<head>([\s\S]*?)<\/head>/)[1],
    body: html.match(/<body>([\s\S]*?)<\/body>/)[1],
  };
}
