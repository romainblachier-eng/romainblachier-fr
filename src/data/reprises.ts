// Source unique de la page Reprises (FR, EN, ZH).
// Chaque entrée a été contrôlée sur le document d'origine : n'ajouter ici qu'un texte
// de tiers, accessible par une URL publique, qui renvoie explicitement à une publication.
// `fiche` désigne la fiche du site (media/slug), présente dans les trois langues.

type Trad = { fr: string; en: string; zh: string };

export type Section = 'universitaire' | 'institutionnel' | 'specialise' | 'presse';
export type Usage = 'bibliographie' | 'source' | 'extrait' | 'discussion' | 'compteRendu';
export type Attribution = 'nominative' | 'titre';

export type Langue = 'fr' | 'en' | 'zh-Hant';

export interface Reprise {
	section: Section;
	/** Référence normalisée : auteur, année, titre, support, date. Titre d'origine conservé. */
	auteur: string;
	annee: number;
	titre: string;
	langue: Langue;
	/** Traduction du titre, pour les titres chinois. */
	traduction?: { fr: string; en: string };
	support: Trad;
	url: string;
	/** Publications citées. */
	cite: { titre: string; langue: Langue; media: string; fiche: string }[];
	localisation: Trad;
	usage: Usage;
	precision: Trad;
	attribution: Attribution;
}

const GTI_PARADIPLOMATIE = {
	titre: "Taiwan's Paradiplomacy: Performing Sovereignty Denied in Official Channels",
	langue: 'en' as const,
	media: 'Global Taiwan Brief',
	fiche: 'global-taiwan-institute/gti-paradiplomatie-taiwan',
};

