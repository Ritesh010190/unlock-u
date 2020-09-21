import React from 'react';
import { mount } from 'enzyme';
import AssignContributor from '../../../components/MyGoal/AssignContributor';

describe('<AssignContributor />', () => {
	const props = {};

	const component = mount(<AssignContributor {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
