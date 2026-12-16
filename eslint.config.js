'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Gruntfile.js, etc.
	{
		ignores: [ 'resources/**' ],
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: [ 'resources/**' ],
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: {
			camelcase: 'off',
			'no-jquery/no-each-util': 'off',
			'no-unused-vars': 'off',
			'prefer-const': 'warn'
		}
	}
] );
