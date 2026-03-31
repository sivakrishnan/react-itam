const version = require('./package.json').version;
const withPlugins = require('next-compose-plugins');
const optimizedImages = require('next-optimized-images');
const config = require('./config');
module.exports = withPlugins(
	[
		[
			optimizedImages,
			{
				/* config for next-optimized-images */
			},
		],
	],
	{
		i18n: {
			locales: config.isI18nFeatureEnabled ? ['en', 'fr'] : ['en'],
			defaultLocale: 'en',
			localeDetection: false,
		},
		generateBuildId: async () => {
			console.log('Build ID : ' + version);
			return version;
		},
	}
);
