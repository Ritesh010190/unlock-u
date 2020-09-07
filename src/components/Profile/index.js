import React from 'react';
import PropTypes from 'prop-types';
import { IconButton, Drawer, Paper, Tab, Tabs } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import { getLocalStorageItem } from '../../services/StorageService';
import ChangePassword from './ChangePassword';
import UpdateProfile from './UpdateProfile';
import { PROFILE_TABS_LABELS } from '../../config/constant';
import './styles.scss';

const Profile = ({ open, setProfileOpen, userData }) => {
	const [value, setValue] = React.useState(0);

	const profileDetail = JSON.parse(getLocalStorageItem('profileDetail'));
	return (
		<Drawer open={open} anchor='right' className='okr-drawer' onClose={() => setProfileOpen(false)}>
			<IconButton className='profile-close-button drawer-close-btn' onClick={() => setProfileOpen(false)}>
				<RightArrowIcon />
			</IconButton>
			<Paper>
				<Tabs
					value={value}
					onChange={(e, value) => setValue(value)}
					TabIndicatorProps={{ style: { background: '#39A3FA' } }}
					textColor='primary'
					className='drawer-tabs'
					centered
				>
					{PROFILE_TABS_LABELS.map((label) => (
						<Tab label={label} />
					))}
				</Tabs>
			</Paper>
			<div className='asd'></div>
			<Paper className='drawer-content'>
				{value === 0 ? (
					<UpdateProfile {...profileDetail} setProfileOpen={setProfileOpen} userData={userData} />
				) : (
					<ChangePassword setProfileOpen={setProfileOpen} />
				)}
			</Paper>
		</Drawer>
	);
};

Profile.propTypes = {
	open: PropTypes.bool.isRequired,
	setProfileOpen: PropTypes.func.isRequired,
};

export default Profile;
