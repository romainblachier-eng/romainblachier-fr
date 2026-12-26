// -----------------------------------------------------------------------------
// Communications retenues par des colloques scientifiques : rubrique « Colloques et
// communications » de la page Publications (FR / EN / ZH). Titres, dates et résumés
// viennent de la page Recherche, qui garde la liste complète des conférences. Chaque
// entrée pointe vers le site du colloque (CLAUDE.md, règle n°1).
// De la plus récente à la plus ancienne.
// -----------------------------------------------------------------------------
import type { Lang } from '../i18n/routes';

type Text = {
	/** Colloque, organisateur et ville. */
	event: string;
	/** Dates du colloque, telles qu'affichées. */
	when: string;
	title: string;
	desc: string;
};

export type Communication = Record<Lang, Text> & {
	/** Sigle affiché à la place d'un logo. */
	acronym: string;
	url: string;
};

export const communications: Communication[] = [
	{
		acronym: 'CTHS',
		url: 'https://cths.fr/co/congres',
		fr: {
			event: '151e Congrès national des sociétés historiques et scientifiques, Lyon',
			when: '12-14 mai 2027',
			title: "« De la paix commerciale à la paix armée : le “bouclier de silicium” à l'épreuve de la vulnérabilité électrique taïwanaise, 2000-2026 »",
			desc: "Communication retenue par le comité scientifique. J'examine le récit du « bouclier de silicium » depuis sa condition matérielle : la sécurité électrique d'une île qui importe ses combustibles par la mer.",
		},
		en: {
			event: '151st National Congress of Historical and Scientific Societies, Lyon',
			when: '12–14 May 2027',
			title: "\"De la paix commerciale à la paix armée : le “bouclier de silicium” à l'épreuve de la vulnérabilité électrique taïwanaise, 2000-2026\"",
			desc: "Paper accepted by the scientific committee, in French. I examine the “silicon shield” narrative through its material condition: the electricity security of an island that imports its fuel by sea.",
		},
		zh: {
			event: '第 151 屆法國全國歷史與科學學會大會，里昂',
			when: '2027 年 5 月 12–14 日',
			title: "〈De la paix commerciale à la paix armée : le “bouclier de silicium” à l'épreuve de la vulnérabilité électrique taïwanaise, 2000-2026〉",
			desc: '論文獲學術委員會錄取，以法文發表，探討臺灣的「矽盾」及其電力脆弱性。',
		},
	},
	{
		acronym: 'WSED',
		url: 'https://www.wsed.at/',
		fr: {
			event: 'World Sustainable Energy Days (OÖ Energiesparverband), Wels, Autriche',
			when: '2-5 mars 2027',
			title: '« Who Gets the Megawatts? Governing New Electricity Demand in Constrained Grids: Lessons from France and Taiwan »',
			desc: "Poster retenu. Je compare la France et Taïwan face à l'afflux de nouvelles demandes de raccordement (centres de données, électrification industrielle, mobilité électrique) sur des réseaux électriques contraints.",
		},
		en: {
			event: 'World Sustainable Energy Days (OÖ Energiesparverband), Wels, Austria',
			when: '2–5 March 2027',
			title: '"Who Gets the Megawatts? Governing New Electricity Demand in Constrained Grids: Lessons from France and Taiwan"',
			desc: 'Poster accepted. I compare how France and Taiwan handle the surge of new grid connection requests (data centres, industrial electrification, electric mobility) on constrained power grids.',
		},
		zh: {
			event: '世界永續能源日（World Sustainable Energy Days），奧地利韋爾斯',
			when: '2027 年 3 月 2–5 日',
			title: '〈Who Gets the Megawatts? Governing New Electricity Demand in Constrained Grids: Lessons from France and Taiwan〉',
			desc: '海報論文獲接受，比較法國與臺灣如何因應飽和電網上的新增併網需求。',
		},
	},
	{
		acronym: 'AIEE',
		url: 'https://www.aieesymposium.eu/',
		fr: {
			event: "10e AIEE Energy Symposium (Association italienne des économistes de l'énergie, Université de Turin), Turin",
			when: '25-26 novembre 2026',
			title: '« Political Grammars of Energy Security: France, Taiwan and the United Arab Emirates »',
			desc: 'Communication retenue par le comité scientifique. Je compare la France, Taïwan et les Émirats arabes unis pour comprendre comment pouvoirs publics et opérateurs rendent un choix énergétique acceptable.',
		},
		en: {
			event: '10th AIEE Energy Symposium (Italian Association of Energy Economists, University of Turin), Turin',
			when: '25–26 November 2026',
			title: '"Political Grammars of Energy Security: France, Taiwan and the United Arab Emirates"',
			desc: 'Paper accepted by the scientific committee. I compare France, Taiwan and the United Arab Emirates to understand how governments and operators make an energy choice acceptable.',
		},
		zh: {
			event: '第 10 屆 AIEE 能源研討會（義大利能源經濟學會、杜林大學），杜林',
			when: '2026 年 11 月 25–26 日',
			title: '〈Political Grammars of Energy Security: France, Taiwan and the United Arab Emirates〉（能源安全的政治語法：法國、臺灣與阿拉伯聯合大公國）',
			desc: '論文獲學術委員會錄取。',
		},
	},
];
