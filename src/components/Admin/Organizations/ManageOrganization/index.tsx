import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Chip, InputAdornment, List, ListItem, TextField, Typography } from '@material-ui/core';
import { SearchIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';

export const ManageOrganization: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='manage-org-area'>
			{/* Remove the above box when this component bind under org Tab */}
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='admin-tabpanel-head-left'>
						<Typography variant='h2'>Manage Organizations</Typography>
					</Box>
					<Box className='admin-tabpanel-head-right'>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder={t('searchPeople')}
								fullWidth
								//value={searchValue}
								//onChange={(e) => handleChange(e)}
								//onKeyDown={(e) => searchClicked(e)}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='org-col1'>
							<Typography
								variant='body2'
								className={'sort-title asc'}
								//onClick={(e) => sortUserList(e, 'firstName')}
								id={'sort-name'}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('teamNameLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='org-col2'>
							<Typography
								variant='body2'
								className={'sort-title asc'}
								//onClick={(e) => sortUserList(e, 'firstName')}
								id={'sort-name'}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('teamLeaderLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='org-col3'>
							<Typography
								variant='body2'
								className={'sort-title asc'}
								//onClick={(e) => sortUserList(e, 'firstName')}
								id={'sort-name'}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('parentTeamNameLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='org-col4'>
							<Typography
								variant='body2'
								className={'sort-title asc'}
								//onClick={(e) => sortUserList(e, 'firstName')}
								id={'sort-name'}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('noOfMembersLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='org-col5'>
							<Typography
								variant='body2'
								className={'sort-title asc'}
								//onClick={(e) => sortUserList(e, 'firstName')}
								id={'sort-name'}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('createOnLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='org-col6'>
							<Typography
								variant='body2'
								className={'sort-title asc'}
								//onClick={(e) => sortUserList(e, 'firstName')}
								id={'sort-name'}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('lastModifiedLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
					</List>
				</Box>
				<Box className='org-listing-area'>
					<Box className='org-listing-content'>
						<List component='ul'>
							<ListItem className='org-col1'>
								<Box className='org-team-col'>
									<Box className='team-row'>
										<Box className='org-team-item'>
											<Chip className='org-team-chip' avatar={<Avatar>UO</Avatar>} label={'Unlock OKR'} />
										</Box>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='org-col2'></ListItem>
							<ListItem className='org-col3'></ListItem>
							<ListItem className='org-col4'></ListItem>
							<ListItem className='org-col5'></ListItem>
							<ListItem className='org-col6'></ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
