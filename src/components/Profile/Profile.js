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

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	return (
		<Drawer open={open} anchor='right' className='okr-drawer' onClose={() => setProfileOpen(false)}>
			<IconButton className='drawer-close-btn' onClick={() => setProfileOpen(false)}>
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
					<UpdateProfile {...userDetail} setProfileOpen={setProfileOpen} userData={userData} />
				) : (
					<ChangePassword setProfileOpen={setProfileOpen} />
				)}
			</Paper>
		</Drawer>
	);
};

Profile.defaultProps = {
	anchor: 'right',
};

Profile.propTypes = {
	anchor: PropTypes.string,
	open: PropTypes.bool.isRequired,
	setProfileOpen: PropTypes.func.isRequired,
	tabLabels: PropTypes.arrayOf(PropTypes.string).isRequired,
	children: PropTypes.node.isRequired,
	value: PropTypes.number.isRequired,
	setValue: PropTypes.func.isRequired,
};

export default Profile;
