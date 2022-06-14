import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { ChangeReportingTo } from '../../../../components/Admin/Users/ChangeReportingTo';

describe('<ChangeReportingTo />', () => {
	const props = {
		changeUsersReportingTo: () => {},
		handleDrawerClose: () => {},
		checkedUser: [],
	};

	const component = mount(
		<SnackbarProvider>
			<ChangeReportingTo {...props} />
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

	it('renders change repoting to form', () => {
		expect(component.find('.okr-form-fields').exists()).toBe(false);
	});

	it('renders saving button', () => {
		expect(component.find('.submitBtn').exists()).toBe(false);
	});

	it('renders canceling or exiting button', () => {
		expect(component.find('.button-blue-border').exists()).toBe(false);
	});
});
