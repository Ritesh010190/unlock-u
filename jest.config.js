module.exports = {
	roots: ['<rootDir>/src'],
	transform: {
		'^.+\\.tsx?$': 'ts-jest',
	},
	testRegex: '(/test/.*|(\\.|/)(test|spec))\\.tsx?$',
	moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
	globals: {
		crypto: require('crypto'),
		signalR: require('@microsoft/signalr'),
	},
	testEnvironment: 'jsdom',
	coverageReporters: [['lcov', { projectRoot: '../../' }]],
};
process.env = Object.assign(process.env, {
	REACT_APP_SIGNALR_CONNECTION: 'varValue',
});
