import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Chip, InputAdornment, List, ListItem, TextField, Tooltip, Typography } from '@material-ui/core';
import { CrossIcon, SearchIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/manageOrganization.scss';
import { getManageOrgList } from '../../../../action/organization';
import { useDispatch, useSelector } from 'react-redux';
import { TeamColumn } from './TeamColumn';
import { UserSearchListPopover } from '../../CommonComponent/UserSearchListPopover';
import { OKRButton } from '../../../Common/OKRButton';

export const ManageOrganization: React.FC<any> = (props: any) => {
	const { isOnHoverVisible = true } = props;
	const { t } = useTranslation();
	const [pageIndex, setPageIndex] = useState<number>(1);
	const [pageSize, setPageSize] = useState<number>(10);
	const [sortOrder, setSortOrder] = useState<string>('ASC');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<any>([]);
	const [organizationListDetail, setOrganizationListDetail] = useState<any>(['']);
	const [organizationBox, setOrganizationBox] = useState<any>({});
	const [searchValue, setSearchValue] = useState('');
	const [anchorElUserSearch, setAnchorElUserSearch] = useState(null);
	const [openUserSearch, setOpenUserSearch] = useState<any>(false);
	const handleUserOpen = (event: any) => {
		setAnchorElUserSearch(event.currentTarget);
		setOpenUserSearch(true);
	};
	const handleUserClose = () => {
		setOpenUserSearch(false);
		setAnchorElUserSearch(null);
	};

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

	const handleSearchOrg = (e: any) => {
		setSearchValue(e.target.value);
	};

	const searchClicked = (e: any) => {
		if (e.key === 'Enter') {
			if (e.target.value && e.target.value.trim() !== '') {
				handleOrgSearch(e.target.value);
			}
			setSearchValue('');
		}
	};

	const handleOrgSearch = (value: any) => {
		setPageIndex(1);
		const updatedValue: any = [...searchTextArray, value];
		setSearchTextArray(updatedValue);
		let payload = {
			pageIndex: 1,
			pageSize: pageSize,
			sortingText: '',
			order: '',
			finder: updatedValue,
		};
		fetchOrgList(payload);
	};

	const clearSearch = (searchText: any) => {
		if (searchText === 'all') {
			setPageIndex(1);
			setSearchTextArray([]);
			let payload = {
				pageIndex: 1,
				pageSize: pageSize,
				sortingText: '',
				order: '',
				finder: [],
			};
			fetchOrgList(payload);
		} else {
			const newArray = searchTextArray.filter((item: any) => item !== searchText);
			setPageIndex(1);
			setSearchTextArray(newArray);
			let payload = {
				pageIndex: 1,
				pageSize: pageSize,
				sortingText: '',
				order: '',
				finder: newArray,
			};
			fetchOrgList(payload);
		}
	};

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
								value={searchValue}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
								onChange={(e) => handleSearchOrg(e)}
								onKeyDown={(e) => searchClicked(e)}
							/>

							{searchTextArray && searchTextArray.length > 0 && (
								<Box className='user-search-chip'>
									<List>
										{searchTextArray.map((user: any, idx: number) => {
											if (idx < 3)
												return (
													<ListItem key={`user${user}${idx}`} id={`user-chip-${user}${idx}`}>
														{user.length > 20 ? (
															<Tooltip title={user} arrow>
																<Chip
																	label={user.substring(0, 20) + '...'}
																	onDelete={(e) => clearSearch(user)}
																	deleteIcon={
																		<span>
																			<CrossIcon />
																		</span>
																	}
																/>
															</Tooltip>
														) : (
															<Chip
																label={user}
																onDelete={(e) => clearSearch(user)}
																deleteIcon={
																	<span>
																		<CrossIcon />
																	</span>
																}
															/>
														)}
													</ListItem>
												);
										})}
										{searchTextArray && searchTextArray.length > 3 && (
											<>
												<ListItem
													className='search-more'
													id='src-more'
													aria-owns={openUserSearch ? 'mouse-over-popover' : undefined}
													aria-haspopup='true'
													onMouseOver={isOnHoverVisible && handleUserOpen}
													onMouseLeave={isOnHoverVisible && handleUserClose}
												>
													<Typography>{searchTextArray.length - 3}+</Typography>
													<UserSearchListPopover
														{...props}
														open={openUserSearch}
														setOpen={setOpenUserSearch}
														anchorEl={anchorElUserSearch}
														setAnchorEl={setAnchorElUserSearch}
														searchTextArray={searchTextArray}
														clearSearch={clearSearch}
													/>
												</ListItem>
												<ListItem className='clear-all'>
													<OKRButton
														className='btn-link'
														id='clear-all'
														handleClick={() => clearSearch('all')}
														text={'Clear All'}
													></OKRButton>
												</ListItem>
											</>
										)}
									</List>
								</Box>
							)}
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
														<Chip className='org-team-chip' avatar={<Avatar>LM</Avatar>} label={item?.teamName} />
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
													<Typography>
														{item?.teamHeadResponse?.firstName} {item?.teamHeadResponse?.lastName}
													</Typography>
													<Typography variant='subtitle2'>{item?.teamHeadResponse?.designation}</Typography>
													<Typography className='subtitle3'>{item?.teamHeadResponse?.emailId}</Typography>
												</Box>
											</Box>
										</ListItem>
										<ListItem className='org-col3'>
											<Box className='org-team-col'>
												<Box className='team-row'>
													<Box className='org-team-item'>
														<Chip
															className='org-team-chip'
															avatar={<Avatar>DS</Avatar>}
															label={item?.parentTeamResponse?.teamName}
														/>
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
