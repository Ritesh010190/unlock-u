import React from 'react';
import { mount } from 'enzyme';
import OkrFilter from '../../../components/MyGoal/OkrFilter';

describe('<OkrFilter />', () => {
	const props = {};

	const component = mount(<OkrFilter {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
