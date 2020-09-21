import React from 'react';
import { mount } from 'enzyme';
import AlignmentHead from '../../../components/AlignmentMap/AlignmentHead';

describe('<AlignmentHead />', () => {
	const props = { alignResult: {} };

	const component = mount(<AlignmentHead {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
