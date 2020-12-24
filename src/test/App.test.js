import React from 'react';
import { mount } from 'enzyme';
import App from '../../src/App';

describe('', () => {
	const props = {};

	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe('<App />', () => {
		const wrapper = mount(<App {...props} />);
		expect(wrapper.exists()).toBe(true);
	});
});
