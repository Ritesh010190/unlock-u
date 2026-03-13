const path = require('path');

module.exports = {
	webpack: {
		configure: (webpackConfig) => {
			// Find and update all postcss-loader instances to use PostCSS 8 plugins
			const oneOfRules = webpackConfig.module.rules.find((rule) => rule.oneOf);
			if (oneOfRules) {
				oneOfRules.oneOf.forEach((rule) => {
					if (!rule.use) return;
					rule.use.forEach((loader) => {
						if (!loader.loader || !loader.loader.includes('postcss-loader')) return;
						// Replace postcss plugins with PostCSS 8 compatible ones
						if (loader.options) {
							loader.options.postcssOptions = {
								plugins: [require('tailwindcss'), require('autoprefixer')],
							};
							// Remove old-style plugins if present
							delete loader.options.plugins;
							// Override the ident to avoid caching issues
							delete loader.options.ident;
						}
					});
				});
			}
			return webpackConfig;
		},
	},
};
