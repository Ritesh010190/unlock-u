import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { AssignRole } from '../../../../components/Admin/Roles_backup/AssignRole';

describe('<AssignRole />', () => {
	const props = {
		assignRolesStatus: () => {},
		assignRolesError: () => {},
		handleDrawerClose: () => {},
		roleDetail: [],
	};

	const component = mount(
		<SnackbarProvider>
			<AssignRole {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders close button', () => {
		const iconWrapper = component.find('.drawer-close-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBe(false);
	});
});
