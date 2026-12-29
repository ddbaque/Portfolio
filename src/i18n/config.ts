export const locales = ['es', 'en', 'ca'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

interface LocaleDefinition {
	label: string;
	/** Language name written in that language, for assistive technology. */
	name: string;
	htmlLang: string;
	dateLocale: string;
	openGraphLocale: string;
}

export const localeDefinitions: Record<Locale, LocaleDefinition> = {
	es: {
		label: 'ES',
		name: 'Español',
		htmlLang: 'es',
		dateLocale: 'es-ES',
		openGraphLocale: 'es_ES',
	},
	en: {
		label: 'EN',
		name: 'English',
		htmlLang: 'en',
		dateLocale: 'en-GB',
		openGraphLocale: 'en_GB',
	},
	ca: {
		label: 'CAT',
		name: 'Català',
		htmlLang: 'ca',
		dateLocale: 'ca-ES',
		openGraphLocale: 'ca_ES',
	},
};

export function isLocale(value: string | undefined): value is Locale {
	return locales.includes(value as Locale);
}
