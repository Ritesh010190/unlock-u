import React from 'react';
import { Drawer, Paper, Tab, Tabs } from '@material-ui/core';
import '../../styles/profile.scss';

const Profile = ({ open, setProfileOpen }) => {
	const [value, setValue] = React.useState(0);

	return (
		<Drawer open={open} anchor='right' onClose={() => setProfileOpen(false)}>
			<Paper>
				<Tabs
					value={value}
					onChange={(e, value) => setValue(value)}
					indicatorColor='secondary'
					textColor='primary'
					centered
				>
					<Tab label='UpdateProfile' />
					<Tab label='Change Password' />
				</Tabs>
			</Paper>
		</Drawer>
	);
};

export default Profile;
