import React from 'react';
import { mount } from 'enzyme';
import AlignmentHead from '../../../components/AlignmentMap/AlignmentHead';

describe('<AlignmentHead />', () => {
	const props = { alignResult: {} };

	const component = mount(<AlignmentHead {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders alignment head', () => {
		const component = mount(<AlignmentHead {...Object.assign(props, { alignResult: { myGoalOkrResponses: [{}] } })} />);
		const headTitle = component.find('.global-head-title');
		expect(headTitle.exists()).toBe(true);
	});
});
