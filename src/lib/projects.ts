// The projects, in display order. To add one: append an entry here, the card and the pages follow.
import type { Component } from 'svelte';
import soLong from './assets/so-long.webp';
import sylve from './assets/sylve.webp';
import transcendenceEn from './assets/transcendence-en.webp';
import transcendence from './assets/transcendence.webp';
import Cpp from './covers/Cpp.svelte';
import Inception from './covers/Inception.svelte';
import Irc from './covers/Irc.svelte';
import Minishell from './covers/Minishell.svelte';
import Philosophers from './covers/Philosophers.svelte';
import type { Text } from './i18n.ts';

/** A project is illustrated by an image, or by an animated drawing (src/lib/covers). */
export type Cover = { alt: Text; caption: Text } & (
	| { kind: 'image'; src: Text; width: number; height: number }
	| { kind: 'drawing'; drawing: Component }
);

export interface Project {
	slug: string;
	name: Text;
	/** Shown in large, at the top of the list. */
	featured?: boolean;
	/** One line under the name. */
	tagline: Text;
	summary: Text;
	context: Text;
	role: Text;
	/** Paragraphs that present the project. */
	description: Text[];
	/** My work, then what is worth knowing about the project. */
	sections: { title: Text; items: { title: Text; text: Text }[] }[];
	stack: string[];
	cover: Cover;
	/** A text shown as in a terminal, on the page of the project. */
	extract?: { text: string; alt: Text; caption: Text };
	/** The project online. */
	site?: { href: string; label: Text };
	/** Public repository. Without it, the site says that the code is private. */
	repo?: string;
}

// Titles used by several projects.
const WORK: Text = { fr: 'Mon travail', en: 'My work' };
const BUILT: Text = { fr: 'Ce que j’ai construit', en: 'What I built' };
const TECH: Text = { fr: 'Côté technique', en: 'Under the hood' };

