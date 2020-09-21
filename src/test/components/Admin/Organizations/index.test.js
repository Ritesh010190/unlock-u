import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import Index from '../../../../components/Admin/Organizations';

describe('Organizations index file', () => {
	const props = {
		history: {},
		showLoader: () => {},
		getOrgList: () => {
			return new Promise((resolve) => {
				resolve([]);
			});
		},
		getMasterData: () => {},
	};

	const component = mount(
		<SnackbarProvider>
			<Index {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
