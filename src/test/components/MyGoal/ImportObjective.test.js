import React from 'react';
import { mount } from 'enzyme';
import { ImportObjective } from '../../../components/MyGoal/ImportObjective';

// Error with get localStorage item

describe('<ImportObjective />', () => {
	const props = {};

	const component = mount(<ImportObjective {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
