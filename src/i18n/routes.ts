import type { ui } from './ui';

export type Lang = keyof typeof ui;

/**
 * Pages whose URL is NOT the same path across locales.
 *
 * BaseHead builds its hreflang alternates by stripping the locale prefix and
 * reusing the same path in every language. That works as long as a page lives at
 * the same slug everywhere (`/a-propos` ↔ `/en/a-propos`). It breaks in two ways
 * for the pages below:
 *
 *   - the English slug differs (`/conseil` ↔ `/en/consulting`), so the naive
 *     alternate would point at a 404;
 *   - there is no Chinese version, so advertising `/zh/…` would point at a 404
 *     too. A missing entry here means "no alternate in that language" — not
 *     "same path".
 *
 * BaseHead and the language switcher use this map to resolve actual counterparts.
 * Pages may also pass an explicit key to `<Page routeKey="…">`.
 */
export const localizedRoutes = {
	conseil: { fr: '/conseil', en: '/en/consulting' },
	formation: { fr: '/formation', en: '/en/training' },
	presse: { fr: '/presse', en: '/en/press' },
	recherche: { fr: '/recherche', en: '/en/research' },
	reprises: { fr: '/reprises', en: '/en/citations', zh: '/zh/citations' },
	// Error page: no counterpart to announce, so no hreflang, and the language
	// switcher leads to each language's home page.
	notFound: {},
	// Local preview: registering its language does not publish the page.
	demoHero: { fr: '/demo-hero/' },
} as const satisfies Record<string, Partial<Record<Lang, string>>>;

export type RouteKey = keyof typeof localizedRoutes;

/** URL of a localized page, or undefined when it does not exist in that language. */
export function routePath(key: RouteKey, lang: Lang): string | undefined {
	return (localizedRoutes[key] as Partial<Record<Lang, string>>)[lang];
}

/** Every language in which a page exists, for hreflang emission. */
export function routeAlternates(key: RouteKey): Partial<Record<Lang, string>> {
	return localizedRoutes[key];
}

/** Known counterparts for a path, or undefined for pages using a shared slug. */
export function routeAlternatesForPath(pathname: string): Partial<Record<Lang, string>> | undefined {
	const normalized = pathname.replace(/\/$/, '');
	return Object.values(localizedRoutes).find((routes) =>
		Object.values(routes).some((path) => path.replace(/\/$/, '') === normalized),
	);
}
