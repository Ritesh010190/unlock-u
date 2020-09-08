import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { IconButton, Drawer, Paper, Tab, Tabs } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import { getLocalStorageItem } from '../../services/StorageService';
import ChangePassword from './ChangePassword';
import UpdateProfile from './UpdateProfile';
import { PROFILE_TABS_LABELS } from '../../config/constant';
import '../../styles/profile.scss';
import LinearLoader from '../Common/Loader';

export default function Profile(props) {
	const { open, setProfileOpen, userData } = props;
	const [value, setValue] = useState(0);
	const [loader, setLoader] = useState(false);

	const profileDetail = JSON.parse(getLocalStorageItem('profileDetail'));
	return (
		<Drawer open={open} anchor='right' className='okr-drawer' onClose={() => setProfileOpen(false)}>
			<IconButton className='drawer-close-btn' onClick={() => setProfileOpen(false)}>
				<RightArrowIcon />
			</IconButton>

			{loader && <LinearLoader />}

			<div className='okr-drawer-area'>
				<div className='drawer-head'>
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
				</div>
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='okr-drawer-form-area'>
							{value === 0 ? (
								<UpdateProfile
									{...props}
									{...profileDetail}
									setProfileOpen={setProfileOpen}
									userData={userData}
									setLoader={setLoader}
								/>
							) : (
								<ChangePassword {...props} setProfileOpen={setProfileOpen} setLoader={setLoader} />
							)}
						</div>
					</div>
				</div>
			</div>
		</Drawer>
	);
}
