import React from 'react';
import Drawer from '../Drawer';
import { PROFILE_TABS_LABELS } from '../../config/constant';
import ChangePassword from './ChangePassword';
import UpdateProfile from './UpdateProfile';
import './styles.scss';

const Profile = ({ open, setProfileOpen, userData }) => {
	const [value, setValue] = React.useState(0);

	return (
		<Drawer
			value={value}
			setValue={setValue}
			open={open}
			setDrawerOpen={setProfileOpen}
			tabLabels={PROFILE_TABS_LABELS}
		>
			{value === 0 ? <UpdateProfile setProfileOpen={setProfileOpen} userData={userData} /> : <ChangePassword />}
		</Drawer>
	);
};

export default Profile;
