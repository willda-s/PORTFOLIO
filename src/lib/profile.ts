// Everything about me that the pages display. Same facts as the CV (FT_RESUME/cv/contenu.typ).
import type { Text } from './i18n.ts';

export const profile = {
	name: 'William Da Silva Guerreiro',
	job: {
		fr: 'Je développe des logiciels et des sites web, à 42 Lyon.',
		en: 'I build software and websites, at 42 Lyon.'
	},
	search: {
		fr: 'Disponible à partir de février 2027 pour un stage de six mois.',
		en: 'Available from February 2027 for a six-month internship.'
	},
	about: [
		{
			fr: 'Je suis entré à 42 Lyon en novembre 2024, après deux emplois dans la grande distribution. L’école fonctionne sans cours : on reçoit un sujet, on cherche, on construit, puis on défend son travail devant d’autres étudiants. J’y ai appris à lire une documentation, à demander de l’aide au bon moment et à expliquer mes choix.',
			en: 'I joined 42 Lyon in November 2024, after two jobs in retail. The school runs without classes: you receive an assignment, do the research, build it, then defend your work in front of other students. I learned to read documentation, to ask for help at the right time and to explain my choices.'
		},
		{
			fr: 'J’ai commencé par le C : la mémoire, les processus, les threads. J’ai continué avec le C++ et l’administration système, puis avec le web. Ce passage d’un domaine à l’autre me sert tous les jours : comprendre ce que fait la machine aide aussi à écrire une page rapide.',
			en: 'I started with C: memory, processes, threads. I went on with C++ and system administration, then with the web. Moving from one field to another helps me every day: understanding what the machine does also helps to write a fast page.'
		},
		{
			fr: 'Pour mon stage, je cherche une équipe où continuer à apprendre en participant à un vrai produit. Le développement logiciel m’intéresse au sens large, et un poste en C ou en C++ me conviendrait tout autant.',
			en: 'For my internship, I am looking for a team where I can keep learning while contributing to a real product. I am interested in software development in the broad sense, and a position in C or C++ would suit me just as well.'
		}
	],
	email: 'dsguerreiropro@gmail.com',
	linkedin: 'https://www.linkedin.com/in/willda-s/',
	github: 'https://github.com/willda-s',
	cv: '/cv-william-da-silva-guerreiro.pdf'
};

export const skills: { label: Text; items: Text[] }[] = [
	{ label: { fr: 'Langages', en: 'Languages' }, items: same('C', 'C++', 'TypeScript', 'Bash', 'HTML/CSS') },
	{ label: { fr: 'Web', en: 'Web' }, items: same('Svelte 5', 'SvelteKit', 'Node.js', 'WebSocket') },
	{ label: { fr: 'Outils', en: 'Tools' }, items: same('Git', 'GitHub', 'Docker', 'Linux / Unix') },
	{
		label: { fr: 'Pratiques', en: 'Practices' },
		items: [
			{ fr: 'Programmation système', en: 'Systems programming' },
			...same('Multithreading'),
			{ fr: 'Internationalisation (i18n)', en: 'Internationalisation (i18n)' },
			{ fr: 'Revue de code', en: 'Code review' }
		]
	}
];

/** Names that are the same in every language. */
function same(...names: string[]): Text[] {
	return names.map((name) => ({ fr: name, en: name }));
}

const education: Text = { fr: 'Formation', en: 'Education' };
const work: Text = { fr: 'Expérience', en: 'Work' };

/** The timeline of /parcours, most recent first. */
export const journey = [
	{
		kind: education,
		title: { fr: '42 Lyon', en: '42 Lyon' },
		place: { fr: 'École d’informatique', en: 'Computer science school' },
		date: { fr: 'Depuis nov. 2024', en: 'Since Nov. 2024' },
		detail: {
			fr: 'Une formation sans professeurs, où chaque projet est corrigé par d’autres étudiants. J’ai suivi le tronc commun, du C au C++, puis l’administration système et le web, jusqu’à un jeu en ligne réalisé à cinq.',
			en: 'A school without teachers, where every project is reviewed by other students. I followed the core curriculum, from C to C++, then system administration and the web, up to an online game built by a team of five.'
		}
	},
	{
		kind: work,
		title: { fr: 'Employé polyvalent', en: 'Store assistant' },
		place: { fr: 'Franprix', en: 'Franprix' },
		date: { fr: '2023 – 2024', en: '2023 – 2024' },
		detail: {
			fr: 'Un poste partagé entre la caisse, les rayons et le conseil aux clients. Quand le magasin se remplissait, il fallait passer d’une tâche à l’autre sans perdre en qualité d’accueil. J’en garde l’habitude de rester calme et organisé sous pression.',
			en: 'A job split between the till, the shelves and helping customers. When the shop filled up, I had to move from one task to another while staying welcoming. It taught me to stay calm and organised under pressure.'
		}
	},
	{
		kind: work,
		title: { fr: 'Préparateur de commandes', en: 'Order picker' },
		place: { fr: 'Intermarché', en: 'Intermarché' },
		date: { fr: '2021 – 2022', en: '2021 – 2022' },
		detail: {
			fr: 'Je rassemblais les articles des commandes dans un temps limité, et une erreur se retrouvait directement chez le client. Ce travail m’a appris à aller vite tout en vérifiant ce que je livre.',
			en: 'I gathered the items of each order within a limited time, and any mistake went straight to the customer. This job taught me to work fast while checking what I deliver.'
		}
	},
	{
		kind: education,
		title: {
			fr: 'Bac STI2D, spécialité SIN',
			en: 'STI2D baccalaureate, SIN major'
		},
		place: { fr: 'Lycée Vauvenargues, Aix-en-Provence', en: 'Lycée Vauvenargues, Aix-en-Provence' },
		date: { fr: '2021', en: '2021' },
		detail: {
			fr: 'Un bac technologique tourné vers l’industrie et le développement durable, avec une spécialité consacrée aux systèmes d’information et au numérique.',
			en: 'A French technology diploma focused on industry and sustainable development, with a major in information and digital systems.'
		}
	}
];

export const languages = [
	{ name: { fr: 'Français', en: 'French' }, level: { fr: 'Natif', en: 'Native' } },
	{ name: { fr: 'Portugais', en: 'Portuguese' }, level: { fr: 'C1', en: 'C1' } },
	{ name: { fr: 'Anglais', en: 'English' }, level: { fr: 'B2', en: 'B2' } },
	{ name: { fr: 'Espagnol', en: 'Spanish' }, level: { fr: 'B1', en: 'B1' } }
];

export const interests: Text = {
	fr: 'Je joue au basket, je passe du temps sur des jeux vidéo et je regarde des films. Je suis aussi avec curiosité les progrès de l’intelligence artificielle et de l’informatique quantique.',
	en: 'I play basketball, spend time on video games and watch films. I also follow the progress of artificial intelligence and quantum computing with curiosity.'
};
