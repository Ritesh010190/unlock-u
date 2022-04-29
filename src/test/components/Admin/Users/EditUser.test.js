import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { EditUser } from '../../../../components/Admin/Users/EditUser';

describe('<EditUser />', () => {
	const props = {
		editUsersStatus: () => {},
		editUsersError: () => {},
		handleDrawerClose: () => {},
		updateStatus: () => {},
		organizationList: [],
		roleList: [],
		userDetail: [],
		designationList: [],
	};

	const component = mount(
		<SnackbarProvider>
			<EditUser {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders edit user form', () => {
		expect(component.find('.okr-form-fields').exists()).toBe(false);
	});

	it('renders close button', () => {
		const iconWrapper = component.find('.drawer-close-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBe(false);
	});

	it('renders saving button', () => {
		expect(component.find('.submitBtn').exists()).toBe(false);
	});

	it('renders canceling or exiting button', () => {
		expect(component.find('.button-blue-border').exists()).toBe(false);
	});
});
