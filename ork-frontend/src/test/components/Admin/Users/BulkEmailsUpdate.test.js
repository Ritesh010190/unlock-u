import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { BulkEmailsUpdate } from '../../../../components/Admin/Users_backup/BulkUserUpload';

describe('<BulkEmailsUpdate />', () => {
	const props = { uploadUser: () => {}, handleDrawerClose: () => {}, openDrawer: false };

	const component = mount(
		<SnackbarProvider>
			<BulkEmailsUpdate {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
