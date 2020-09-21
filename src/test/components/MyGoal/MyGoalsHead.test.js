import React from 'react';
import { mount } from 'enzyme';
import MyGoalsHead from '../../../components/MyGoal/MyGoalsHead';

describe('<MyGoalsHead />', () => {
	const props = { openKeyResult: {} };

	const component = mount(<MyGoalsHead {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
