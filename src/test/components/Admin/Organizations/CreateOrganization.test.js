import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import CreateOrganization from '../../../../components/Admin/Organizations/CreateOrganization';

describe('<CreateOrganization />', () => {
	const props = {
		addOrg: () => {
			return new Promise((resolve) => {
				resolve([]);
			});
		},
		addParent: () =>
			new Promise((resolve) => {
				resolve([]);
			}),
	};

	const component = mount(
		<SnackbarProvider>
			<CreateOrganization {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders drawer', () => {
		expect(component.find('.okr-drawer').exists()).toBeTruthy();
	});

	it('renders closing icon', () => {
		const iconWrapper = component.find('.drawer-close-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBeTruthy();
	});

	it('renders organizations form', () => {
		expect(component.find('.okr-form-fields').exists()).toBeTruthy();
	});
});
