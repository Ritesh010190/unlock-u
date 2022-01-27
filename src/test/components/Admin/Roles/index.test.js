import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import Index from '../../../../components/Admin/Roles_backup';

describe('Roles index file', () => {
	const props = {
		getMasterData: () => {},
		history: {},
		listMasterDataResult: {
			roleMasterDetails: [],
		},
		getRolesList: () => {},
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
