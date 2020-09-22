import React from 'react';
import { mount } from 'enzyme';
import Node from '../../../components/AlignmentMap/Node';

describe('<Node />', () => {
	const props = {
		nodeData: {},
		alignResult: {},
		resetFeedback: () => {},
		handleDeleteObjective: () => {},
		openAddKeyResult: () => {},
		handleChange: () => {},
		checked: {},
		updateObjectiveSlider: () => {},
	};
	const component = mount(<Node {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
