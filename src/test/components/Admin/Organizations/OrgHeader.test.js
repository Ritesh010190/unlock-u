import React from 'react';
import { mount } from 'enzyme';
import OrgHeader from '../../../../components/Admin/Organizations/OrgHeader';

describe('<OrgHeader />', () => {
	const props = {};

	const component = mount(<OrgHeader {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders dowload icon', () => {
		const iconWrapper = component.find('.download-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBeTruthy();
	});

	it('renders add organization icon', () => {
		const iconWrapper = component.find('.add-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBeTruthy();
	});
});
