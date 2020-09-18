import React from 'react';
import { mount } from 'enzyme';
import CommonAlign from '../../../components/MyGoal/CommonAlign';

// Error with get localStorage item

describe('<CommonAlign />', () => {
	const props = { isAlign: false, listAlignOkrResult: {} };

	let mockStorage = {};

	module.exports = window.localStorage = {
		setItem: (key, val) => Object.assign(mockStorage, { [key]: val }),
		getItem: (key) => mockStorage[key],
	};

	const component = mount(<CommonAlign {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
