import js from '@eslint/js'
import globals from 'globals'

export default [
	{
		ignores: ['dist/**', 'node_modules/**', 'sandbox/**', 'test/fixtures/**'],
	},
	js.configs.recommended,
	{
		files: ['src/**/*.js', 'test/**/*.js'],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: {
				...globals.node,
			},
		},
	},
	{
		files: ['src/cjs.js'],
		languageOptions: {
			sourceType: 'commonjs',
		},
	},
	{
		files: ['test/**/*.test.js'],
		languageOptions: {
			globals: {
				...globals.jest,
			},
		},
	},
]
