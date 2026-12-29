import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ---------------------------------------------------------------------------
// PUBLICATIONS: portfolio of op-eds published in other outlets.
// Detail pages are indexable and self-canonical; lienCanonique is only the
// outbound link to the publisher.
// ---------------------------------------------------------------------------
const publicationSchema = ({ image }: { image: Function }) =>
	z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: image().optional(),
		// Visuel de présentation, affiché sous la référence, hors du corps de la fiche.
		visuel: image().optional(),
		visuelAlt: z.string().optional(),
		media: z.string(),
		mediaSlug: z.string(),
		// Optional: some pieces run in print only and have no online source URL.
		lienCanonique: z.string().url().optional(),
		// Identifiant d'une vidéo YouTube, lue dans la fiche (heroImage sert alors de vignette).
		youtubeId: z.string().regex(/^[\w-]{11}$/).optional(),
		chapo: z.string().optional(),
		kind: z.enum(['tribune', 'citation', 'interview']).default('tribune'),
		// Rubrique de la page Publications (ordre et titres : PublicationsIndex.astro). Les
		// textes d'avant 2020 y passent dans les archives, quelle que soit leur nature.
		nature: z.enum(['revue', 'colloque', 'think-tank', 'presse', 'presse-specialisee', 'lyon-mag']).default('presse'),
	});

const publications = defineCollection({
	loader: glob({ base: './src/content/publications', pattern: '**/*.{md,mdx}' }),
	schema: publicationSchema,
});
const publications_en = defineCollection({
	loader: glob({ base: './src/content/publications_en', pattern: '**/*.{md,mdx}' }),
	schema: publicationSchema,
});
const publications_zh = defineCollection({
	loader: glob({ base: './src/content/publications_zh', pattern: '**/*.{md,mdx}' }),
	schema: publicationSchema,
});

export const collections = {
	publications, publications_en, publications_zh,
};