export const projects: Project[] = [
	{
		slug: 'ft-transcendence',
		name: { fr: 'ft_transcendence', en: 'ft_transcendence' },
		featured: true,
		tagline: { fr: 'Jeu multijoueur dans le navigateur', en: 'A multiplayer game in the browser' },
		summary: {
			fr: 'Un jeu de survie en ligne pour un à quatre joueurs, et toute la plateforme autour : comptes, amis, guide du jeu, classements. Je dirige le front-end.',
			en: 'An online survival game for one to four players, and the whole platform around it: accounts, friends, game guide, leaderboards. I lead the front end.'
		},
		context: {
			fr: 'Projet final du tronc commun de 42, mené à cinq. Le jeu est en ligne et reçoit encore des mises à jour.',
			en: 'Final project of the 42 core curriculum, built by five people. The game is online and still gets updates.'
		},
		role: {
			fr: 'Lead front-end : interface du site, traduction et compatibilité entre navigateurs.',
			en: 'Front-end lead: site interface, translation and browser compatibility.'
		},
		description: [
			{
				fr: 'ft_transcendence clôt le tronc commun de 42 : une équipe doit livrer une application web complète, utilisable par de vrais joueurs. Le nôtre s’inspire de Vampire Survivors. On choisit une classe, puis on résiste à des vagues d’ennemis, en solo, en coopération ou en équipes adverses.',
				en: 'ft_transcendence closes the 42 core curriculum: a team has to deliver a complete web application that real players can use. Ours is inspired by Vampire Survivors. You pick a class, then hold out against waves of enemies, alone, in co-op or against another team.'
			},
			{
				fr: 'Le jeu tourne sous Unity, directement dans la page. Autour de lui, le site gère l’inscription, les profils, les amis, la progression et les classements. L’équipe se partage cinq rôles : produit, technique, organisation, back-end et front-end.',
				en: 'The game runs on Unity, right inside the page. Around it, the site handles sign-up, profiles, friends, progression and leaderboards. The team shares five roles: product, technical lead, organisation, back end and front end.'
			}
		],
		sections: [
			{
				title: WORK,
				items: [
					{
						title: { fr: 'Les pages du site', en: 'The pages of the site' },
						text: {
							fr: 'Je suis responsable de ce que le joueur voit avant et après sa partie : l’accueil, le guide « Comment jouer », les notes de version, la présentation du projet. Je pars d’une maquette, puis je la traduis en pages SvelteKit qui s’adaptent à la taille de l’écran.',
							en: 'I am responsible for what players see before and after a game: the home page, the “How to play” guide, the patch notes, the project presentation. I start from a mock-up, then turn it into SvelteKit pages that adapt to the size of the screen.'
						}
					},
					{
						title: {
							fr: 'Une interface qui ressemble au jeu',
							en: 'An interface that looks like the game'
						},
						text: {
							fr: 'Le site reprend l’univers en pixel art du jeu : rubans, panneaux, titres en lettres gothiques. Boutons, cartes et étiquettes sont des composants partagés, ce qui garde le même style d’une page à l’autre.',
							en: 'The site borrows the pixel art world of the game: ribbons, panels, blackletter titles. Buttons, cards and tags are shared components, which keeps the same style from one page to the next.'
						}
					},
					{
						title: { fr: 'Trois langues', en: 'Three languages' },
						text: {
							fr: 'Le site existe en français, en anglais et en espagnol. J’ai mis en place cette traduction : chaque texte doit exister dans les trois versions, et la mise en page doit supporter des phrases plus ou moins longues.',
							en: 'The site exists in French, English and Spanish. I set up this translation: every text has to exist in all three versions, and the layout has to cope with longer or shorter sentences.'
						}
					},
					{
						title: { fr: 'Plusieurs navigateurs', en: 'Several browsers' },
						text: {
							fr: 'Chrome, Firefox et les autres n’affichent pas toujours une page de la même façon. J’ai contrôlé les pages dans plusieurs navigateurs et corrigé les écarts.',
							en: 'Chrome, Firefox and the others do not always display a page the same way. I went through the pages in several browsers and fixed the differences.'
						}
					}
				]
			},
			{
				title: TECH,
				items: [
					{
						title: {
							fr: 'Un seul framework pour le site',
							en: 'One framework for the site'
						},
						text: {
							fr: 'SvelteKit sert à la fois les pages, rendues côté serveur, et les routes de l’API. Les données sont dans PostgreSQL, derrière un proxy nginx en HTTPS.',
							en: 'SvelteKit serves both the pages, rendered on the server, and the API routes. The data lives in PostgreSQL, behind an nginx proxy over HTTPS.'
						}
					},
					{
						title: { fr: 'Le multijoueur', en: 'Multiplayer' },
						text: {
							fr: 'Jusqu’à quatre joueurs partagent une partie grâce à un code. Unity synchronise la partie entre eux, et un joueur déconnecté peut la rejoindre.',
							en: 'Up to four players share a game with a code. Unity keeps it in sync between them, and a player who loses the connection can come back.'
						}
					}
				]
			}
		],
		stack: ['SvelteKit', 'TypeScript', 'Unity'],
		site: {
			href: 'https://transcendence.blobfish.cloud',
			label: { fr: 'Jouer en ligne', en: 'Play online' }
		},
		cover: {
			kind: 'image',
			src: { fr: transcendence, en: transcendenceEn },
			width: 1200,
			height: 627,
			alt: {
				fr: 'Visuel du jeu : des personnages en pixel art autour d’un cercle de pierre, et le titre Transcendence.',
				en: 'Artwork of the game: pixel art characters around a stone circle, and the title Transcendence.'
			},
			caption: {
				fr: 'Visuel de présentation, dans le style du site.',
				en: 'Presentation artwork, in the style of the site.'
			}
		}
	},
	{
		slug: 'sylve',
		name: { fr: 'Sylve', en: 'Sylve' },
		featured: true,
		tagline: { fr: 'Une forêt 3D en caractères ASCII', en: 'A 3D forest made of ASCII characters' },
		summary: {
			fr: 'Une promenade de nuit en 3D, entièrement affichée avec des caractères colorés. On avance dans le noir, et c’est en chantant dans son micro que l’on éclaire le chemin.',
			en: 'A night walk in 3D, displayed entirely with coloured characters. You move through the dark, and you light the way by singing into your microphone.'
		},
		context: {
			fr: 'Projet personnel, hors du cursus de 42. Le développement continue.',
			en: 'Personal project, outside the 42 curriculum. Development continues.'
		},
		role: {
			fr: 'Seul sur le projet : idée, moteur de rendu, monde et sons.',
			en: 'Working alone: idea, rendering engine, world and sounds.'
		},
		description: [
			{
				fr: 'Sylve part d’une question simple : peut-on créer une ambiance avec du texte ? Le joueur suit un sentier de nuit et traverse une prairie, une sapinière, un lac, une grotte puis une montagne. En route, un cerf de lumière peut l’inviter à changer de chemin, vers des champs de tournesols ou vers un sommet enneigé.',
				en: 'Sylve starts from a simple question: can text create an atmosphere? The player follows a trail at night, through a meadow, a fir forest, past a lake, through a cave and up a mountain. On the way, a stag made of light may invite them to take another path, towards fields of sunflowers or a snowy summit.'
			},
			{
				fr: 'Chaque chemin dure environ quinze minutes et mène à sa propre fin : un lever de soleil vu d’une tour de guet, une vue du ciel où s’allument les endroits où l’on a chanté, ou la vie entière d’une galaxie en moins de deux minutes.',
				en: 'Each path takes about fifteen minutes and leads to its own ending: a sunrise seen from a watchtower, a view from the sky where every place you sang lights up, or the whole life of a galaxy in less than two minutes.'
			},
			{
				fr: 'J’ai choisi de ne pas utiliser de moteur de jeu. Tout est écrit en JavaScript, sans bibliothèque : le rendu, la génération du monde, le vent, les animaux, la musique et les sons. Cela représente aujourd’hui environ 15 000 lignes, réparties en une soixantaine de modules documentés.',
				en: 'I chose not to use a game engine. Everything is written in JavaScript, with no library: rendering, world generation, wind, animals, music and sounds. It now adds up to about 15,000 lines, split into some sixty documented modules.'
			}
		],
		sections: [
			{
				title: BUILT,
				items: [
					{
						title: { fr: 'Un moteur 3D fait de caractères', en: 'A 3D engine made of characters' },
						text: {
							fr: 'Les troncs, les feuilles, l’herbe et l’eau sont de vraies formes en 3D, dessinées par la carte graphique avec WebGPU. Leur surface est couverte de caractères, choisis selon la matière et la lumière, dont la taille s’adapte à la distance. Une brume lisse donne la profondeur.',
							en: 'Trunks, leaves, grass and water are real 3D shapes, drawn by the graphics card with WebGPU. Their surface is covered with characters, chosen according to the material and the light, whose size adapts to the distance. A smooth mist gives depth.'
						}
					},
					{
						title: { fr: 'Du lancer de rayons à la 3D', en: 'From ray casting to 3D' },
						text: {
							fr: 'Mon premier moteur lance un rayon par case de l’écran et affiche un caractère pour ce qu’il touche. Il fonctionne aussi sans WebGPU : plusieurs web workers se partagent alors l’image. Le moteur 3D, dont le développement s’achève, doit le remplacer.',
							en: 'My first engine casts one ray per cell of the screen and displays a character for what it hits. It also works without WebGPU: several web workers then share the image. The 3D engine, now close to completion, is meant to replace it.'
						}
					},
					{
						title: { fr: 'La voix comme lampe', en: 'The voice as a lamp' },
						text: {
							fr: 'Le jeu mesure le volume du micro au-dessus du bruit ambiant. Quand la voix porte, une vague de lumière part du joueur et se propage entre les arbres ; la hauteur du son change sa teinte. Une touche remplace le micro si besoin.',
							en: 'The game measures the microphone volume above the background noise. When the voice carries, a wave of light leaves the player and spreads between the trees; the pitch changes its hue. A key replaces the microphone if needed.'
						}
					},
					{
						title: { fr: 'Un ciel qui répond', en: 'A sky that responds' },
						text: {
							fr: 'Des milliers d’étoiles, la Voie lactée et une galaxie qui tourne lentement se dévoilent peu à peu quand on chante. Des comètes et des étoiles filantes passent, et le ciel se reflète dans les lacs.',
							en: 'Thousands of stars, the Milky Way and a slowly turning galaxy are gradually revealed as you sing. Comets and shooting stars go by, and the sky is reflected in the lakes.'
						}
					},
					{
						title: { fr: 'Un monde reproductible', en: 'A reproducible world' },
						text: {
							fr: 'Arbres, fleurs et rochers ne sont stockés nulle part : ils sont recalculés à partir d’une même graine. Chaque worker obtient donc exactement la même forêt, sans échanger de données.',
							en: 'Trees, flowers and rocks are not stored anywhere: they are recomputed from one seed. Each worker therefore gets exactly the same forest, without exchanging data.'
						}
					},
					{
						title: { fr: 'Une musique sans fichier audio', en: 'Music without audio files' },
						text: {
							fr: 'Le vent, les animaux et les six morceaux du jeu sont fabriqués par le code, avec Web Audio. Chaque morceau est lié à un moment du voyage.',
							en: 'The wind, the animals and the six pieces of music are produced by the code, with Web Audio. Each piece belongs to a moment of the journey.'
						}
					},
					{
						title: { fr: 'Une version de bureau', en: 'A desktop version' },
						text: {
							fr: 'Le même code est aussi emballé avec Electron, pour jouer hors ligne dans une vraie fenêtre d’application.',
							en: 'The same code is also packaged with Electron, to play offline in a real application window.'
						}
					}
				]
			}
		],
		stack: ['JavaScript', 'WebGPU', 'WGSL', 'Web Audio', 'Web Workers', 'Electron'],
		cover: {
			kind: 'image',
			src: { fr: sylve, en: sylve },
			width: 1600,
			height: 854,
			alt: {
				fr: 'Un champ de tournesols la nuit, dessiné en caractères, sous un ciel étoilé où brillent la Voie lactée et une galaxie spirale violette.',
				en: 'A field of sunflowers at night, drawn with characters, under a starry sky with the Milky Way and a purple spiral galaxy.'
			},
			caption: {
				fr: 'Capture du jeu, dans le champ de tournesols, éclairé par la voix.',
				en: 'Screenshot of the game, in the sunflower field, lit by the voice.'
			}
		}
	},
	{
		slug: 'minishell',
		name: { fr: 'minishell', en: 'minishell' },
		tagline: { fr: 'Un shell Unix en C', en: 'A Unix shell in C' },
		summary: {
			fr: 'Recréer un interpréteur de commandes en C, avec le comportement de bash comme modèle : lire une ligne, la comprendre, lancer les bons programmes et les relier entre eux.',
			en: 'Recreating a command interpreter in C, with the behaviour of bash as the model: read a line, understand it, start the right programs and connect them.'
		},
		context: {
			fr: 'Projet de 42 réalisé à trois, de mai à octobre 2025.',
			en: '42 project built by three people, from May to October 2025.'
		},
		role: {
			fr: 'Découpage de la ligne, exécution des commandes, redirections et codes de retour.',
			en: 'Splitting the line, running commands, redirections and exit codes.'
		},
		description: [
			{
				fr: 'Un shell paraît simple tant qu’on ne fait que l’utiliser. L’écrire oblige à traiter tout ce que bash gère en silence : des guillemets imbriqués, une variable vide, un fichier introuvable au milieu d’une suite de commandes, une interruption au clavier.',
				en: 'A shell looks simple as long as you only use it. Writing one means dealing with everything bash handles silently: nested quotes, an empty variable, a missing file in the middle of a chain of commands, a keyboard interruption.'
			},
			{
				fr: 'Nous avons travaillé sur des branches séparées, puis tout réuni pour l’exécution. Le programme prend en charge les pipes, les quatre redirections, dont le heredoc, les variables d’environnement et sept commandes intégrées.',
				en: 'We worked on separate branches, then brought everything together for execution. The program supports pipes, the four redirections, including heredoc, environment variables and seven built-in commands.'
			}
		],
		sections: [
			{
				title: WORK,
				items: [
					{
						title: { fr: 'Découper la ligne', en: 'Splitting the line' },
						text: {
							fr: 'J’ai écrit la fonction qui sépare les mots sans couper ce qui est entre guillemets, puis une bonne partie de l’analyse qui donne un sens à chaque morceau : commande, argument, pipe ou redirection.',
							en: 'I wrote the function that separates words without cutting what is inside quotes, then a good part of the analysis that gives each piece a meaning: command, argument, pipe or redirection.'
						}
					},
					{
						title: { fr: 'Préparer l’exécution', en: 'Preparing execution' },
						text: {
							fr: 'La ligne analysée devient une liste chaînée : un maillon par commande, avec ses arguments et ses fichiers. J’ai écrit l’essentiel de ces structures, ainsi que la copie de l’environnement.',
							en: 'The analysed line becomes a linked list: one link per command, with its arguments and files. I wrote most of these structures, as well as the copy of the environment.'
						}
					},
					{
						title: {
							fr: 'Lancer et relier les programmes',
							en: 'Starting and connecting programs'
						},
						text: {
							fr: 'J’ai développé avec un coéquipier la boucle d’exécution : créer un processus par commande, relier leurs entrées et sorties, ouvrir les fichiers de redirection et refermer chaque descripteur au bon moment.',
							en: 'With a teammate, I developed the execution loop: create one process per command, connect their inputs and outputs, open the redirection files and close every descriptor at the right time.'
						}
					},
					{
						title: { fr: 'Attendre et rendre compte', en: 'Waiting and reporting' },
						text: {
							fr: 'J’ai écrit l’attente des processus et le calcul du code de retour, y compris quand un programme est arrêté par un signal. J’ai aussi corrigé plusieurs commandes intégrées, comme export et unset, pendant la phase de tests.',
							en: 'I wrote the code that waits for the processes and works out the exit code, including when a signal stops a program. I also fixed several built-in commands, such as export and unset, during testing.'
						}
					},
					{
						title: { fr: 'Le travail de l’équipe', en: 'The work of the team' },
						text: {
							fr: 'Mes coéquipiers ont écrit la plus grande partie des commandes intégrées, de la vérification de syntaxe et de la gestion des signaux.',
							en: 'My teammates wrote most of the built-in commands, the syntax checks and the signal handling.'
						}
					}
				]
			}
		],
		stack: ['C', 'Unix', 'Makefile'],
		cover: {
			kind: 'drawing',
			drawing: Minishell,
			alt: {
				fr: 'Schéma animé : les données passent de cat à grep puis à wc, par deux pipes.',
				en: 'Animated diagram: data flows from cat to grep and then to wc, through two pipes.'
			},
			caption: {
				fr: 'Trois commandes reliées par des pipes. grep ne laisse passer qu’une partie des lignes.',
				en: 'Three commands linked by pipes. grep only lets some of the lines through.'
			}
		},
		extract: {
			text: `minishell/
|-- parsing/   check_input  token
|              expand  heredoc
|-- exec/      path  redirections
|-- builtins/  cd  echo  env  exit
|              export  pwd  unset
|-- env/
\`-- signals/`,
			alt: {
				fr: 'Arborescence du code de minishell : parsing, exec, builtins, env et signals.',
				en: 'Code tree of minishell: parsing, exec, builtins, env and signals.'
			},
			caption: { fr: 'Organisation du code dans le dépôt.', en: 'How the code is organised in the repository.' }
		},
		repo: 'https://github.com/willda-s/MINISHELL'
	},
	{
		slug: 'inception',
		name: { fr: 'Inception', en: 'Inception' },
		tagline: { fr: 'Une infrastructure Docker complète', en: 'A complete Docker infrastructure' },
		summary: {
			fr: 'Mettre en ligne un site WordPress en partant d’un système Debian nu : trois conteneurs isolés, configurés à la main, qui démarrent avec une seule commande.',
			en: 'Putting a WordPress site online from a bare Debian system: three isolated containers, configured by hand, that start with a single command.'
		},
		context: {
			fr: 'Projet d’administration système de 42, réalisé en septembre 2026.',
			en: '42 system administration project, completed in September 2026.'
		},
		role: {
			fr: 'Seul sur le projet : images, réseau, stockage et documentation.',
			en: 'Working alone: images, network, storage and documentation.'
		},
		description: [
			{
				fr: 'Installer WordPress avec des images toutes prêtes prend quelques minutes. Ici, le sujet l’interdit : seule l’image Debian de base est autorisée, et chaque service doit être installé puis configuré par ses propres soins.',
				en: 'Installing WordPress with ready-made images takes a few minutes. Here, the assignment forbids it: only the base Debian image is allowed, and each service has to be installed and configured by hand.'
			},
			{
				fr: 'Le résultat est une petite infrastructure complète. Un visiteur arrive en HTTPS sur NGINX, qui transmet la demande à WordPress, qui lit ses données dans MariaDB. Rien d’autre n’est accessible de l’extérieur.',
				en: 'The result is a small but complete infrastructure. A visitor reaches NGINX over HTTPS, which passes the request to WordPress, which reads its data from MariaDB. Nothing else can be reached from outside.'
			}
		],
		sections: [
			{
				title: BUILT,
				items: [
					{
						title: {
							fr: 'Trois images écrites à la main',
							en: 'Three hand-written images'
						},
						text: {
							fr: 'Chaque service a son Dockerfile, ses fichiers de configuration et son script de démarrage. Docker Compose les assemble, et un Makefile construit, lance ou nettoie l’ensemble.',
							en: 'Each service has its Dockerfile, its configuration files and its start-up script. Docker Compose puts them together, and a Makefile builds, starts or cleans everything.'
						}
					},
					{
						title: { fr: 'Un seul accès, chiffré', en: 'A single, encrypted entrance' },
						text: {
							fr: 'Seul le port 443 est ouvert, et NGINX n’accepte que TLS 1.2 et 1.3. WordPress et la base de données communiquent sur un réseau privé, où ils se retrouvent par leur nom.',
							en: 'Only port 443 is open, and NGINX only accepts TLS 1.2 and 1.3. WordPress and the database talk over a private network, where they find each other by name.'
						}
					},
					{
						title: {
							fr: 'Des conteneurs qui s’arrêtent proprement',
							en: 'Containers that stop cleanly'
						},
						text: {
							fr: 'À la fin de chaque script, le service remplace le shell et devient le processus principal. Il reçoit ainsi directement l’ordre d’arrêt, ce qui évite d’abîmer la base de données.',
							en: 'At the end of each script, the service replaces the shell and becomes the main process. It therefore receives the stop order directly, which avoids damaging the database.'
						}
					},
					{
						title: { fr: 'Des données qui restent', en: 'Data that stays' },
						text: {
							fr: 'Deux volumes gardent la base et les fichiers du site. Au démarrage, chaque script vérifie si l’installation existe déjà : on peut supprimer et recréer les conteneurs sans rien perdre.',
							en: 'Two volumes keep the database and the files of the site. On start-up, each script checks whether the installation already exists: the containers can be deleted and created again without losing anything.'
						}
					},
					{
						title: {
							fr: 'Des secrets hors du dépôt',
							en: 'Secrets kept out of the repository'
						},
						text: {
							fr: 'Les mots de passe sont fournis par les secrets de Docker, dans des fichiers que git ignore. Une documentation explique comment les préparer avant le premier lancement.',
							en: 'Passwords are provided through Docker secrets, in files that git ignores. Documentation explains how to prepare them before the first launch.'
						}
					}
				]
			}
		],
		stack: ['Docker Compose', 'NGINX', 'WordPress', 'MariaDB', 'Bash'],
		cover: {
			kind: 'drawing',
			drawing: Inception,
			alt: {
				fr: 'Trois conteneurs empilés : nginx sur le port 443, wordpress sur le port 9000 et mariadb sur le port 3306.',
				en: 'Three stacked containers: nginx on port 443, wordpress on port 9000 and mariadb on port 3306.'
			},
			caption: {
				fr: 'Les trois conteneurs et leurs ports. Une requête entre par nginx et descend jusqu’à la base.',
				en: 'The three containers and their ports. A request comes in through nginx and goes down to the database.'
			}
		},
		repo: 'https://github.com/willda-s/INCEPTION'
	},
	{
		slug: 'ft-irc',
		name: { fr: 'ft_irc', en: 'ft_irc' },
		tagline: { fr: 'Un serveur IRC en C++98', en: 'An IRC server in C++98' },
		summary: {
			fr: 'Écrire le serveur d’une messagerie instantanée en suivant le protocole IRC, pour qu’un logiciel existant puisse s’y connecter et discuter.',
			en: 'Writing the server of an instant messaging system that follows the IRC protocol, so that existing software can connect to it and chat.'
		},
		context: {
			fr: 'Projet réseau de 42, réalisé à trois.',
			en: '42 network project, built by three people.'
		},
		role: {
			fr: 'Responsable des canaux : les salons où les utilisateurs se retrouvent.',
			en: 'In charge of channels: the rooms where users meet.'
		},
		description: [
			{
				fr: 'IRC est l’un des plus anciens protocoles de discussion d’Internet, et il est toujours utilisé. Le sujet demande un serveur capable de suivre de nombreux clients à la fois sans jamais se bloquer sur l’un d’eux, dans un C++ de 1998, sans bibliothèque externe.',
				en: 'IRC is one of the oldest chat protocols on the Internet, and it is still in use. The assignment asks for a server that can follow many clients at once without ever getting stuck on one of them, in 1998-era C++, with no external library.'
			},
			{
				fr: 'Le travail était partagé à trois. Ma partie est celle que l’utilisateur remarque le plus : le salon, ses membres et leurs droits.',
				en: 'The work was shared between three people. My part is the one users notice most: the room, its members and their rights.'
			}
		],
		sections: [
			{
				title: WORK,
				items: [
					{
						title: {
							fr: 'Entrer dans un salon et y parler',
							en: 'Joining a room and talking in it'
						},
						text: {
							fr: 'Un utilisateur rejoint un canal avec JOIN. Dès lors, chaque message envoyé au canal doit parvenir à tous les autres membres, et à eux seuls.',
							en: 'A user joins a channel with JOIN. From then on, every message sent to the channel must reach all the other members, and only them.'
						}
					},
					{
						title: { fr: 'Donner des droits', en: 'Granting rights' },
						text: {
							fr: 'Un canal a des opérateurs, qui peuvent inviter quelqu’un avec INVITE, l’exclure avec KICK ou changer le sujet avec TOPIC. Avant chaque action, le serveur vérifie qui la demande.',
							en: 'A channel has operators, who can invite someone with INVITE, remove them with KICK or change the topic with TOPIC. Before each action, the server checks who is asking.'
						}
					},
					{
						title: {
							fr: 'Répondre selon le protocole',
							en: 'Answering by the protocol'
						},
						text: {
							fr: 'Un client IRC attend des réponses à un format précis, même en cas d’erreur. Un canal inconnu ou un droit manquant doit donc produire le bon message, et pas seulement un refus.',
							en: 'An IRC client expects answers in a precise format, even for errors. An unknown channel or a missing right must therefore produce the right message, not just a refusal.'
						}
					}
				]
			}
		],
		stack: ['C++98', 'Sockets', 'Makefile'],
		cover: {
			kind: 'drawing',
			drawing: Irc,
			alt: {
				fr: 'Schéma animé : un message envoyé dans le canal #42lyon arrive chez tous les autres clients.',
				en: 'Animated diagram: a message sent to the #42lyon channel reaches all the other clients.'
			},
			caption: {
				fr: 'Un client écrit dans le canal, le serveur transmet le message à tous les autres.',
				en: 'A client writes to the channel, the server passes the message on to all the others.'
			}
		},
		extract: {
			text: `JOIN #42lyon
TOPIC #42lyon :Bienvenue
INVITE alice #42lyon
PRIVMSG #42lyon :Salut !
KICK #42lyon bob`,
			alt: {
				fr: 'Exemples de commandes IRC : JOIN, TOPIC, INVITE, PRIVMSG et KICK.',
				en: 'Examples of IRC commands: JOIN, TOPIC, INVITE, PRIVMSG and KICK.'
			},
			caption: {
				fr: 'Exemples de commandes de canal du protocole IRC.',
				en: 'Examples of channel commands in the IRC protocol.'
			}
		}
	},
	{
		slug: 'philosophers',
		name: { fr: 'Philosophers', en: 'Philosophers' },
		tagline: { fr: 'Threads et mutex en C', en: 'Threads and mutexes in C' },
		summary: {
			fr: 'Un problème classique de programmation parallèle : des philosophes partagent des fourchettes, et le programme doit éviter qu’ils ne se bloquent ou ne meurent de faim.',
			en: 'A classic problem of parallel programming: philosophers share forks, and the program must keep them from blocking each other or starving.'
		},
		context: {
			fr: 'Projet de 42 sur les threads, réalisé à l’été 2025.',
			en: '42 project on threads, completed in summer 2025.'
		},
		role: { fr: 'Seul sur le projet.', en: 'Working alone.' },
		description: [
			{
				fr: 'Des philosophes sont assis autour d’une table, avec une seule fourchette entre deux voisins. Il en faut deux pour manger. Si chacun prend celle de gauche au même moment, plus personne ne peut avancer : c’est l’interblocage.',
				en: 'Philosophers sit around a table, with a single fork between two neighbours. It takes two to eat. If everyone picks up the left one at the same moment, nobody can move any more: that is a deadlock.'
			},
			{
				fr: 'Derrière cette histoire se cache une difficulté bien réelle des logiciels actuels, où plusieurs tâches se disputent les mêmes ressources. Le programme reçoit les durées en arguments et affiche chaque changement d’état à la milliseconde.',
				en: 'Behind this story lies a very real difficulty of today’s software, where several tasks compete for the same resources. The program takes the durations as arguments and prints every change of state to the millisecond.'
			}
		],
		sections: [
			{
				title: BUILT,
				items: [
					{
						title: { fr: 'Un thread par philosophe', en: 'One thread per philosopher' },
						text: {
							fr: 'Chacun mange, dort et réfléchit de façon indépendante. Tous attendent le même signal de départ, pour que la simulation commence au même instant pour tout le monde.',
							en: 'Each one eats, sleeps and thinks independently. They all wait for the same starting signal, so that the simulation begins at the same instant for everyone.'
						}
					},
					{
						title: { fr: 'Éviter l’interblocage', en: 'Avoiding deadlock' },
						text: {
							fr: 'Un philosophe sur deux commence par la fourchette de gauche, les autres par celle de droite. Une moitié de la table attend aussi avant son premier repas, ce qui installe une alternance.',
							en: 'Every other philosopher starts with the left fork, the rest with the right one. Half of the table also waits before the first meal, which sets up a rotation.'
						}
					},
					{
						title: {
							fr: 'Surveiller sans perturber',
							en: 'Watching without disturbing'
						},
						text: {
							fr: 'Un thread supplémentaire contrôle en continu l’heure du dernier repas de chacun. Les pauses sont découpées en très courtes attentes, pour qu’un décès soit annoncé en quelques millisecondes.',
							en: 'An extra thread constantly checks the time of each last meal. Pauses are cut into very short waits, so that a death is announced within a few milliseconds.'
						}
					},
					{
						title: {
							fr: 'Protéger les données partagées',
							en: 'Protecting shared data'
						},
						text: {
							fr: 'Chaque fourchette a son verrou. D’autres protègent l’heure des repas, la fin de la simulation et l’affichage, afin que deux messages ne se mélangent jamais.',
							en: 'Each fork has its own lock. Others protect the meal times, the end of the simulation and the display, so that two messages never get mixed up.'
						}
					}
				]
			}
		],
		stack: ['C', 'pthreads', 'Mutex'],
		cover: {
			kind: 'drawing',
			drawing: Philosophers,
			alt: {
				fr: 'Schéma animé : cinq philosophes autour d’une table. Deux mangent à la fois, avec les fourchettes de leurs voisins.',
				en: 'Animated diagram: five philosophers around a table. Two eat at a time, with the forks they share with their neighbours.'
			},
			caption: {
				fr: 'Cinq fourchettes pour cinq philosophes : deux au plus peuvent manger en même temps.',
				en: 'Five forks for five philosophers: at most two can eat at the same time.'
			}
		},
		extract: {
			text: `$ ./philo 4 310 200 100
[...]
400 4 is sleeping
400 1 is eating
400 2 is sleeping
400 3 is eating
500 4 is thinking
500 2 is thinking
511 1 died`,
			alt: {
				fr: 'Fin d’une exécution de philo : les philosophes mangent, dorment et pensent, puis le premier meurt à 511 ms.',
				en: 'End of a run of philo: the philosophers eat, sleep and think, then the first one dies at 511 ms.'
			},
			caption: { fr: 'Fin d’une exécution réelle du programme.', en: 'End of a real run of the program.' }
		},
		repo: 'https://github.com/willda-s/PHILOSOPHERS'
	},
	{
		slug: 'so-long',
		name: { fr: 'so_long', en: 'so_long' },
		tagline: { fr: 'Un jeu 2D en C', en: 'A 2D game in C' },
		summary: {
			fr: 'Un petit jeu écrit en C : un magicien traverse un labyrinthe, ramasse toutes les pièces, puis s’échappe par la porte.',
			en: 'A small game written in C: a wizard crosses a maze, picks up every coin, then escapes through the door.'
		},
		context: {
			fr: 'Projet graphique de 42, réalisé au printemps 2025 avec la MiniLibX, la bibliothèque de l’école.',
			en: '42 graphics project, completed in spring 2025 with the MiniLibX, the library of the school.'
		},
		role: { fr: 'Seul sur le projet.', en: 'Working alone.' },
		description: [
			{
				fr: 'so_long est la première rencontre avec une fenêtre, des images et un clavier, après des programmes limités au terminal. La bibliothèque fournie ne fait que le strict minimum : ouvrir une fenêtre, y poser une image, signaler une touche.',
				en: 'so_long is a first encounter with a window, images and a keyboard, after programs limited to the terminal. The library only does the bare minimum: open a window, put an image in it, report a key.'
			},
			{
				fr: 'Les niveaux sont de simples fichiers texte, où chaque caractère représente un mur, une pièce, le joueur ou la sortie. N’importe qui peut en écrire un, et le programme doit donc se méfier de tout ce qu’il reçoit.',
				en: 'Levels are plain text files, where each character stands for a wall, a coin, the player or the exit. Anyone can write one, so the program must be wary of everything it receives.'
			}
		],
		sections: [
			{
				title: BUILT,
				items: [
					{
						title: { fr: 'La vérification des cartes', en: 'Map checking' },
						text: {
							fr: 'Avant d’ouvrir la fenêtre, le programme contrôle le format du fichier, la forme de la carte, les murs qui la ferment et le nombre d’éléments. En cas de problème, il s’arrête avec un message d’erreur.',
							en: 'Before opening the window, the program checks the file format, the shape of the map, the walls that close it and the number of elements. If something is wrong, it stops with an error message.'
						}
					},
					{
						title: {
							fr: 'S’assurer que l’on peut gagner',
							en: 'Making sure the level can be won'
						},
						text: {
							fr: 'Une carte bien écrite peut rester impossible à finir. Un parcours automatique, le flood fill, part du joueur, se répand sur une copie de la carte et confirme que chaque pièce et la sortie sont accessibles.',
							en: 'A well-written map can still be impossible to finish. An automatic walk, the flood fill, starts from the player, spreads over a copy of the map and confirms that every coin and the exit can be reached.'
						}
					},
					{
						title: { fr: 'L’affichage et les règles', en: 'Display and rules' },
						text: {
							fr: 'Chaque case est dessinée avec une image de 64 pixels. Le joueur se déplace avec les flèches ou WASD, ses pas sont comptés, et la porte ne s’ouvre qu’une fois la dernière pièce ramassée.',
							en: 'Each tile is drawn with a 64-pixel image. The player moves with the arrow keys or WASD, steps are counted, and the door only opens once the last coin has been picked up.'
						}
					},
					{
						title: { fr: 'Des cartes de test', en: 'Test maps' },
						text: {
							fr: 'Le dépôt contient une série de cartes volontairement fausses : mauvaise extension, deux sorties, mur manquant, sortie inaccessible. Elles servent à vérifier que chaque erreur est bien détectée.',
							en: 'The repository holds a series of deliberately wrong maps: bad extension, two exits, missing wall, unreachable exit. They are used to check that every error is caught.'
						}
					}
				]
			}
		],
		stack: ['C', 'MiniLibX', 'Makefile'],
		cover: {
			kind: 'image',
			src: { fr: soLong, en: soLong },
			width: 1280,
			height: 684,
			alt: {
				fr: 'Le jeu vu de dessus : un magicien entre des murs de pierre, et des tas de pièces à ramasser.',
				en: 'The game seen from above: a wizard between stone walls, and piles of coins to pick up.'
			},
			caption: {
				fr: 'Une partie de la carte ok1.ber, recomposée avec les sprites du jeu. L’éclairage est ajouté.',
				en: 'Part of the ok1.ber map, rebuilt with the sprites of the game. The lighting is added.'
			}
		},
		repo: 'https://github.com/willda-s/SO_LONG'
	},
	{
		slug: 'cpp',
		name: { fr: 'Modules C++', en: 'C++ modules' },
		tagline: { fr: 'Dix modules, des classes à la STL', en: 'Ten modules, from classes to the STL' },
		summary: {
			fr: 'Une progression en dix étapes pour passer du C au C++ : trente-six petits programmes, de la première classe jusqu’à un algorithme de tri peu courant.',
			en: 'A ten-step path from C to C++: thirty-six small programs, from the first class to an uncommon sorting algorithm.'
		},
		context: {
			fr: 'Série de modules du tronc commun de 42, réunis dans un même dépôt avec leur historique.',
			en: 'Series of modules from the 42 core curriculum, gathered in one repository with their history.'
		},
		role: {
			fr: 'Seul sur l’ensemble des modules.',
			en: 'Working alone on all the modules.'
		},
		description: [
			{
				fr: 'Chaque module isole une idée du langage et la met en pratique dans deux à sept exercices. Le code suit la norme de 1998, sans les facilités apparues ensuite : il faut gérer soi-même la mémoire et écrire la copie de chaque objet.',
				en: 'Each module isolates one idea of the language and puts it into practice in two to seven exercises. The code follows the 1998 standard, without the conveniences that came later: you manage memory yourself and write how each object is copied.'
			},
			{
				fr: 'Cette contrainte a un intérêt : elle montre ce que les versions récentes du langage font à notre place, et pourquoi.',
				en: 'This constraint has a benefit: it shows what recent versions of the language do for us, and why.'
			}
		],
		sections: [
			{
				title: BUILT,
				items: [
					{
						title: { fr: 'Les bases de l’objet', en: 'Object basics' },
						text: {
							fr: 'Un répertoire téléphonique, un outil qui remplace du texte dans un fichier, puis une classe de nombres à virgule fixe avec ses propres opérateurs de calcul et de comparaison.',
							en: 'A phone book, a tool that replaces text in a file, then a class of fixed-point numbers with its own arithmetic and comparison operators.'
						}
					},
					{
						title: { fr: 'Hériter et généraliser', en: 'Inheriting and generalising' },
						text: {
							fr: 'Des familles de robots et d’animaux pour l’héritage, jusqu’au cas délicat d’une classe qui a deux parents issus du même ancêtre. Viennent ensuite les classes abstraites et les interfaces.',
							en: 'Families of robots and animals for inheritance, up to the tricky case of a class whose two parents share the same ancestor. Abstract classes and interfaces come next.'
						}
					},
					{
						title: {
							fr: 'Gérer les erreurs et les types',
							en: 'Handling errors and types'
						},
						text: {
							fr: 'Une administration imaginaire, où un employé trop peu gradé ne peut pas signer un formulaire, sert à pratiquer les exceptions. Les modules suivants portent sur les conversions et les templates.',
							en: 'An imaginary administration, where an employee of too low a grade cannot sign a form, is used to practise exceptions. The following modules cover casts and templates.'
						}
					},
					{
						title: {
							fr: 'Choisir le bon conteneur',
							en: 'Choosing the right container'
						},
						text: {
							fr: 'Le dernier module exploite la bibliothèque standard : un convertisseur de cours du bitcoin, une calculatrice en notation polonaise inverse et le tri de Ford-Johnson. Ce tri est écrit pour deux conteneurs, vector et deque, afin de comparer leur vitesse.',
							en: 'The last module uses the standard library: a bitcoin price converter, a reverse Polish notation calculator and the Ford-Johnson sort. This sort is written for two containers, vector and deque, to compare their speed.'
						}
					}
				]
			}
		],
		stack: ['C++98', 'STL', 'Makefile'],
		cover: {
			kind: 'drawing',
			drawing: Cpp,
			alt: {
				fr: 'Schéma animé : cinq barres, 3 5 9 7 4, se rangent dans l’ordre 3 4 5 7 9.',
				en: 'Animated diagram: five bars, 3 5 9 7 4, move into the order 3 4 5 7 9.'
			},
			caption: {
				fr: 'Le résultat de PmergeMe, l’exercice de tri du module 09.',
				en: 'The result of PmergeMe, the sorting exercise of module 09.'
			}
		},
		extract: {
			text: `$ ./RPN "8 9 * 9 - 9 - 9 - 4 - 1 +"
42

$ ./PmergeMe 3 5 9 7 4
Before: 3 5 9 7 4
After:  3 4 5 7 9
[...]`,
			alt: {
				fr: 'Deux exécutions : la calculatrice RPN affiche 42, et PmergeMe trie 3 5 9 7 4 en 3 4 5 7 9.',
				en: 'Two runs: the RPN calculator prints 42, and PmergeMe sorts 3 5 9 7 4 into 3 4 5 7 9.'
			},
			caption: {
				fr: 'Exécutions réelles de deux exercices du module 09.',
				en: 'Real runs of two exercises of module 09.'
			}
		},
		repo: 'https://github.com/willda-s/CPPs'
	}
];
