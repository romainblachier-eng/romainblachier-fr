// -----------------------------------------------------------------------------
// SOURCE UNIQUE des faits de parcours affichés sur le site.
//
// Avant ce fichier, les listes d'établissements étaient recopiées à la main dans
// six pages (trois homes + trois « À propos ») et avaient divergé : Sciences Po
// Paris manquait sur les homes, EM Lyon et Centrale Lyon manquaient sur À propos,
// et NTU figurait sur les homes sans exister nulle part ailleurs. Toute page qui
// affiche ces faits lit désormais ce module : ne pas redéclarer une liste locale.
//
// Référence : CV expert (politiques énergétiques, gouvernance du secteur
// électrique et coopération internationale).
// -----------------------------------------------------------------------------

/** Profils d'auteur. HAL : pas encore d'IdHAL, donc une recherche sur le nom. */
export const halUrl = 'https://hal.science/search/index/?q=authFullName_s%3A%22Romain+Blachier%22';
export const cairnUrl = 'https://stm.cairn.info/publications-de-romain-blachier--905969?lang=fr';
/** Ajouter `&hl=fr` ou `&hl=en` pour la langue de l'interface. */
export const scholarUrl = 'https://scholar.google.com/citations?user=8qBdTTcAAAAJ';

export type Institution = {
	/** Libellé affiché en FR et EN. */
	name: string;
	/** Libellé affiché en ZH ; à défaut, `name` est réutilisé tel quel. */
	zh?: string;
};

/**
 * Liste canonique 2026-2027 (CV expert, août 2026) des établissements
 * d'enseignement. Un cours seulement programmé n'a rien à faire ici :
 * voir `upcomingInstitutions`. L'Universidad de Granada (cycle invité
 * annuel en espagnol) se mentionne à part, jamais dans cette liste.
 */
export const teachingInstitutions: Institution[] = [
	// Belles écoles en tête, à la demande de Romain (2026-08-04). Sciences Po
	// Paris et Sciences Po Lyon sont volontairement absents de la liste affichée.
	{ name: 'emlyon business school', zh: 'emlyon business school（里昂高等商學院）' },
	{ name: 'Grenoble École de Management', zh: 'Grenoble École de Management（格勒諾布爾管理學院）' },
	{ name: 'ENTPE', zh: 'ENTPE（國立公共工程學院）' },
	{ name: 'UCLy (Université catholique de Lyon)', zh: 'UCLy（里昂天主教大學）' },
	{ name: 'Université catholique de Lille', zh: 'Université catholique de Lille（里爾天主教大學）' },
	{ name: 'HEIP', zh: 'HEIP' },
	{ name: 'ILERI', zh: 'ILERI' },
	{ name: "IRIS Sup'", zh: "IRIS Sup'" },
];

/** Cours contractés pour l'année 2026-2027, pas encore dispensés. */
export const upcomingInstitutions: Institution[] = [
	{ name: 'École Centrale de Lyon', zh: 'École Centrale de Lyon（里昂中央理工學院）' },
	{ name: 'INSA Lyon', zh: 'INSA Lyon（里昂國立應用科學學院）' },
];

/** Libellé d'un établissement dans la langue courante. */
export const institutionLabel = (i: Institution, lang: string) =>
	lang === 'zh' && i.zh ? i.zh : i.name;
