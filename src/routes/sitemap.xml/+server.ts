import { SITE_URL } from '#lib/seo/site.ts';

export const prerender = true;

const PAGES = [
	{ path: '/', priority: '1.0' },
	{ path: '/mobile', priority: '0.8' },
	{ path: '/backend', priority: '0.8' }
];

export function GET() {
	const lastmod = new Date().toISOString().slice(0, 10);
	const urls = PAGES.map(
		(p) =>
			`\t<url>\n\t\t<loc>${SITE_URL}${p.path}</loc>\n\t\t<lastmod>${lastmod}</lastmod>\n\t\t<priority>${p.priority}</priority>\n\t</url>`
	).join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
