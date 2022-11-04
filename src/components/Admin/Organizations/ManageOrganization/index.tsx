import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Chip, InputAdornment, List, ListItem, TextField, Tooltip, Typography } from '@material-ui/core';
import { SearchIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/manageOrganization.scss';
import { getManageOrgList } from '../../../../action/organization';
import { useDispatch, useSelector } from 'react-redux';
import { TeamColumn } from './TeamColumn';
import { getMonthDateYear, getRandomBackgroundColor, getRandomColor, getUserName } from '../../../../config/utils';

export const ManageOrganization: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [pageIndex, setPageIndex] = useState<number>(1);
	const [pageSize, setPageSize] = useState<number>(10);
	const [sortOrder, setSortOrder] = useState<string>('ASC');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<any>(['']);
	const [organizationListDetail, setOrganizationListDetail] = useState<any>(['']);
	const [organizationBox, setOrganizationBox] = useState<any>({});

	/**
	 * Used hooks to dispatch action and et data from redux state
	 */
	const dispatch = useDispatch();
	const { manageOrgSuccess, manageOrgResult, manageOrgPending } = useSelector(
		(state: any) => state.organizationReducer
	);
	/**
	 * initial state of payload
	 */
	const payload = {
		pageIndex: pageIndex,
		pageSize: pageSize,
		sortingText: sortingColumn,
		order: sortOrder,
		finder: searchTextArray,
	};
	/**
	 * Fetch org list
	 */
	const fetchOrgList = (payload: any) => {
		dispatch(getManageOrgList(payload));
	};
	const teamBox = Object.keys(organizationBox);

	useEffect(() => {
		fetchOrgList(payload);
	}, []);

	useEffect(() => {
		if (manageOrgSuccess) {
			setOrganizationListDetail(manageOrgResult.records.organizationListDetailResponse);
			setOrganizationBox(manageOrgResult.records.organizationBoxResponse);
		} else {
			setOrganizationBox({});
			setOrganizationListDetail([]);
		}
	}, [manageOrgSuccess]);

	//console.log('test', manageOrgResult);
	return (
		<Box className='manage-org-area'>
			{/* Remove the above box when this component bind under org Tab */}
			<Box className='admin-tabpanel-inner'>
				{organizationListDetail && organizationListDetail.length && teamBox && teamBox.length ? (
					<TeamColumn {...props} organizationBox={organizationBox} />
				) : (
					<></>
				)}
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
				{organizationListDetail && organizationListDetail.length ? (
					<>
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
							{organizationListDetail.map((item: any) => (
								<Box className='org-listing-content' key={item?.teamId}>
									<List component='ul'>
										<ListItem className='org-col1'>
											<Box className='org-team-col'>
												<Box className='team-row'>
													<Box className='org-team-item'>
														<Chip
															style={{
																backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																color: getRandomBackgroundColor(item?.colorcode),
															}}
															className='org-team-chip'
															avatar={
																item?.logoImagePath ? (
																	<Avatar className='avatar-default' alt={item?.teamName} src={item?.logoImagePath} />
																) : (
																	<Avatar
																		style={{
																			backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																			color: getRandomBackgroundColor(item?.colorcode),
																		}}
																		src={item?.logoImagePath}
																	>
																		{getUserName({
																			firstName: '',
																			lastName: '',
																			fullName: item?.teamName,
																		})}
																	</Avatar>
																)
															}
															label={
																item?.teamName?.length > 15 ? (
																	<Tooltip title={item?.teamName} arrow>
																		<span>{item?.teamName.substring(0, 15)}...</span>
																	</Tooltip>
																) : (
																	item?.teamName
																)
															}
														/>
													</Box>
												</Box>
											</Box>
										</ListItem>
										<ListItem className='org-col2'>
											{item?.teamHeadResponse && item?.teamHeadResponse.firstName ? (
												<Box className='org-user-info'>
													<Box className='org-user-img'>
														{item &&
														item?.teamHeadResponse?.imagePath &&
														item?.teamHeadResponse?.imagePath.trim() !== '' ? (
															<Avatar src={item?.teamHeadResponse?.imagePath} />
														) : item && item?.teamHeadResponse?.firstName ? (
															<Avatar>
																{getUserName({
																	firstName: '',
																	lastName: '',
																	fullName: item?.teamName,
																})}
															</Avatar>
														) : (
															<Avatar></Avatar>
														)}
													</Box>
													<Box className='org-user-info-details'>
														<Typography>
															{item?.teamHeadResponse?.firstName} {item?.teamHeadResponse?.lastName}
														</Typography>
														<Typography variant='subtitle2'>{item?.teamHeadResponse?.designation}</Typography>
														<Typography className='subtitle3'>{item?.teamHeadResponse?.emailId}</Typography>
													</Box>
												</Box>
											) : (
												<></>
											)}
										</ListItem>
										<ListItem className='org-col3'>
											{item?.parentTeamResponse && item?.parentTeamResponse.teamName ? (
												<Box className='org-team-col'>
													<Box className='team-row'>
														<Box className='org-team-item'>
															<Chip
																style={{
																	backgroundColor: getRandomBackgroundColor(
																		item?.parentTeamResponse?.backGroundColorCode
																	),
																	color: getRandomBackgroundColor(item?.parentTeamResponse?.colorcode),
																}}
																className='org-team-chip'
																avatar={
																	item?.parentTeamResponse?.logoImagePath ? (
																		<Avatar
																			className='avatar-default'
																			alt={item?.parentTeamResponse?.teamName}
																			src={item?.parentTeamResponse?.logoImagePath}
																		/>
																	) : (
																		<Avatar
																			style={{
																				backgroundColor: getRandomBackgroundColor(
																					item?.parentTeamResponse?.backGroundColorCode
																				),
																				color: getRandomBackgroundColor(item?.parentTeamResponse?.colorcode),
																			}}
																			src={item?.parentTeamResponse?.logoImagePath}
																		>
																			{getUserName({
																				firstName: '',
																				lastName: '',
																				fullName: item?.parentTeamResponse?.teamName,
																			})}
																		</Avatar>
																	)
																}
																label={
																	item?.parentTeamResponse?.teamName?.length > 15 ? (
																		<>
																			<Tooltip title={item?.parentTeamResponse?.teamName} arrow>
																				<span>{item?.parentTeamResponse?.teamName.substring(0, 15)}...</span>
																			</Tooltip>
																		</>
																	) : (
																		item?.parentTeamResponse?.teamName
																	)
																}
															/>
														</Box>
													</Box>
												</Box>
											) : (
												<></>
											)}
										</ListItem>
										<ListItem className='org-col4'>
											<Typography variant='h4'>{item?.employeeCount === 0 ? '-' : item?.employeeCount}</Typography>
										</ListItem>
										<ListItem className='org-col5'>
											<Box className='created-on'>
												<Typography variant='h4'>{getMonthDateYear(item?.createdOn)}</Typography>
												<Typography variant='subtitle2'>{`By: ${item?.createdByName}`}</Typography>
											</Box>
										</ListItem>
										<ListItem className='org-col6'>
											<Box className='last-modified'>
												<Typography variant='h4'>{getMonthDateYear(item?.updatedOn)}</Typography>
												<Typography variant='subtitle2'>{`By: ${item?.updatedByName}`}</Typography>
											</Box>
										</ListItem>
									</List>
								</Box>
							))}
						</Box>
					</>
				) : manageOrgPending ? (
					<>
						<Box className='loading-txt-center'>
							<Typography>{t('loading')}</Typography>
						</Box>
					</>
				) : (
					<Typography>Not Found</Typography>
				)}
			</Box>
		</Box>
	);
};
