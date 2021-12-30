import { Avatar, Box, Chip, InputAdornment, List, ListItem, TextField, Typography } from '@material-ui/core';
import React from 'react';
import { OKRButton } from '../../Common/OKRButton';
import '../styles/manageUserDrawer.scss';
import { AddIconSvg, CrossIcon, SortingIcon, SearchIcon } from '../svg/CommonSvgIcon';

export const ManageUserDrawerForm: React.FC<any> = (props) => {
	const { t } = props;
	return (
		<Box className='manage-user-drawer'>
			{/** if no record <NoRecord /> **/}
			<Box className='drawer-input-field add-user-field'>
				<OKRButton className='add-btn2' icon={<AddIconSvg />} color='primary' />
				<Typography variant='subtitle1'>
					<em>{t('addUserLabel')}</em>
				</Typography>
			</Box>
			<Box className='drawer-input-field drawer-user-search-field'>
				<TextField
					className='user-search-field'
					placeholder={'Search User'}
					fullWidth
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<SearchIcon />
							</InputAdornment>
						),
					}}
				/>
			</Box>
			<Box className='users-listing users-listing-three-col'>
				<Box className='userCount'>
					<Typography variant='subtitle2'>{`(8 ${t('users')})`}</Typography>
				</Box>
				<Box className='users-list-head'>
					<List component='ul' disablePadding>
						<ListItem className='user-col1'>
							<Typography variant='subtitle2' className={'sortTitle'}>
								<span className={`sortable-label`}>
									<span className='txt-wrap'>
										{t('nameLabel')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col2'>
							<Typography variant='subtitle2' className={'sortTitle'}>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>{t('emailLabel')}</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col3'>
							<Typography variant='subtitle2' className={'sortTitle'}>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>{t('roleLabel')}</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col4'></ListItem>
					</List>
				</Box>
				<Box className='users-list-content'>
					<Box className='users-list-row' key={23}>
						<List component='ul' disablePadding>
							<ListItem className='user-col1'>
								<Avatar className='avatar-default' key={`user-icon-`} src={''}>
									FB
								</Avatar>
								<Box className='user-info'>
									<Typography variant='h4'>label</Typography>
									<Typography variant='subtitle2'>designation</Typography>
								</Box>
							</ListItem>
							<ListItem className='user-col2'>
								<Typography variant='h4'>emailId</Typography>
							</ListItem>
							<ListItem className='user-col3'>
								<Box className='chip-group'>
									<Chip className='chip' label={'Admin'} />
								</Box>
							</ListItem>
							<ListItem className='user-col4'>
								<OKRButton icon={<CrossIcon />} className={'btn-cross'} />
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
