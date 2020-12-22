import React from 'react';
import { mount } from 'enzyme';
import { Link } from '@material-ui/core';
import MainHeaderView from '../../../components/MyGoal/MainHeaderView';

describe('<MainHeaderView />', () => {
	const props = { listOkrResult: {} };

	const component = mount(<MainHeaderView {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('displays arrow icon if expanding all goals', () => {
		const component = mount(<MainHeaderView {...Object.assign(props, { expandAll: true })} />);
		const link = component.find(Link);
		expect(link.find('ArrowIcon').exists()).toBe(false);
	});
});
