import React from 'react';
import { mount } from 'enzyme';
import MyRoleHead from '../../../../components/Admin/Roles/MyRoleHead';

describe('<OrganizationMenu />', () => {
	const props = { open: false };

	const component = mount(<MyRoleHead {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
