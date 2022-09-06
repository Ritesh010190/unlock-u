import { Avatar, Box, Drawer, Link, List, ListItem, Typography } from '@material-ui/core';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ProfileIcon, SwitchUserIcon, UserProfileIcon } from '../../config/svg/CommonSvg';
import { LogoutIcon } from '../../config/svg/ProfileSvg';
import GlobalSearch from './GlobalSearch';

export const ProfileInfoDrawer: React.FC<any> = (props) => {
	const { open, handleClose } = props;
	const { t } = useTranslation();
	return (
		<Drawer
			className='profile-setting-drawer'
			anchor='right'
			open={open}
			onClose={handleClose}
			id='profile-setting-drawer'
		>
			<Box className='profile-inner-wrapper'>
				<Box className='user-account-info'>
					<Box className='user-info-wrap'>
						<Avatar id='profile-avatar' src={''} className='user-setting-avatar' alt={``}>
							NS
						</Avatar>
						<Typography>Natalie Smith</Typography>
						<Typography variant='h6'>Executive Vice President</Typography>
						<Typography variant='subtitle2' className='user-role-chip'>
							Coach
						</Typography>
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
