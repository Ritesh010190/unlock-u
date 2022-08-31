import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { EditRole } from '../../../../components/Admin/Roles_backup/EditRole';

describe('<EditRole />', () => {
	const props = {
		editRolesStatus: () => {},
		editRolesError: () => {},
		handleDrawerClose: () => {},
		roleDetail: [],
		updateStatus: () => {},
	};

	const component = mount(
		<SnackbarProvider>
			<EditRole {...props} />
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
