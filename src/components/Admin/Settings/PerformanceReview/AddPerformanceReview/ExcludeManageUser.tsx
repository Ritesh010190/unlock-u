import React, { Fragment, useState } from 'react';
import { Avatar, Box, InputAdornment, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SearchIcon } from '../../../../../config/svg/CommonSvg';
import { CrossIcon, SortingIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { NoRecord } from '../../../CommonComponent/NoRecord';

export const ExcludeManageUser: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='manage-user-drawer '>
			<Fragment>
				<Box className='drawer-input-field drawer-user-search-field'>
					<TextField
						className='user-search-field'
						id='user-src-field'
						placeholder={t('searchPeopleText')}
						fullWidth
						//onChange={}
						//value={}
						InputProps={{
							startAdornment: (
								<InputAdornment position='start'>
									<SearchIcon />
								</InputAdornment>
							),
						}}
					/>
				</Box>
				<Box className='users-listing'>
					<Box className='userCount'>
						<Typography variant='subtitle2'>{`(3 ${t('membersLabel')})`}</Typography>
					</Box>

					<Fragment>
						<Box className='okr-list-panel-head'>
							<List component='ul' disablePadding>
								<ListItem className='user-col1'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-name'
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>
												{t('nameLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='user-col2'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-email'
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{t('emailLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>
						<Box className='users-list-content'>
							<Fragment>
								<Box className='users-list-row' key={`selectedUser-empId}`} id={`selected-user-itemId}`}>
									<List component='ul' disablePadding>
										<ListItem className='user-col1'>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar className='avatar-default' key={`user-icon-empId`} src={''}>
														FN
													</Avatar>
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>Adekunle Fisayo</Typography>
													<Typography variant='subtitle2'>Software Tester</Typography>
												</Box>
											</Box>
										</ListItem>
										<ListItem className='user-col2'>
											<Typography variant='h4'>{'adekunle.fisayo@example.com'}</Typography>
											<OKRButton icon={<CrossIcon />} className={'btn-cross'}  />
										</ListItem>
									</List>
								</Box>
								<Box className='users-list-row' key={`selectedUser-empId}`} id={`selected-user-itemId}`}>
									<List component='ul' disablePadding>
										<ListItem className='user-col1'>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar className='avatar-default' key={`user-icon-empId`} src={''}>
														FN
													</Avatar>
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>Adekunle Fisayo</Typography>
													<Typography variant='subtitle2'>Software Tester</Typography>
												</Box>
											</Box>
										</ListItem>
										<ListItem className='user-col2'>
											<Typography variant='h4'>{'adekunle.fisayo@example.com'}</Typography>
											<OKRButton icon={<CrossIcon />} className={'btn-cross'}  />
										</ListItem>
									</List>
								</Box>
							</Fragment>
							<Box className='load-more-box'>
								<OKRButton id='load-more' className='btn-link' text={`${t('loadMore')}...`}></OKRButton>
							</Box>
						</Box>
					</Fragment>
				</Box>
				<NoRecord noRecordMessage={t('noExcludeMainHead')} subHead={t('noExcludeSubHead')} {...props} />
			</Fragment>
		</Box>
	);
};
