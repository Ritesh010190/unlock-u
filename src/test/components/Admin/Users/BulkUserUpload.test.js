import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { BulkUserUpload } from '../../../../components/Admin/Users/BulkUserUpload';

describe('<BulkUserUpload />', () => {
	const props = { uploadUser: () => {}, handleDrawerClose: () => {}, openDrawer: false };

	const component = mount(
		<SnackbarProvider>
			<BulkUserUpload {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
