import { Avatar, Box, Drawer, Link, List, ListItem, Typography } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ProfileIcon, SwitchUserIcon, UserProfileIcon } from '../../config/svg/CommonSvg';
import { LogoutIcon } from '../../config/svg/ProfileSvg';
import { getUserName } from '../../config/utils';
import GlobalSearch from './GlobalSearch';
import LinearLoader from './Loader';

export const ProfileInfoDrawer: React.FC<any> = (props) => {
	const { open, handleClose } = props;
	const { t } = useTranslation();
	const [loader, setLoader] = useState(false);
	const [profileDetail, setProfileDetail] = useState<any>({});
	console.log(props);
	useEffect(() => {
		if (open) {
			setLoader(true);
			props.getProfile('').then((response: any) => {
				if (response && response.data && response.data.entity) {
					setProfileDetail(response.data.entity);
					setLoader(false);
				}
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [open]);

	return (
		<Drawer
			className='profile-setting-drawer'
			anchor='right'
			open={open}
			onClose={handleClose}
			id='profile-setting-drawer'
		>
			<Box className='profile-inner-wrapper'>
				{loader && <LinearLoader />}
				<Box className='user-account-info'>
					<Box className='user-info-wrap'>
						<Avatar
							id='profile-avatar'
							src={profileDetail.imagePath ? profileDetail.imagePath : ''}
							className='user-setting-avatar'
							alt={`${profileDetail.firstName} ${profileDetail.lastName}`}
						>
							{profileDetail.imagePath
								? ''
								: getUserName({
										firstName: profileDetail?.firstName,
										lastName: profileDetail?.lastName,
										fullName: null,
								  })}
						</Avatar>
						<Typography>
							{profileDetail?.firstName} {profileDetail?.lastName}
						</Typography>
						<Typography variant='h6'>{profileDetail?.designation}</Typography>
						<Typography variant='subtitle2' className='user-role-chip'>
							{profileDetail?.role}
						</Typography>
						{/* <Avatar id='profile-avatar' src={''} className='user-setting-avatar' alt={``}>
							NS
						</Avatar>
						<Typography>Natalie Smith</Typography>
						<Typography variant='h6'>Executive Vice President</Typography>
						<Typography variant='subtitle2' className='user-role-chip'>
							Coach
						</Typography> */}
					</Box>
				</Box>
				<Box className='user-account-setting'>
					<Typography variant='h6' className='account-head'>
						{t('accountSettings')}
					</Typography>
					<List>
						<ListItem>
							<Box className='link-txt'>
								<SwitchUserIcon />
								<Typography>{t('switchUser')}</Typography>
							</Box>
							<GlobalSearch
								{...props}
								module={'profile'}
								customClass={'user-quick-search-type2'}
								placeHolderText={t('searchPeopleText')}
								customId={'profile-user-src'}
							/>
						</ListItem>
						<ListItem>
							<Box className='link-txt'>
								<UserProfileIcon />
								<Typography>{t('myProfile')}</Typography>
							</Box>
						</ListItem>
						<ListItem>
							<Box className='link-txt'>
								<LogoutIcon />
								<Typography>{t('logout')}</Typography>
							</Box>
						</ListItem>
					</List>
				</Box>
			</Box>
		</Drawer>
	);
};
