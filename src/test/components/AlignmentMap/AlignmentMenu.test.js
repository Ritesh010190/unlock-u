import React from 'react';
import { mount } from 'enzyme';
import AlignmentMenu from '../../../components/AlignmentMap/AlignmentMenu';

describe('<AlignmentMenu />', () => {
	const props = {
		okr: {},
		handleDeleteObjective: () => {},
		openAddKeyResult: () => {},
		alignResult: {},
		resetFeedback: () => {},
	};

	const component = mount(<AlignmentMenu {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
