import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Chip, InputAdornment, List, ListItem, TextField, Typography } from '@material-ui/core';
import { SearchIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/manageOrganization.scss';
import { getManageOrgList } from '../../../../action/organization';
import { useDispatch, useSelector } from 'react-redux';
import { TeamColumn } from './TeamColumn';

export const ManageOrganization: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [pageIndex, setPageIndex] = useState<number>(0);
	const [pageSize, setPageSize] = useState<number>(10);
	const [sortOrder, setSortOrder] = useState<string>('ASC');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<any>(['']);
	/**
	 * Used hooks to dispatch action and et data from redux state
	 */
	const dispatch = useDispatch();
	const { manageOrgSuccess, manageOrgResult, manageOrgPending } = useSelector(
		(state: any) => state.organizationReducer
	);
	/**
	 * intial state of payload
	 */
	 const payload = {
		pageIndex: pageIndex,
		pageSize: pageSize,
		sortingText: sortingColumn,
		order: sortOrder,
		finder: searchTextArray,
	};

	useEffect(() => {
		//if (props.manageOrgSuccess) {
		//props.getManageOrgList(payload);
		dispatch(getManageOrgList(payload));
		//}
	}, []);

	console.log('test', manageOrgSuccess, manageOrgResult, manageOrgPending);
	return (
		<Box className='manage-org-area'>
			{/* Remove the above box when this component bind under org Tab */}
			<Box className='admin-tabpanel-inner'>
				<TeamColumn {...props} />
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
											<Chip className='org-team-chip' avatar={<Avatar>LM</Avatar>} label={'Leave Management System'} />
										</Box>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='org-col2'>
								<Box className='org-user-info'>
									<Box className='org-user-img'>
										<Avatar>TL</Avatar>
									</Box>
									<Box className='org-user-info-details'>
										<Typography>Tobias Lindner</Typography>
										<Typography variant='subtitle2'>Job title</Typography>
										<Typography className='subtitle3'>email.adress@domainname.com</Typography>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='org-col3'>
								<Box className='org-team-col'>
									<Box className='team-row'>
										<Box className='org-team-item'>
											<Chip className='org-team-chip' avatar={<Avatar>DS</Avatar>} label={'Design Studio'} />
										</Box>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='org-col4'>
								<Typography variant='h4'>15</Typography>
							</ListItem>
							<ListItem className='org-col5'>
								<Box className='created-on'>
									<Typography variant='h4'>May 6, 2022</Typography>
									<Typography variant='subtitle2'>By: Annie Bailey</Typography>
								</Box>
							</ListItem>
							<ListItem className='org-col6'>
								<Box className='last-modified'>
									<Typography variant='h4'>Oct 5, 2022</Typography>
									<Typography variant='subtitle2'>By: Juan Gilbert</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='org-listing-content'>
						<List component='ul'>
							<ListItem className='org-col1'>
								<Box className='org-team-col'>
									<Box className='team-row'>
										<Box className='org-team-item'>
											<Chip className='org-team-chip' avatar={<Avatar>PI</Avatar>} label={'Product Ideations'} />
										</Box>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='org-col2'>
								<Box className='org-user-info'>
									<Box className='org-user-img'>
										<Avatar>MN</Avatar>
									</Box>
									<Box className='org-user-info-details'>
										<Typography>Manfred Nink</Typography>
										<Typography variant='subtitle2'>Job title</Typography>
										<Typography className='subtitle3'>email.adress@domainname.com</Typography>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='org-col3'>
								<Box className='org-team-col'>
									<Box className='team-row'>
										<Box className='org-team-item'>
											<Chip className='org-team-chip' avatar={<Avatar>SD</Avatar>} label={'Sales & Demo Process'} />
										</Box>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='org-col4'>
								<Typography variant='h4'>22</Typography>
							</ListItem>
							<ListItem className='org-col5'>
								<Box className='created-on'>
									<Typography variant='h4'>Feb 25, 2022</Typography>
									<Typography variant='subtitle2'>By: Crystal Logan</Typography>
								</Box>
							</ListItem>
							<ListItem className='org-col6'>
								<Box className='last-modified'>
									<Typography variant='h4'>Oct 5, 2022</Typography>
									<Typography variant='subtitle2'>By: Loretta Jackson</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
