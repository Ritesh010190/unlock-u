import React from 'react';
import { mount } from 'enzyme';
import Contributors from '../../../components/MyGoal/Contributors';

jest.mock('../../../config/utils.js');

describe('<Contributors />', () => {
	const props = {};

	beforeEach(() => {
		jest.clearAllMocks();
	});

	const component = mount(<Contributors {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders contributors avatar', () => {
		const component = mount(<Contributors {...Object.assign(props, { type: 'list', okr: { imagePath: './' } })} />);
		const contributorsAvatarGroup = component.find('.contributors-avatar-group');
		expect(contributorsAvatarGroup.find('.contributor-owner').exists()).toBe(true);
	});
});
