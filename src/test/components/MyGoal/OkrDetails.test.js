import React from 'react';
import { mount } from 'enzyme';
import OkrDetails from '../../../components/MyGoal/OkrDetails';

describe('<OkrDetails />', () => {
	const props = { okr: {} };

	const component = mount(<OkrDetails {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
