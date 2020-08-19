import React from 'react';
import { getLocalStorageItem } from '../../services/StorageService';
import Drawer from '../Drawer';
import ChangePassword from './ChangePassword';
import UpdateProfile from './UpdateProfile';
import { PROFILE_TABS_LABELS } from '../../config/constant';
import './styles.scss';

const Profile = ({ open, setProfileOpen, userData }) => {
	const [value, setValue] = React.useState(0);

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	return (
		<Drawer
			value={value}
			setValue={setValue}
			open={open}
			setDrawerOpen={setProfileOpen}
			tabLabels={PROFILE_TABS_LABELS}
		>
			{value === 0 ? (
				<UpdateProfile {...userDetail} setProfileOpen={setProfileOpen} userData={userData} />
			) : (
				<ChangePassword />
			)}
		</Drawer>
	);
};

export default Profile;
