import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import OrganizationList from '../../../../components/Admin/Organizations/OrganizationList';

describe('<OrganizationList />', () => {
	const props = {
		history: { location: '' },
		showLoader: () => {},
		getOrgList: () => {
			return new Promise((resolve) => {
				resolve([]);
			});
		},
	};

	const component = mount(
		<SnackbarProvider>
			<OrganizationList {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
