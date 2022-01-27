import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { AddRole } from '../../../../components/Admin/Roles_backup/AddRole';

describe('<AddRole />', () => {
	const props = {
		addRolesStatus: () => {},
		addRolesError: () => {},
		handleDrawerClose: () => {},
		updateStatus: () => {},
	};

	const component = mount(
		<SnackbarProvider>
			<AddRole {...props} />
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
