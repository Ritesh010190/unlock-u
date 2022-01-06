import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { AddUser } from '../../../../components/Admin/Users_backup/AddUser';

describe('<AddUser />', () => {
	const props = {
		addUsersStatus: () => {},
		addUsersError: () => {},
		handleDrawerClose: () => {},
		updateStatus: () => {},
		organizationList: [],
		roleList: [],
		openDrawer: false,
		designationList: [],
	};

	const component = mount(
		<SnackbarProvider>
			<AddUser {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
