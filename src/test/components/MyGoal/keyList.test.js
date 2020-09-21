import React from 'react';
import { mount } from 'enzyme';
import KeyList from '../../../components/MyGoal/keyList';

describe('<keyList />', () => {
	const props = { goal: {} };

	const component = mount(<KeyList {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
 