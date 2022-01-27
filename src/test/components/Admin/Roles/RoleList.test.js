import React from 'react';
import { mount } from 'enzyme';
import RoleList from '../../../../components/Admin/Roles_backup/RoleList';

describe('<RoleList />', () => {
	const props = {
		listMasterData: {},
		rolePermissionData: [],
		openDrawer: false,
		updateRoleStatus: () => {},
		sortRoleList: () => {},
		updateRolePermission: () => {},
	};

	const component = mount(<RoleList {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
