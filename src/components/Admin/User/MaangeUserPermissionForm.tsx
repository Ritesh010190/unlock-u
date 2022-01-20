import * as React from 'react';
import { Box, Tabs, Tab } from '@material-ui/core';

export const MaangeUserPermissionForm: React.FC<any> = (props) => {
	return (
		<React.Fragment>
			<Tabs className='admin-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={'Permission'} value={0} />
			</Tabs>

			<Box className='drawer-tabs-panel'>inner content</Box>
		</React.Fragment>
	);
};
