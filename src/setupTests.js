import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import 'jest-enzyme';

let localStorageMock = (function () {
	let store = {
		userDetail: JSON.stringify({
			organisationId: 24,
			organisationName: 'Infopro Learning Inc.',
			firstName: 'Rashmi',
			lastName: 'Tiwari',
			designation: 'Senior Software Engineer',
			employeeId: 419,
			emailId: 'rashmi.tiwari@compunneldigital.com',
			employeeCode: '14328',
		}),
		tokenId: JSON.stringify('drtetdhdghdetetyetyetycvbcvb'),
	};
	return {
		getItem: function (key) {
			return store[key];
		},
		setItem: function (key, value) {
			store[key] = value;
		},
		clear: function () {
			store = {};
		},
		removeItem: function (key) {
			delete store[key];
		},
	};
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });
configure({ adapter: new Adapter() });

const crypto = require('crypto');

Object.defineProperty(global.self, 'crypto', {
	value: {
		getRandomValues: (arr) => crypto.randomBytes(arr.length),
	},
});

global.document.createRange = () => ({
	setStart: () => { },
	setEnd: () => { },
	commonAncestorContainer: {
		nodeName: 'BODY',
		ownerDocument: document,
	},
});
