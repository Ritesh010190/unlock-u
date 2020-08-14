import React from 'react';
import Drawer from '../Drawer';
import { PROFILE_TABS_LABELS } from '../../config/constant';
import './styles.scss';

const Profile = ({ open, setProfileOpen }) => {
	const [value, setValue] = React.useState(0);

	return (
		<Drawer
			value={value}
			setValue={setValue}
			open={open}
			setProfileOpen={setProfileOpen}
			tabLabels={PROFILE_TABS_LABELS}
		>
			{value === 0 ? <p>Update profile tab</p> : <p>Change password tab</p>}
		</Drawer>
	);
};

export default Profile;
