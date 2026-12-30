import type { Locale } from '../i18n/config';
import type { PortfolioContent } from '../types/portfolio';

export const portfolioContent: Record<Locale, PortfolioContent> = {
	es: {
		experience: [
			{
				period: '09/2026 — actualmente',
				role: 'Tech Lead',
				company: 'Keonex',
				bullets: [
					'Coordino al equipo de desarrollo de Keonex y FarmaConnect: planifico los tiempos, reparto las tareas y hago seguimiento de las entregas.',
					'Llevo la IA al trabajo diario de la empresa: conecto agentes con sus herramientas y datos para que se encarguen de tareas reales, con permisos y supervisión.',
					'Analizo las nuevas funcionalidades con dirección, valoro su viabilidad técnica y propongo cuándo encajarlas.',
					'Soy el interlocutor técnico con el departamento de IT, distribuidores y otras empresas.',
					'Priorizo las incidencias que requieren al equipo y asigno su investigación y corrección.',
					'Sigo desarrollando los servicios que orquestan dispositivos IoT, como las etiquetas electrónicas (ESL).',
					'Construyo software de gestión a medida que reúne a los departamentos en una sola plataforma.',
				],
			},
			{
				period: '02/2025 — 09/2026',
				role: 'Desarrollador Full Stack',
				company: 'Keonex',
				bullets: [
					'Diseñé e implementé desde cero el motor en Go que controla miles de etiquetas electrónicas (ESL) y sus antenas, con telemetría, métricas y trazabilidad.',
					'Desarrollé interfaces web y microservicios para FarmaConnect, empresa de tecnología para farmacias, que conectan los ERPs con las etiquetas: cuando cambia un precio o el stock, la etiqueta se actualiza sin trabajo manual.',
					'Monté el entorno de preproducción con Docker y automaticé los despliegues con GitHub Actions.',
				],
			},

			{
				period: '01/2024 — 06/2024',
				role: 'Desarrollador Backend',
				company: 'Neby (Universidad)',
				bullets: [
					'Coordiné la base técnica de un equipo de 8 personas, definiendo estructura backend, endpoints y modelo de datos.',
					'Desarrollé el backend en C++ e integré PostgreSQL como sistema de persistencia.',
					'Implementé pruebas unitarias con Google Test y configuré Docker para facilitar un entorno de desarrollo reproducible.',
				],
			},
			{
				period: '08/2023 — 10/2023',
				role: 'Desarrollador Full Stack',
				company: 'TakeOrder (Freelance)',
				bullets: [
					'Desarrollé una aplicación full stack para la gestión de pedidos en restaurante, cubriendo frontend, backend, base de datos y despliegue.',
					'Diseñé el backend en Node.js con TypeScript y una base de datos PostgreSQL para pedidos, pagos, productos y clientes.',
					'Implementé comunicación en tiempo real con WebSockets entre camareros y cocina.',
					'Por necesidades de protección de datos del cliente, monté un servidor privado en su red local para que la información no saliera de sus instalaciones.',
				],
			},
		],
		projects: [
			{
				id: 'take-order',
				name: 'TakeOrder',
				context: 'en producción',
				description:
					'La creé cuando trabajaba de camarero, para resolver lo que sufría cada día: tomar pedidos y dividir cuentas. Sincroniza en tiempo real comandas, pagos y cocina.',
				tags: ['typescript', 'react', 'express', 'postgres', 'raspberry-pi'],
				imageAlt: 'Mockup de la aplicación TakeOrder',
			},
			{
				id: 'neby',
				name: 'Neby',
				context: 'universidad · equipo de 8',
				description:
					'App para comunidades que fomenta la colaboración entre vecinos mediante una recompensa virtual y retos, mejorando la convivencia y el apoyo mutuo.',
				tags: ['next.js', 'typescript', 'c++', 'postgres', 'docker', 'aws'],
				imageAlt: 'Mockup de la aplicación Neby',
			},
			{
				id: 'portfolio',
				name: 'Portfolio',
				context: 'este sitio',
				description:
					'Mi web personal y mi blog. Partí de un diseño en Figma y la construí con Astro para que cargue rápido y sea accesible para cualquier persona.',
				tags: ['astro', 'typescript', 'figma'],
				imageAlt: 'Mockup del portfolio personal',
			},
		],
		skills: [
			{ label: 'backend', items: ['Go', 'TypeScript', 'Node.js', 'Express', 'Python', 'MQTT'] },
			{ label: 'ia', items: ['Agentes', 'MCP', 'Automatización de procesos'] },
			{ label: 'frontend', items: ['React', 'Astro', 'Tailwind'] },
			{ label: 'datos', items: ['PostgreSQL', 'TimescaleDB', 'MySQL', 'Redis', 'MongoDB'] },
			{ label: 'infraestructura', items: ['Docker', 'Portainer', 'GitHub Actions', 'GitLab CI'] },
			{ label: 'testing', items: ['Vitest', 'Playwright', 'Google Test'] },
			{ label: 'sistemas', items: ['Debian', 'Linux', 'Raspberry Pi'] },
			{ label: 'entorno', items: ['fish', 'WezTerm', 'Neovim'] },
		],
	},
	en: {
		experience: [
			{
				period: '09/2026 — present',
				role: 'Tech Lead',
				company: 'Keonex',
				bullets: [
					'I coordinate the development team at Keonex and FarmaConnect: I plan timelines, assign tasks and follow up on deliveries.',
					'I bring AI into the company’s daily work: I connect agents to its tools and data so they can take on real tasks, with permissions and oversight.',
					'I review new features with management, assess their technical feasibility and propose when to schedule them.',
					'I am the technical point of contact for the IT department, distributors and other companies.',
					'I prioritise the incidents that need the team and assign their investigation and fix.',
					'I keep developing the services that orchestrate IoT devices, such as electronic shelf labels (ESL).',
					'I build custom management software that brings every department together on a single platform.',
				],
			},
			{
				period: '02/2025 — 09/2026',
				role: 'Full Stack Developer',
				company: 'Keonex',
				bullets: [
					'I designed and built from scratch the Go engine that controls thousands of electronic shelf labels (ESL) and their antennas, with telemetry, metrics and traceability.',
					'I developed web interfaces and microservices for FarmaConnect, a pharmacy technology company, connecting ERPs to the labels: when a price or stock level changes, the label updates with no manual work.',
					'I set up the pre-production environment with Docker and automated deployments with GitHub Actions.',
				],
			},

			{
				period: '01/2024 — 06/2024',
				role: 'Backend Developer',
				company: 'Neby (University)',
				bullets: [
					'I coordinated the technical backend foundation for a team of 8 people, defining structure, endpoints and the data model.',
					'I developed the backend in C++ and integrated PostgreSQL as the persistence layer.',
					'I implemented unit tests with Google Test and configured Docker to provide a reproducible development environment.',
				],
			},
			{
				period: '08/2023 — 10/2023',
				role: 'Full Stack Developer',
				company: 'TakeOrder (Freelance)',
				bullets: [
					'I developed a full stack restaurant order management application, covering frontend, backend, database and deployment.',
					'I designed the backend with Node.js, TypeScript and a PostgreSQL database for orders, payments, products and customers.',
					'I implemented real-time communication with WebSockets between waiters and kitchen staff.',
					'Due to client data-protection requirements, I deployed a private server inside their local network so information never left their premises.',
				],
			},
		],
		projects: [
			{
				id: 'take-order',
				name: 'TakeOrder',
				context: 'in production',
				description:
					'I created it while working as a waiter, to fix what I struggled with every day: taking orders and splitting bills. It syncs orders, payments and the kitchen in real time.',
				tags: ['typescript', 'react', 'express', 'postgres', 'raspberry-pi'],
				imageAlt: 'Mockup of the TakeOrder application',
			},
			{
				id: 'neby',
				name: 'Neby',
				context: 'university · team of 8',
				description:
					'Community app that encourages collaboration between neighbours through virtual rewards and challenges, improving coexistence and mutual support.',
				tags: ['next.js', 'typescript', 'c++', 'postgres', 'docker', 'aws'],
				imageAlt: 'Mockup of the Neby application',
			},
			{
				id: 'portfolio',
				name: 'Portfolio',
				context: 'this site',
				description:
					'My personal website and blog. I started from a Figma design and built it with Astro to load fast and be accessible to everyone.',
				tags: ['astro', 'typescript', 'figma'],
				imageAlt: 'Mockup of the personal portfolio',
			},
		],
		skills: [
			{ label: 'backend', items: ['Go', 'TypeScript', 'Node.js', 'Express', 'Python', 'MQTT'] },
			{ label: 'ai', items: ['Agents', 'MCP', 'Process automation'] },
			{ label: 'frontend', items: ['React', 'Astro', 'Tailwind'] },
			{ label: 'data', items: ['PostgreSQL', 'TimescaleDB', 'MySQL', 'Redis', 'MongoDB'] },
			{ label: 'infrastructure', items: ['Docker', 'Portainer', 'GitHub Actions', 'GitLab CI'] },
			{ label: 'testing', items: ['Vitest', 'Playwright', 'Google Test'] },
			{ label: 'systems', items: ['Debian', 'Linux', 'Raspberry Pi'] },
			{ label: 'environment', items: ['fish', 'WezTerm', 'Neovim'] },
		],
	},
	ca: {
		experience: [
			{
				period: '09/2026 — actualment',
				role: 'Tech Lead',
				company: 'Keonex',
				bullets: [
					'Coordino l’equip de desenvolupament de Keonex i FarmaConnect: planifico els terminis, reparteixo les tasques i faig el seguiment dels lliuraments.',
					'Porto la IA a la feina diària de l’empresa: connecto agents amb les seves eines i dades perquè s’encarreguin de tasques reals, amb permisos i supervisió.',
					'Analitzo les noves funcionalitats amb direcció, en valoro la viabilitat tècnica i proposo quan encaixar-les.',
					'Soc l’interlocutor tècnic amb el departament d’IT, distribuïdors i altres empreses.',
					'Prioritzo les incidències que requereixen l’equip i n’assigno la investigació i la correcció.',
					'Continuo desenvolupant els serveis que orquestren dispositius IoT, com les etiquetes electròniques (ESL).',
					'Construeixo software de gestió a mida que reuneix els departaments en una sola plataforma.',
				],
			},
			{
				period: '02/2025 — 09/2026',
				role: 'Desenvolupador Full Stack',
				company: 'Keonex',
				bullets: [
					'Vaig dissenyar i implementar des de zero el motor en Go que controla milers d’etiquetes electròniques (ESL) i les seves antenes, amb telemetria, mètriques i traçabilitat.',
					'Vaig desenvolupar interfícies web i microserveis per a FarmaConnect, empresa de tecnologia per a farmàcies, que connecten els ERPs amb les etiquetes: quan canvia un preu o l’estoc, l’etiqueta s’actualitza sense feina manual.',
					'Vaig muntar l’entorn de preproducció amb Docker i vaig automatitzar els desplegaments amb GitHub Actions.',
				],
			},

			{
				period: '01/2024 — 06/2024',
				role: 'Desenvolupador Backend',
				company: 'Neby (Universitat)',
				bullets: [
					'Vaig coordinar la base tècnica backend d’un equip de 8 persones, definint estructura, endpoints i model de dades.',
					'Vaig desenvolupar el backend en C++ i vaig integrar PostgreSQL com a sistema de persistència.',
					'Vaig implementar proves unitàries amb Google Test i vaig configurar Docker per facilitar un entorn de desenvolupament reproduïble.',
				],
			},
			{
				period: '08/2023 — 10/2023',
				role: 'Desenvolupador Full Stack',
				company: 'TakeOrder (Freelance)',
				bullets: [
					'Vaig desenvolupar una aplicació full stack per a la gestió de comandes en restaurant, cobrint frontend, backend, base de dades i desplegament.',
					'Vaig dissenyar el backend amb Node.js, TypeScript i una base de dades PostgreSQL per a comandes, pagaments, productes i clients.',
					'Vaig implementar comunicació en temps real amb WebSockets entre cambrers i cuina.',
					'Per necessitats de protecció de dades del client, vaig muntar un servidor privat dins la seva xarxa local perquè la informació no sortís de les seves instal·lacions.',
				],
			},
		],
		projects: [
			{
				id: 'take-order',
				name: 'TakeOrder',
				context: 'en producció',
				description:
					'La vaig crear quan treballava de cambrer, per resoldre el que patia cada dia: prendre comandes i dividir comptes. Sincronitza en temps real comandes, pagaments i cuina.',
				tags: ['typescript', 'react', 'express', 'postgres', 'raspberry-pi'],
				imageAlt: 'Mockup de l’aplicació TakeOrder',
			},
			{
				id: 'neby',
				name: 'Neby',
				context: 'universitat · equip de 8',
				description:
					'App per a comunitats que fomenta la col·laboració entre veïns mitjançant recompenses virtuals i reptes, millorant la convivència i el suport mutu.',
				tags: ['next.js', 'typescript', 'c++', 'postgres', 'docker', 'aws'],
				imageAlt: 'Mockup de l’aplicació Neby',
			},
			{
				id: 'portfolio',
				name: 'Portfolio',
				context: 'aquest lloc',
				description:
					'El meu web personal i el meu blog. Vaig partir d’un disseny a Figma i el vaig construir amb Astro perquè carregui ràpid i sigui accessible per a tothom.',
				tags: ['astro', 'typescript', 'figma'],
				imageAlt: 'Mockup del portfolio personal',
			},
		],
		skills: [
			{ label: 'backend', items: ['Go', 'TypeScript', 'Node.js', 'Express', 'Python', 'MQTT'] },
			{ label: 'ia', items: ['Agents', 'MCP', 'Automatització de processos'] },
			{ label: 'frontend', items: ['React', 'Astro', 'Tailwind'] },
			{ label: 'dades', items: ['PostgreSQL', 'TimescaleDB', 'MySQL', 'Redis', 'MongoDB'] },
			{ label: 'infraestructura', items: ['Docker', 'Portainer', 'GitHub Actions', 'GitLab CI'] },
			{ label: 'testing', items: ['Vitest', 'Playwright', 'Google Test'] },
			{ label: 'sistemes', items: ['Debian', 'Linux', 'Raspberry Pi'] },
			{ label: 'entorn', items: ['fish', 'WezTerm', 'Neovim'] },
		],
	},
};
