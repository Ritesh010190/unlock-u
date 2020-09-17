import React from 'react';
import { mount } from 'enzyme';
import MyRoleHead from '../../../../components/Admin/Roles/MyRoleHead';

describe('<MyRoleHead />', () => {
	const props = { openDrawer: false, handleDrawerClose: () => {}, drawer: {}, handleSearch: () => {}, roleList: [] };

	const component = mount(<MyRoleHead {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	}); 
});
