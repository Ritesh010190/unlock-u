import React from 'react';
import { mount } from 'enzyme';
import RoleListBackup from '../../../../components/Admin/Roles/RoleListBackup';

describe('<OrganizationMenu />', () => {
	const props = { open: false };

	const component = mount(<RoleListBackup {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
