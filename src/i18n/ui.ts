import type { Locale } from './config';

interface TextSegment {
	text: string;
	highlight?: boolean;
	/** External page, opened in a new tab. */
	href?: string;
}

interface Translations {
	meta: {
		title: string;
		description: string;
	};
	nav: {
		experience: string;
		projects: string;
		skills: string;
		portfolio: string;
		blog: string;
	};
	sections: {
		experience: string;
		projects: string;
		skills: string;
	};
	a11y: {
		mainNavigation: string;
		goToPortfolio: string;
		languageSelector: string;
		skipToContent: string;
		opensInNewTab: string;
		darkTheme: string;
		technologies: string;
		skillsProfile: string;
		blogInSpanish: string;
	};
	blog: {
		title: string;
		description: string;
		lastUpdated: string;
	};
	hero: {
		name: string;
		introduction: TextSegment[];
		deskAlt: string;
		email: string;
		linkedin: string;
	};
	footer: {
		navigationLabel: string;
		email: string;
	};
}

export const ui: Record<Locale, Translations> = {
	es: {
		meta: {
			title: 'David Baque | Tech Lead e ingeniero de software',
			description:
				'Portfolio de David Baque, Tech Lead en Keonex. Desarrollo de software con Go y TypeScript, coordinación de equipos y producto.',
		},
		nav: {
			experience: 'experiencia',
			projects: 'proyectos',
			skills: 'habilidades',
			portfolio: 'portfolio',
			blog: 'blog',
		},
		sections: {
			experience: 'Experiencia',
			projects: 'Proyectos',
			skills: 'Habilidades',
		},
		a11y: {
			mainNavigation: 'Navegación principal',
			goToPortfolio: 'Ir al portfolio',
			languageSelector: 'Selector de idioma',
			skipToContent: 'Saltar al contenido',
			opensInNewTab: 'se abre en una pestaña nueva',
			darkTheme: 'Tema oscuro',
			technologies: 'Tecnologías utilizadas',
			skillsProfile: 'Perfil técnico y tecnologías',
			blogInSpanish: 'Blog disponible en español',
		},
		blog: {
			title: 'Blog de desarrollo de software e IA | David Baque',
			description:
				'Artículos de David Baque, Tech Lead, sobre desarrollo de software, arquitectura, Go, TypeScript y cómo la IA está cambiando la profesión.',
			lastUpdated: 'Actualizado el',
		},
		hero: {
			name: 'David Baque',
			introduction: [
				{ text: 'Tech Lead en ', highlight: true },
				{ text: 'Keonex', highlight: true, href: 'https://keonex.com/es' },
				{ text: '. Coordino al equipo de desarrollo y sigo construyendo producto, sobre todo con ' },
				{ text: 'Go', highlight: true },
				{ text: ' y ' },
				{ text: 'TypeScript', highlight: true },
				{ text: '. Antes de escribir código, me aseguro de ' },
				{ text: 'entender qué problema hay que resolver', highlight: true },
				{ text: '. ' },
				{ text: 'Integro agentes de IA en los procesos de la empresa', highlight: true },
				{ text: ' y trabajo con ellos a diario.' },
			],
			deskAlt: 'Mi escritorio de trabajo con dos monitores y teclado mecánico',
			email: 'correo',
			linkedin: 'linkedin',
		},
		footer: {
			navigationLabel: 'Enlaces de contacto',
			email: 'correo',
		},
	},
	en: {
		meta: {
			title: 'David Baque | Tech Lead and software engineer',
			description:
				'Portfolio of David Baque, Tech Lead at Keonex. Software development with Go and TypeScript, team coordination and product.',
		},
		nav: {
			experience: 'experience',
			projects: 'projects',
			skills: 'skills',
			portfolio: 'portfolio',
			blog: 'blog',
		},
		sections: {
			experience: 'Experience',
			projects: 'Projects',
			skills: 'Skills',
		},
		a11y: {
			mainNavigation: 'Main navigation',
			goToPortfolio: 'Go to portfolio',
			languageSelector: 'Language selector',
			skipToContent: 'Skip to content',
			opensInNewTab: 'opens in a new tab',
			darkTheme: 'Dark theme',
			technologies: 'Technologies used',
			skillsProfile: 'Technical profile and technologies',
			blogInSpanish: 'Blog available in Spanish',
		},
		blog: {
			title: 'Blog | David Baque',
			description: 'Articles about backend engineering, software architecture, Go and TypeScript.',
			lastUpdated: 'Last updated on',
		},
		hero: {
			name: 'David Baque',
			introduction: [
				{ text: 'Tech Lead at ', highlight: true },
				{ text: 'Keonex', highlight: true, href: 'https://keonex.com/es' },
				{ text: '. I coordinate the development team and keep building product, mostly with ' },
				{ text: 'Go', highlight: true },
				{ text: ' and ' },
				{ text: 'TypeScript', highlight: true },
				{ text: '. Before writing code, I make sure I ' },
				{ text: 'understand the problem that needs solving', highlight: true },
				{ text: '. ' },
				{ text: 'I integrate AI agents into the company’s processes', highlight: true },
				{ text: ' and work with them every day.' },
			],
			deskAlt: 'My work desk with two monitors and a mechanical keyboard',
			email: 'email',
			linkedin: 'linkedin',
		},
		footer: {
			navigationLabel: 'Contact links',
			email: 'email',
		},
	},
	ca: {
		meta: {
			title: 'David Baque | Tech Lead i enginyer de software',
			description:
				'Portfolio de David Baque, Tech Lead a Keonex. Desenvolupament de software amb Go i TypeScript, coordinació d’equips i producte.',
		},
		nav: {
			experience: 'experiència',
			projects: 'projectes',
			skills: 'habilitats',
			portfolio: 'portfolio',
			blog: 'blog',
		},
		sections: {
			experience: 'Experiència',
			projects: 'Projectes',
			skills: 'Habilitats',
		},
		a11y: {
			mainNavigation: 'Navegació principal',
			goToPortfolio: 'Anar al portfolio',
			languageSelector: "Selector d'idioma",
			skipToContent: 'Salta al contingut',
			opensInNewTab: 's’obre en una pestanya nova',
			darkTheme: 'Tema fosc',
			technologies: 'Tecnologies utilitzades',
			skillsProfile: 'Perfil tècnic i tecnologies',
			blogInSpanish: 'Blog disponible en castellà',
		},
		blog: {
			title: 'Blog | David Baque',
			description: 'Articles sobre backend, arquitectura de software, Go i TypeScript.',
			lastUpdated: 'Actualitzat el',
		},
		hero: {
			name: 'David Baque',
			introduction: [
				{ text: 'Tech Lead a ', highlight: true },
				{ text: 'Keonex', highlight: true, href: 'https://keonex.com/es' },
				{ text: '. Coordino l’equip de desenvolupament i continuo construint producte, sobretot amb ' },
				{ text: 'Go', highlight: true },
				{ text: ' i ' },
				{ text: 'TypeScript', highlight: true },
				{ text: '. Abans d’escriure codi, m’asseguro d’' },
				{ text: 'entendre quin problema cal resoldre', highlight: true },
				{ text: '. ' },
				{ text: 'Integro agents d’IA en els processos de l’empresa', highlight: true },
				{ text: ' i hi treballo cada dia.' },
			],
			deskAlt: 'El meu escriptori de treball amb dos monitors i un teclat mecànic',
			email: 'correu',
			linkedin: 'linkedin',
		},
		footer: {
			navigationLabel: 'Enllaços de contacte',
			email: 'correu',
		},
	},
};