export const reprises: Reprise[] = [
	{
		section: 'universitaire',
		auteur: 'Mezic, N.',
		annee: 2026,
		titre: 'European Union-Taiwan Diplomacy under Non-Recognition: Between Normative Power & Strategic Constraint',
		langue: 'en',
		support: {
			fr: 'mémoire de master, International Master\'s Program in Asia-Pacific Studies, National Chengchi University, Taipei, 88 p.',
			en: 'master\'s thesis, International Master\'s Program in Asia-Pacific Studies, National Chengchi University, Taipei, 88 pp.',
			zh: '碩士論文，國立政治大學亞太研究英語碩士學位學程，臺北，88 頁',
		},
		url: 'https://thesis.lib.nccu.edu.tw/detail/af71d5b0c07c360045492bce1e409773/',
		cite: [
			GTI_PARADIPLOMATIE,
			{ titre: "Taiwan's diplomatic \'plan C\': cities", langue: 'en', media: 'Taipei Times', fiche: 'taipei-times/taipei-times-paradiplomatie-villes-taiwan' },
		],
		localisation: {
			fr: 'bibliographie, entrées Blachier 2026a et 2026b',
			en: 'bibliography, entries Blachier 2026a and 2026b',
			zh: '參考文獻，Blachier 2026a 與 2026b 兩筆',
		},
		usage: 'bibliographie',
		precision: {
			fr: 'Le mémoire étudie les relations entre l\'Union européenne et Taïwan à plusieurs niveaux de gouvernance, dont celui des villes et des régions.',
			en: 'The thesis examines relations between the European Union and Taiwan at several levels of governance, including cities and regions.',
			zh: '該論文從多層級治理的角度研究歐盟與台灣的關係，包括城市與地區層級。',
		},
		attribution: 'nominative',
	},
	{
		section: 'institutionnel',
		auteur: 'Lin, J.-R. (林均蓉)',
		annee: 2026,
		titre: '能源定價與台灣能源韌性：企業責任分擔的去風險化',
		langue: 'zh-Hant',
		traduction: {
			fr: 'Tarification de l\'énergie et résilience énergétique de Taïwan : réduire les risques par le partage des responsabilités avec les entreprises',
			en: 'Energy pricing and Taiwan\'s energy resilience: de-risking through shared corporate responsibility',
		},
		support: {
			fr: '國防安全雙週報 (bimensuel de l\'Institute for National Defense and Security Research, INDSR), Taipei, n° 120, 4 septembre 2026. En anglais',
			en: '國防安全雙週報 (biweekly of the Institute for National Defense and Security Research, INDSR), Taipei, no. 120, 4 September 2026. In English',
			zh: '《國防安全雙週報》，國防安全研究院（INDSR），臺北，第 120 期，2026 年 9 月 4 日。內文為英文',
		},
		url: 'https://indsr.org.tw/respublicationcon?uid=12&resid=3080&pid=6051',
		cite: [{ titre: 'Why Low Electricity Prices Might Harm Taiwan in the Long Term', langue: 'en', media: 'CommonWealth Magazine', fiche: 'commonwealth/commonwealth-prix-electricite-taiwan' }],
		localisation: { fr: 'note 8', en: 'note 8', zh: '註 8' },
		usage: 'source',
		precision: {
			fr: 'Appui du passage sur les contrats d\'achat d\'électricité, les contrats pour différence et l\'accès conditionnel au réseau comme moyens de partager le coût de l\'énergie entre l\'État et l\'industrie.',
			en: 'Supports the passage on power purchase agreements, contracts for difference and conditional grid access as ways of sharing energy costs between the state and industry.',
			zh: '用於支持有關購售電合約、差價合約與附條件併網的段落，作為國家與產業分擔能源成本的方式。',
		},
		attribution: 'nominative',
	},
	{
		section: 'institutionnel',
		auteur: 'Schneider, M. et al.',
		annee: 2026,
		titre: 'World Nuclear Industry Status Report 2026',
		langue: 'en',
		support: {
			fr: 'rapport annuel, Mycle Schneider Consulting, Paris, 29 septembre 2026, 596 p.',
			en: 'annual report, Mycle Schneider Consulting, Paris, 29 September 2026, 596 pp.',
			zh: '年度報告，Mycle Schneider Consulting，巴黎，2026 年 9 月 29 日，596 頁',
		},
		url: 'https://www.worldnuclearreport.org/World-Nuclear-Industry-Status-Report-2026-HTML-version#footnote-740',
		cite: [{ titre: "Taiwan's geothermal problem is above ground", langue: 'en', media: 'Taipei Times', fiche: 'taipei-times/taipei-times-geothermie-institutions-taiwan' }],
		localisation: {
			fr: 'chapitre « Taiwan Focus », notes 740 et 744',
			en: 'chapter “Taiwan Focus”, notes 740 and 744',
			zh: '「Taiwan Focus」一章，註 740 與註 744',
		},
		usage: 'source',
		precision: {
			fr: 'Source de deux passages : la demande d\'électricité que Taipower attend des semi-conducteurs et de l\'intelligence artificielle, plus de 5 GW d\'ici à 2030 (note 740), et le potentiel géothermique de l\'île, estimé à 40 GW, dont environ 10 GW jugés réellement exploitables (note 744).',
			en: 'Source for two passages: the electricity demand Taipower expects from semiconductors and artificial intelligence, more than 5 GW by 2030 (note 740), and the island\'s geothermal potential, estimated at 40 GW, of which about 10 GW is considered realistically developable (note 744).',
			zh: '兩處段落的資料來源：台電預期半導體與人工智慧產業的用電需求在 2030 年前將超過 5 GW（註 740）；台灣地熱潛能估計為 40 GW，其中約 10 GW 被認為實際可開發（註 744）。',
		},
		attribution: 'nominative',
	},
	{
		section: 'institutionnel',
		auteur: 'Blablová, V., Němečková, K., Kalivoda, A., Šimalčík, M.',
		annee: 2026,
		titre: 'How the EU cooperates its way into the global AI race: An overview of the EU\'s AI partnerships with 12 countries',
		langue: 'en',
		support: {
			fr: 'rapport, Central European Institute of Asian Studies (CEIAS), Bratislava, 18 novembre 2026, 143 p.',
			en: 'report, Central European Institute of Asian Studies (CEIAS), Bratislava, 18 November 2026, 143 pp.',
			zh: '研究報告，Central European Institute of Asian Studies（CEIAS），布拉提斯拉瓦，2026 年 11 月 18 日，143 頁',
		},
		url: 'https://ceias.eu/wp-content/uploads/2026/11/How-the-EU-cooperates-its-way-into-the-global-AI-race-An-overview-of-the-EUs-AI-partnerships-with-12-countries_final.pdf#page=68',
		cite: [{ titre: "Europe's chip de-risking has no energy chapter", langue: 'en', media: 'CEIAS Insights', fiche: 'ceias/ceias-europe-chip-de-risking-energie' }],
		localisation: {
			fr: 'p. 65, section sur Taïwan ; p. 126, note 750',
			en: 'p. 65, section on Taiwan; p. 126, note 750',
			zh: '第 65 頁台灣一節；第 126 頁註 750',
		},
		usage: 'source',
		precision: {
			fr: 'Appui d\'une recommandation : intégrer les marges de réserve, les stocks de gaz naturel liquéfié et les contraintes de raccordement de Taïwan au suivi européen des risques d\'approvisionnement en semi-conducteurs, et élargir la coopération entre l\'Union européenne et Taïwan sur la résilience énergétique.',
			en: 'Supports a recommendation: bring Taiwan\'s reserve margins, liquefied natural gas stocks and grid connection constraints into European monitoring of semiconductor supply risks, and widen cooperation between the European Union and Taiwan on energy resilience.',
			zh: '用於支持一項建議：將台灣的備用容量、液化天然氣存量與併網限制納入歐洲對半導體供應風險的監測，並擴大歐盟與台灣在能源韌性方面的合作。',
		},
		attribution: 'nominative',
	},
	{
		section: 'institutionnel',
		auteur: 'Fleener, C. L.',
		annee: 2026,
		titre: 'ADAK 2.0: Revitalizing America\'s Western Sentinel',
		langue: 'en',
		support: {
			fr: 'rapport, avec la contribution de R. Kee, Ted Stevens Center for Arctic Security Studies, États-Unis, 23 novembre 2026, 98 p.',
			en: 'report, with contributions from R. Kee, Ted Stevens Center for Arctic Security Studies, United States, 23 November 2026, 98 pp.',
			zh: '研究報告，R. Kee 參與撰寫，Ted Stevens Center for Arctic Security Studies，美國，2026 年 11 月 23 日，98 頁',
		},
		url: 'https://tedstevensarcticcenter.org/wp-content/uploads/2026/12/ADAK2.0_23Nov2026.pdf#page=59',
		cite: [{ titre: "Taiwan's Energy Challenges Amid Shifting Geopolitical Realities", langue: 'en', media: 'Taiwan Insight', fiche: 'taiwan-insight/taiwan-energy-challenges-nottingham' }],
		localisation: {
			fr: 'p. 59, note 15 ; p. 97, référence 31',
			en: 'p. 59, note 15; p. 97, reference 31',
			zh: '第 59 頁註 15；第 97 頁參考資料 31',
		},
		usage: 'source',
		precision: {
			fr: 'L\'une des trois sources de la note sur la dépendance énergétique de Taïwan et sa sortie du nucléaire.',
			en: 'One of three sources for the note on Taiwan\'s energy dependence and nuclear phase-out.',
			zh: '關於台灣能源依賴與非核化之註釋的三項資料來源之一。',
		},
		attribution: 'titre',
	},
	{
		section: 'institutionnel',
		auteur: 'Ng, J.',
		annee: 2026,
		titre: 'Powering the AI boom',
		langue: 'en',
		support: {
			fr: 'dans OCBC Global Economic Outlook 1H27, OCBC Group Research, Singapour, 16 novembre 2026',
			en: 'in OCBC Global Economic Outlook 1H27, OCBC Group Research, Singapore, 16 November 2026',
			zh: '收錄於 OCBC Global Economic Outlook 1H27，華僑銀行集團研究部（OCBC Group Research），新加坡，2026 年 11 月 16 日',
		},
		url: 'https://www.ocbc.com/iwov-resources/sg/ocbc/gbc/pdf/macro%20global%20outlook/ocbc%20global%20economic%20outlook%201h27.pdf#page=120',
		cite: [{ titre: "The energy beneath Taiwan's feet", langue: 'en', media: 'Taipei Times', fiche: 'taipei-times/taipei-times-geothermie-taiwan' }],
		localisation: { fr: 'p. 120, note 42', en: 'p. 120, note 42', zh: '第 120 頁註 42' },
		usage: 'source',
		precision: {
			fr: 'Source de la part des usines taïwanaises de TSMC dans la consommation d\'électricité de l\'île, environ 9 %.',
			en: 'Source for the share of TSMC\'s Taiwan fabs in the island\'s electricity consumption, about 9%.',
			zh: '台積電在台晶圓廠約占全島用電量 9% 此一數據的來源。',
		},
		attribution: 'titre',
	},
	{
		section: 'institutionnel',
		auteur: 'Kilinc, N. U.',
		annee: 2026,
		titre: 'Geopolitical Realignment After Taiwan: Energy, Industrial Chokepoints, Autonomous Warfare, and the Remaking of Global Alliances',
		langue: 'en',
		support: {
			fr: 'manuscrit déposé par l\'auteur sur ResearchGate, décembre 2026. DOI : 10.13140/RG.2.2.22638.65608',
			en: 'manuscript deposited by the author on ResearchGate, December 2026. DOI: 10.13140/RG.2.2.22638.65608',
			zh: '作者自行上傳至 ResearchGate 的文稿，2026 年 12 月。DOI：10.13140/RG.2.2.22638.65608',
		},
		url: 'https://www.academia.edu/182842086/Geopolitical_Realignment_After_Taiwan_Energy_Industrial_Chokepoints_Autonomous_Warfare_and_the_Remaking_of_Global_Alliances',
		cite: [{ titre: "Before the Blockade: Marine Insurance's Relevance to Taiwan's Energy Lifeline", langue: 'en', media: 'Global Taiwan Brief', fiche: 'global-taiwan-institute/gti-assurance-maritime-blocus-taiwan' }],
		localisation: { fr: 'bibliographie, référence 7', en: 'bibliography, reference 7', zh: '參考文獻第 7 筆' },
		usage: 'bibliographie',
		precision: {
			fr: 'L\'étude porte sur les effets qu\'aurait une invasion ou un blocus de Taïwan sur l\'énergie, les semi-conducteurs, la construction navale et les alliances.',
			en: 'The study examines what an invasion or blockade of Taiwan would mean for energy, semiconductors, shipbuilding and alliances.',
			zh: '該研究探討台灣遭入侵或封鎖時，對能源、半導體、造船業與盟邦關係的影響。',
		},
		attribution: 'nominative',
	},
	{
		section: 'specialise',
		auteur: 'Garner, D.',
		annee: 2026,
		titre: 'Weight Without a Seat',
		langue: 'en',
		support: {
			fr: 'CRUCIBEL Journal, États-Unis, 21 octobre 2026, version du 7 décembre 2026',
			en: 'CRUCIBEL Journal, United States, 21 October 2026, version of 7 December 2026',
			zh: 'CRUCIBEL Journal，美國，2026 年 10 月 21 日，2026 年 12 月 7 日版本',
		},
		url: 'https://crucibeljournal.com/weight-without-a-seat/',
		cite: [GTI_PARADIPLOMATIE],
		localisation: {
			fr: 'référence 6, notamment la section « Three tracks » et la conclusion',
			en: 'reference 6, notably the section “Three tracks” and the conclusion',
			zh: '參考資料 6，主要見「Three tracks」一節及結論',
		},
		usage: 'discussion',
		precision: {
			fr: 'Reprend la distinction entre trois canaux de la paradiplomatie taïwanaise (bureaux de représentation, organismes non gouvernementaux, coopération décentralisée) et l\'argument selon lequel la dispersion des liens locaux les rend difficiles à rompre.',
			en: 'Takes up the distinction between three channels of Taiwanese paradiplomacy (representative offices, non-governmental bodies, decentralised cooperation) and the argument that the dispersion of local ties makes them hard to sever.',
			zh: '採用台灣準外交三種管道的區分（代表處、非政府組織、分權合作），以及地方連結因分散而難以切斷的論點。',
		},
		attribution: 'nominative',
	},
	{
		section: 'specialise',
		auteur: 'Stegeman, T.',
		annee: 2026,
		titre: 'Newsletter #30 December 12-18',
		langue: 'en',
		support: {
			fr: 'The Taiwan Desk, lettre d\'information hebdomadaire sur Taïwan, 18 décembre 2026',
			en: 'The Taiwan Desk, weekly newsletter on Taiwan, 18 December 2026',
			zh: 'The Taiwan Desk，台灣主題每週電子報，2026 年 12 月 18 日',
		},
		url: 'https://thetaiwandesk.substack.com/p/newsletter-30-december-12-18',
		cite: [{ titre: "Beijing's 'Four Small Links' Has New Champion in Kinmen", langue: 'en', media: 'China Brief', fiche: 'jamestown-foundation/jamestown-kinmen-quatre-petites-liaisons' }],
		localisation: { fr: 'rubrique « Research Desk »', en: 'section “Research Desk”', zh: '「Research Desk」欄目' },
		usage: 'extrait',
		precision: {
			fr: 'Reproduit le passage qui présente les quatre liaisons voulues par Pékin entre le Fujian et les îles de Kinmen et Matsu, dont seule celle de l\'eau est en service.',
			en: 'Reproduces the passage presenting the four links Beijing wants between Fujian and the islands of Kinmen and Matsu, of which only the water link is operational.',
			zh: '轉載介紹北京推動福建與金門、馬祖之間四項連結的段落，其中僅通水已啟用。',
		},
		attribution: 'nominative',
	},
	{
		section: 'specialise',
		auteur: 'Blue Water Brief',
		annee: 2026,
		titre: 'Taiwan shipping and energy watch',
		langue: 'en',
		support: {
			fr: 'page de veille indépendante sur les routes maritimes et l\'énergie, en anglais, version du 25 décembre 2026',
			en: 'independent watch page on sea routes and energy, version of 25 December 2026',
			zh: '獨立海運航線與能源觀察網頁，英文，2026 年 12 月 25 日版本',
		},
		url: 'https://www.bluewaterbrief.com/#t=sit',
		cite: [{ titre: 'Beijing was watching diesel deal', langue: 'en', media: 'Taipei Times', fiche: 'taipei-times/taipei-times-diesel-russe-sanctions-reserves-gaz' }],
		localisation: {
			fr: 'onglet « Chokepoints », partie « Regional watches », note datée du 21 octobre 2026',
			en: 'tab “Chokepoints”, part “Regional watches”, note dated 21 October 2026',
			zh: '「Chokepoints」分頁「Regional watches」部分，2026 年 10 月 21 日條目',
		},
		usage: 'source',
		precision: {
			fr: 'Reprend les chiffres de la tribune sur les réserves de pétrole et de gaz de Taïwan, leurs minimums légaux et la part du Qatar dans ses achats de gaz. La note précise qu\'il s\'agit d\'un texte d\'opinion.',
			en: 'Uses the op-ed\'s figures on Taiwan\'s oil and gas stocks, their legal minimums and Qatar\'s share of its gas purchases. The note states that this is an opinion piece.',
			zh: '引用該評論有關台灣石油與天然氣存量、法定最低存量及卡達供氣占比的數據，並註明其為評論文章。',
		},
		attribution: 'nominative',
	},
	{
		section: 'presse',
		auteur: 'Avila, D.',
		annee: 2026,
		titre: 'Residents of Greater Libreville now draw power from Kinguélé Aval, a 35 MW hydropower plant on the Mbei River with a 47-meter dam that cost 118 billion CFA francs and is Gabon\'s first private-led power producer',
		langue: 'en',
		support: {
			fr: 'Click Petróleo e Gás, site d\'information sur l\'énergie, Brésil, édition en anglais, 25 décembre 2026',
			en: 'Click Petróleo e Gás, energy news site, Brazil, English edition, 25 December 2026',
			zh: 'Click Petróleo e Gás，巴西能源新聞網站，英文版，2026 年 12 月 25 日',
		},
		url: 'https://en.clickpetroleoegas.com.br/kinguele-aval-hydropower-plant-35-mw-libreville-davila',
		cite: [{ titre: 'Kinguélé Aval : à quelles conditions le premier barrage privé du Gabon fera école', langue: 'fr', media: 'Gabon Media Time', fiche: 'gabon-media-time/gabon-media-time-kinguele-aval-barrage-prive' }],
		localisation: {
			fr: 'partie « What one dam cannot fix alone »',
			en: 'section “What one dam cannot fix alone”',
			zh: '「What one dam cannot fix alone」一節',
		},
		usage: 'source',
		precision: {
			fr: 'S\'appuie sur la tribune pour expliquer que la production d\'une centrale au fil de l\'eau dépend des pluies, et rappelle avec elle la retenue de Tchimbélé, montrée basse en juin 2024.',
			en: 'Draws on the op-ed to explain that the output of a run-of-river plant depends on rainfall, and follows it in recalling the low Tchimbélé reservoir shown in June 2024.',
			zh: '引用該評論說明川流式水力電廠的發電量取決於降雨，並援引其中提及的 2024 年 6 月 Tchimbélé 水庫低水位情形。',
		},
		attribution: 'nominative',
	},
	{
		section: 'presse',
		auteur: 'Viane Eyang Obame, E.',
		annee: 2026,
		titre: 'Gabon : deux mesures pour limiter les délestages après la réforme de la SEEG',
		langue: 'fr',
		support: {
			fr: 'Économie Gabon Plus, Gabon, 7 décembre 2026',
			en: 'Économie Gabon Plus, Gabon, 7 December 2026. In French',
			zh: 'Économie Gabon Plus，加彭，2026 年 12 月 7 日。法文',
		},
		url: 'https://economiegabonplus.com/gabon-deux-mesures-pour-limiter-les-delestages-apres-la-reforme-de-la-seeg/',
		cite: [{ titre: 'Supprimer la SEEG ne suffira pas : deux mesures à prendre pour réduire les coupures', langue: 'fr', media: 'Gabonreview', fiche: 'gabonreview/gabonreview-seeg-coupures-electricite' }],
		localisation: { fr: 'ensemble de l\'article', en: 'entire article', zh: '全文' },
		usage: 'compteRendu',
		precision: {
			fr: 'Expose les deux mesures proposées : un plafond de durée pour les coupures et un pouvoir de sanction pour le régulateur.',
			en: 'Sets out the two proposed measures: a cap on the duration of outages and sanctioning powers for the regulator.',
			zh: '說明所提的兩項措施：設定停電時數上限，並賦予監管機關處罰權。',
		},
		attribution: 'nominative',
	},
	{
		section: 'presse',
		auteur: 'Mbuku, B.',
		annee: 2026,
		titre: 'SEEG : la réforme oublie-t-elle les coupures ?',
		langue: 'fr',
		support: {
			fr: 'Congo Durable, 7 décembre 2026',
			en: 'Congo Durable, 7 December 2026. In French',
			zh: 'Congo Durable，2026 年 12 月 7 日。法文',
		},
		url: 'https://www.congodurable.com/seeg-la-reforme-oublie-t-elle-les-coupures/',
		cite: [{ titre: 'Supprimer la SEEG ne suffira pas : deux mesures à prendre pour réduire les coupures', langue: 'fr', media: 'Gabonreview', fiche: 'gabonreview/gabonreview-seeg-coupures-electricite' }],
		localisation: { fr: 'ensemble de l\'article', en: 'entire article', zh: '全文' },
		usage: 'compteRendu',
		precision: {
			fr: 'Présente la tribune et replace ses propositions dans la réforme gabonaise de l\'eau et de l\'électricité.',
			en: 'Presents the op-ed and sets its proposals within Gabon\'s water and electricity reform.',
			zh: '介紹該評論，並將其建議置於加彭水電改革的脈絡中。',
		},
		attribution: 'nominative',
	},
	{
		section: 'presse',
		auteur: '陳威睿',
		annee: 2026,
		titre: '美智庫：保險撤保 恐比封鎖更早斷台能源',
		langue: 'zh-Hant',
		traduction: {
			fr: 'Think tank américain : le retrait des assureurs pourrait couper l\'énergie de Taïwan avant un blocus',
			en: 'US think tank: insurers\' withdrawal could cut off Taiwan\'s energy before a blockade',
		},
		support: {
			fr: 'Yahoo News Taiwan, 8 novembre 2026. En chinois',
			en: 'Yahoo News Taiwan, 8 November 2026. In Chinese',
			zh: 'Yahoo新聞，2026 年 11 月 8 日',
		},
		url: 'https://tw.news.yahoo.com/%E7%BE%8E%E6%99%BA%E5%BA%AB-%E4%BF%9D%E9%9A%AA%E6%92%A4%E4%BF%9D-%E6%81%90%E6%AF%94%E5%B0%81%E9%8E%96%E6%9B%B4%E6%97%A9%E6%96%B7%E5%8F%B0%E8%83%BD%E6%BA%90-163800410.html',
		cite: [{ titre: "Before the Blockade: Marine Insurance's Relevance to Taiwan's Energy Lifeline", langue: 'en', media: 'Global Taiwan Brief', fiche: 'global-taiwan-institute/gti-assurance-maritime-blocus-taiwan' }],
		localisation: { fr: 'ensemble de l\'article', en: 'entire article', zh: '全文' },
		usage: 'compteRendu',
		precision: {
			fr: 'Rend compte de l\'analyse selon laquelle le retrait des assureurs maritimes pourrait interrompre les livraisons de gaz naturel liquéfié avant tout blocus naval.',
			en: 'Reports the analysis that a withdrawal by marine insurers could interrupt liquefied natural gas deliveries before any naval blockade.',
			zh: '報導海上保險業者撤保可能早於海軍封鎖而中斷液化天然氣供應的分析。',
		},
		attribution: 'nominative',
	},
	{
		section: 'presse',
		auteur: 'Keita, F.',
		annee: 2026,
		titre: 'Cameroun : deux pistes contre 30 % de pertes',
		langue: 'fr',
		support: {
			fr: 'Demain Afrique, 31 août 2026',
			en: 'Demain Afrique, 31 August 2026. In French',
			zh: 'Demain Afrique，2026 年 8 月 31 日。法文',
		},
		url: 'https://demainafrique.com/cameroun-deux-pistes-contre-30-de-pertes',
		cite: [{ titre: 'Électricité au Cameroun : deux solutions concrètes pour améliorer le réseau et réduire les pertes', langue: 'fr', media: 'Journal du Cameroun', fiche: 'journal-du-cameroun/journal-du-cameroun-reseau-pertes-investissements' }],
		localisation: { fr: 'ensemble de l\'article', en: 'entire article', zh: '全文' },
		usage: 'compteRendu',
		precision: {
			fr: 'Détaille les deux méthodes proposées pour programmer les investissements du réseau camerounais et localiser ses pertes.',
			en: 'Details the two methods proposed for planning investment in Cameroon\'s grid and locating its losses.',
			zh: '詳述所提的兩種方法，用於規劃喀麥隆電網投資並找出損失所在。',
		},
		attribution: 'nominative',
	},
];
