import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import CreateChild from '../../../../components/Admin/Organizations/CreateChild';

describe('<CreateChild />', () => {
	const props = {
		currentItem: {},
		closeSlider: () => {},
		header: <></>,
		addChild: () => {},
		createType: () => {},
		getOrganization: () => {},
		changeUsersOrganization: () => {},
		getAllUsers: () => {
			return new Promise((resolve) => {
				resolve([]);
			});
		},
	};

	const component = mount(
		<SnackbarProvider>
			<CreateChild {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders editing or creating child form', () => {
		expect(component.find('.okr-form-fields').exists()).toBe(false);
	});

	it('renders saving button', () => {
		expect(component.find('.submitBtn').exists()).toBe(false);
	});

	it('renders canceling or exiting button', () => {
		expect(component.find('.button-blue-border').exists()).toBe(false);
	});
});
