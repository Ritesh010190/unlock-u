import React from 'react';
import { mount } from 'enzyme';
import RoleListBackup from '../../../../components/Admin/Roles/RoleListBackup';

describe('<OrganizationMenu />', () => {
	const props = {
		listMasterData: [],
		rolePermissionData: [],
		openDrawer: false,
		updateRoleStatus: () => {},
		sortRoleList: () => {},
		updateRolePermission: () => {},
	};

	const component = mount(<RoleListBackup {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
