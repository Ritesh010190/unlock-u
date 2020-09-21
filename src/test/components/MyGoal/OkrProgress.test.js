import React from 'react';
import { mount } from 'enzyme';
import OkrProgress from '../../../components/MyGoal/OkrProgress';

describe('<OkrProgress />', () => {
	const props = {};

	const component = mount(<OkrProgress {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
