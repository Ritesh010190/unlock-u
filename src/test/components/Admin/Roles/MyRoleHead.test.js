import React from 'react';
import { mount } from 'enzyme';
import MyRoleHead from '../../../../components/Admin/Roles_backup/MyRoleHead';

describe('<MyRoleHead />', () => {
	const props = { openDrawer: false, handleDrawerClose: () => {}, drawer: {}, handleSearch: () => {}, roleList: [] };

	const component = mount(<MyRoleHead {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders add button', () => {
		const iconWrapper = component.find('.add-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBe(true);
	});
});
