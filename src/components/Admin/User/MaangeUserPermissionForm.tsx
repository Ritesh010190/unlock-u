import * as React from 'react';
import { Box, Tabs, Tab, Avatar, Typography } from '@material-ui/core';

export const MaangeUserPermissionForm: React.FC<any> = (props) => {
	return (
		<React.Fragment>
			<Tabs className='admin-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={'Permissions'} value={0} />
			</Tabs>

			<Box className='drawer-tabs-panel'>
				<Box className='user-detail'>
					<Avatar className='user-avatar' key={`user-icon-`}>
						{'GM'}
					</Avatar>
					<Box className='user-info'>
						<Typography variant='h4'>Isaac Oluwatemilorun</Typography>
						<Typography variant='subtitle2'>Nursing Assistant</Typography>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};
