import React from 'react';
import { mount } from 'enzyme';
import Contributors from '../../../components/MyGoal/Contributors';

describe('<Contributors />', () => {
	const props = {};

	const component = mount(<Contributors {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
