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
					TabIndicatorProps={{ style: { background: '#39A3FA' } }}
					textColor='primary'
					className='profile-tabs'
					centered
				>
					<Tab label='Update Profile' />
					<Tab label='Change Password' />
				</Tabs>
				<div>{value === 0 ? <p>Update profile tab</p> : <p>Change password tab</p>}</div>
			</Paper>
		</Drawer>
	);
};

export default Profile;
