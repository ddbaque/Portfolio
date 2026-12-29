import type { Locale } from './config';

interface TextSegment {
	text: string;
	highlight?: boolean;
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
			title: 'David Baque | Ingeniero de software backend',
			description:
				'Portfolio de David Baque, ingeniero de software especializado en backend, arquitecturas limpias y microservicios.',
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
			darkTheme: 'Tema oscuro',
			technologies: 'Tecnologías utilizadas',
			skillsProfile: 'Perfil técnico y tecnologías',
			blogInSpanish: 'Blog disponible en español',
		},
		blog: {
			title: 'Blog de desarrollo de software e IA | David Baque',
			description:
				'Artículos de David Baque, ingeniero backend, sobre desarrollo de software, arquitectura, Go, TypeScript y cómo la IA está cambiando la profesión.',
			lastUpdated: 'Actualizado el',
		},
		hero: {
			name: 'David Baque',
			introduction: [
				{ text: 'Tres años desarrollando software, combinando proyectos freelance que siguen en ' },
				{ text: 'producción', highlight: true },
				{ text: ' con experiencia profesional construyendo ' },
				{ text: 'sistemas escalables y distribuidos', highlight: true },
				{ text: ' en equipos de ingeniería. Me especializo en ' },
				{ text: 'arquitecturas limpias', highlight: true },
				{ text: ' y microservicios con ' },
				{ text: 'Go', highlight: true },
				{ text: ' y ' },
				{ text: 'TypeScript', highlight: true },
				{ text: ', manteniendo la lógica de negocio desacoplada de los detalles de infraestructura.' },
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
			title: 'David Baque | Backend software engineer',
			description:
				'David Baque’s portfolio, a software engineer specialising in backend systems, clean architecture and microservices.',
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
				{ text: 'Three years building software, combining freelance projects that remain in ' },
				{ text: 'production', highlight: true },
				{ text: ' with professional experience building ' },
				{ text: 'scalable, distributed systems', highlight: true },
				{ text: ' as part of engineering teams. I specialise in ' },
				{ text: 'clean architecture', highlight: true },
				{ text: ' and microservices with ' },
				{ text: 'Go', highlight: true },
				{ text: ' and ' },
				{ text: 'TypeScript', highlight: true },
				{ text: ', keeping business logic decoupled from infrastructure details.' },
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
			title: 'David Baque | Enginyer de software backend',
			description:
				'Portfolio de David Baque, enginyer de software especialitzat en backend, arquitectures netes i microserveis.',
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
				{ text: 'Tres anys desenvolupant programari, combinant projectes freelance que continuen en ' },
				{ text: 'producció', highlight: true },
				{ text: ' amb experiència professional construint ' },
				{ text: 'sistemes escalables i distribuïts', highlight: true },
				{ text: ' en equips d’enginyeria. M’especialitzo en ' },
				{ text: 'arquitectures netes', highlight: true },
				{ text: ' i microserveis amb ' },
				{ text: 'Go', highlight: true },
				{ text: ' i ' },
				{ text: 'TypeScript', highlight: true },
				{ text: ', mantenint la lògica de negoci desacoblada dels detalls d’infraestructura.' },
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
