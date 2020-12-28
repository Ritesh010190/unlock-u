import React from 'react';
import { mount } from 'enzyme';
import Admin from '../../../components/Admin';

describe('<Admin />', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('should render Admin component', () => {
		const wrapper = mount(<Admin />);
		expect(wrapper.exists()).toBe(true);
	});
});
