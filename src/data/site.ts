export const shareImageSize = { width: 1200, height: 630 };

const siteUrl = 'https://ddbaque.dev';

export const person = {
	'@type': 'Person',
	'@id': `${siteUrl}/#person`,
	name: 'David Baque',
	jobTitle: 'Tech Lead',
	url: `${siteUrl}/`,
	sameAs: ['https://github.com/ddbaque', 'https://www.linkedin.com/in/ddbaque/'],
};

export const website = {
	'@type': 'WebSite',
	'@id': `${siteUrl}/#website`,
	name: 'David Baque',
	url: `${siteUrl}/`,
	publisher: { '@id': person['@id'] },
};
