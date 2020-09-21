import React from 'react';
import { mount } from 'enzyme';
import MainHeaderView from '../../../components/MyGoal/MainHeaderView';

describe('<MainHeaderView />', () => {
	const props = { listOkrResult: {} };

	const component = mount(<MainHeaderView {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
