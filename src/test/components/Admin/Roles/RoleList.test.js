import React from 'react';
import { mount } from 'enzyme';
import RoleList from '../../../../components/Admin/Roles/RoleList';

describe('<OrganizationMenu />', () => {
	const props = { open: false };

	const component = mount(<RoleList {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
