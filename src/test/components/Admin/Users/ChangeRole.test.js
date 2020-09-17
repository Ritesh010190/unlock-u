import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { ChangeRole } from '../../../../components/Admin/Users/ChangeRole';

describe('<ChangeRole />', () => {
	const props = {
		roleList: [],
		checkedUser: [],
	};

	const component = mount(
		<SnackbarProvider>
			<ChangeRole {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders change role form', () => {
		expect(component.find('.okr-form-fields').exists()).toBeTruthy();
	});

	it('renders close button', () => {
		const iconWrapper = component.find('.drawer-close-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBeTruthy();
	});

	it('renders saving button', () => {
		expect(component.find('.submitBtn').exists()).toBeTruthy();
	});

	it('renders canceling or exiting button', () => {
		expect(component.find('.btn5').exists()).toBeTruthy();
	});
});
