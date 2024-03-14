import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography, List, ListItem, Avatar, FormControlLabel, Checkbox, Chip } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../../Common/OKRButton';
import { DeleteIcon } from '../../../../../config/svg/CommonSvg';
import { SortingIcon, TickIcon } from '../../../../../config/svg/CommonSvgIcon';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../../../config/svg/formElementIcons';
import { Enums } from '../../../../../config/enums';
import { useSelector } from 'react-redux';

export const GoalCycleAssignUsersList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='assigned-users-list-area'>
				<Box className='title-head'>
					<Typography variant='h6'>{t('addedUsers')}(266)</Typography>
				</Box>
				<Box className='assigned-users-listing'>
					<Box className='okr-list-panel-head'>
						<List component='ul' disablePadding>
							<ListItem className='assigned-user-col1'>
								<FormControlLabel
									control={
										<Checkbox
											// checked={checkedAll}
											// onChange={(e) => handleAllChecked(e)}
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											indeterminateIcon={<UnCheckedIcon />}
											// indeterminate={
											// 	checkedUser &&
											// 	checkedUser.length > 0 &&
											// 	getSelectedUserLength() > 0 &&
											// 	localRoleList.length > getSelectedUserLength()
											// }
										/>
									}
									label=''
								/>
								<Typography variant='body2' className={`sort-title sort-title asc`} id='sort-name'>
									<span className='sortable-label'>
										<span className='txt-wrap'>
											{t('nameLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='assigned-user-col2'>
								<Typography variant='body2' className={`sort-title asc`}>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('emailLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='assigned-user-col3'>
								<Typography variant='body2' className={`sort-title asc`}>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('goleRole')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='assigned-user-col4'>
								<Typography variant='body2' className={`sort-title asc`}>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('doj')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
						</List>
					</Box>
					<Box className='assigned-users-list-content'>
						<List component='ul' disablePadding>
							<ListItem className='assigned-user-col1'>
								<FormControlLabel
									control={
										<Checkbox
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											indeterminateIcon={<UnCheckedIcon />}
										/>
									}
									label=''
								/>
								<Box className='user-info v-center'>
									<Box className='user-img'>
										<Avatar className='avatar-default'>PK</Avatar>
									</Box>

									<Box className='user-info-details'>
										<Typography variant='body1'>Puja Kumari</Typography>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='assigned-user-col2'>
								<Typography variant='body1'>ben.alexander@example.com</Typography>
							</ListItem>
							<ListItem className='assigned-user-col3'>
								<Typography>Business Analyst</Typography>
							</ListItem>
							<ListItem className='assigned-user-col4'>
								<Typography>Jan 25, 2013</Typography>
								{/* <OKRButton icon={<DeleteIcon />} className='editIcon' /> */}
							</ListItem>
						</List>
					</Box>
					<Box className='assigned-users-list-content'>
						<List component='ul' disablePadding>
							<ListItem className='assigned-user-col1'>
								<FormControlLabel
									control={
										<Checkbox
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											indeterminateIcon={<UnCheckedIcon />}
										/>
									}
									label=''
								/>
								<Box className='user-info v-center'>
									<Box className='user-img'>
										<Avatar className='avatar-default'>PK</Avatar>
									</Box>

									<Box className='user-info-details'>
										<Typography variant='body1'>Puja Kumari</Typography>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='assigned-user-col2'>
								<Typography variant='body1'>ben.alexander@example.com</Typography>
							</ListItem>
							<ListItem className='assigned-user-col3'>
								<Typography>Business Analyst</Typography>
							</ListItem>
							<ListItem className='assigned-user-col4'>
								<Typography>Jan 25, 2013</Typography>
								{/* <OKRButton icon={<DeleteIcon />} className='editIcon' /> */}
							</ListItem>
						</List>
					</Box>
				</Box>
				{/* {localRoleList && localRoleList?.length === 0 ? (
					<Box className='user-no-record'>
						<Typography variant='h2'>{t('mainNoRecord')}</Typography>
						<Typography variant='body1'>{t('subNoRecord')}</Typography>
						<AnimatedIcon className='' width='260' type='image/svg+xml' alt='UserImage' imagePath={NouserImg} />
					</Box>
				) : (
					<></>
				)} */}
				<Box className='bulk-user-edit-bar'>
					<Box className='bulk-user-selected'>
						<Typography variant='body1'>
							<TickIcon />
							{t('selectedLabel')}
						</Typography>
					</Box>
					<Box className='bulk-user-action'>
						<List component='ul' disablePadding>
							<ListItem>
								<OKRButton icon={<DeleteIcon />} title={t('delete')} className='action-btn'></OKRButton>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</>
	);
};
