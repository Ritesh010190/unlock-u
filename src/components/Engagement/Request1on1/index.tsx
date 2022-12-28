import React, { useState, useEffect } from 'react';
import {
	Box,
	InputAdornment,
	List,
	ListItem,
	TextField,
	Typography,
	TablePagination,
	Tooltip,
	Chip,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg, SearchIcon, DraftIcon } from '../../../config/svg/CommonSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import '../../../styles/pages/engagement/one-on-one.scss';
import { FilterBox } from './FilterBox';
import { CrossIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { MeetingList } from './MeetingList';
import LinearLoader from '../../Common/Loader';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { RequestOneOnOneForm } from './RequestOneOnOneForm';
import { useDispatch, useSelector } from 'react-redux';
import { getOneOnOneList, getOneOnOneListDirect } from '../../../action/oneOnOneRequest';
import { Enums } from '../../../config/enums';
import { UserSearchListPopover } from '../../Common/UserSearchListPopover';
import { getLocalStorageItem } from '../../../services/StorageService';
import { formatOneOnOneRequestDate, getUserDetails } from '../../../config/utils';

export const Request1on1 = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser') || '') : null;
	const userDetail = getUserDetails();

	const { oneOnOneRequestList, oneOnOneRequestListError, oneOnOneRequestListPending } = useSelector(
		(state: any) => state.oneOnOneRequestReducer
	);
	// console.log('Request1on1 ===>', oneOnOneRequestList, oneOnOneRequestListError, oneOnOneRequestListPending);

	const [loader, setLoader] = useState<boolean>(false);
	const [requestOneOnOneDrawer, setRequestOneOnOneDrawer] = useState<any>({ open: false, type: '' });

	const staticData = {
		requestId: 0,
		requestedTo: 0,
		onetoOneRemark: '',
		oneToOneTitle: '',
		isQuickLaunch: false,
		selectedUser: [],
	};
	const staticErrorObject = {
		error: '',
		helperText: '',
		type: '',
	};

	const [formData, setFormData] = useState<any>(staticData);
	const [formDataUpdated, setFormDataUpdated] = useState<any>(false);
	const [isFormEdited, setIsFormEdited] = useState<any>(false);
	const [oneToOneTitleError, setOneToOneTitleError] = useState<any>(staticErrorObject);
	const [oneToOneUserError, setOneToOneUserError] = useState<any>(staticErrorObject);

	const [oneOnOneList, setOneOnOneList] = useState<any>([]); // this will be null
	const [totalUser, setTotalUser] = useState(0);
	const [pageIndex, setPageIndex] = useState<any>(0);
	const [pageSize, setPageSize] = useState<any>(Enums.TEN);
	const [sortOrder, setSortOrder] = useState<string>('asc');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<any>([]);
	const [searchValue, setSearchValue] = useState('');
	const [openUserSearch, setOpenUserSearch] = useState<any>(false);
	const [anchorElUserSearch, setAnchorElUserSearch] = useState(null);

	useEffect(() => {
		// if (checkSupportPermissionType(supportModulePerform)) {}
		setLoader(true);
		setPageIndex(1);
		genericRequestOneOnOneGetCall(1, sortingColumn, sortOrder, searchTextArray, pageSize);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const genericRequestOneOnOneGetCall = (
		pgIndex: number,
		sortColumnVal: string,
		sortOrderVal: string,
		searchTextArrayVal: any,
		pageSizeVal: number
	) => {
		console.log('Request1on1 ==> currentUser ===>', currentUser);
		console.log('Request1on1 ==> userDetail ===>', userDetail);
		getOneOnOneRequestListDetails({
			pageIndex: pgIndex || 1,
			sortingText: sortColumnVal || sortingColumn,
			order: sortOrderVal || sortOrder,
			finder: searchTextArrayVal || searchTextArray,
			pageSize: pageSizeVal || pageSize,
			employeeId: 0, // userDetail?.employeeId
			startDate: formatOneOnOneRequestDate(new Date()),
			endDate: formatOneOnOneRequestDate(new Date()),
			status: 0, // 0 for All, 1 for completed and 2 for not completed
		});
	};
	const getOneOnOneRequestListDetails = async (requestPayload: any) => {
		try {
			const response: any = await dispatch(getOneOnOneListDirect(requestPayload));
			if (response) {
				if (response && response.data && response.data.status === 200) {
					const { entity } = response.data;
					if (entity) {
						const { oneToOneDetails } = entity || {};
						if (oneToOneDetails && oneToOneDetails.length) {
							const updatedData = oneToOneDetails;
							setOneOnOneList(updatedData);
							setTotalUser(entity && entity.totalRecords);
						} else {
							setOneOnOneList([]);
						}
					} else {
						setOneOnOneList([]);
					}
					setLoader(false);
				} else {
					setLoader(false);
					setOneOnOneList([]);
				}
			}
		} catch (e) {
			setLoader(false);
			console.error(e);
		}
	};
	const sortUserList = (e: any, column: any) => {
		let newSortOrder = 'desc';
		if (column === sortingColumn) {
			setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
			newSortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
		} else {
			setSortOrder('desc');
		}
		setLoader(true);
		getOneOnOneRequestListDetails({
			pageIndex: 1,
			sortingText: column,
			order: newSortOrder,
			finder: searchTextArray,
			pageSize: pageSize,
		});
		setSortingColumn(column);
	};
	const handleChangePage = (event: any, newPage: number) => {
		newPage = newPage + 1;
		setPageIndex(newPage);
		setLoader(true);
		getOneOnOneRequestListDetails({
			pageIndex: newPage,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: searchTextArray,
			pageSize: pageSize,
		});
	};
	const handleChangeRowsPerPage = async (event: any) => {
		const pSize = event.target.value;
		setPageSize(pSize);
		setPageIndex(1);
		setLoader(true);
		getOneOnOneRequestListDetails({
			pageIndex: 1,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: searchTextArray,
			pageSize: pSize,
		});
	};
	const handleUserOpen = (event: any) => {
		setAnchorElUserSearch(event.currentTarget);
		setOpenUserSearch(true);
	};
	const handleUserClose = () => {
		setOpenUserSearch(false);
		setAnchorElUserSearch(null);
	};
	const handleChange = (e: any) => {
		setSearchValue(e.target.value);
	};
	const searchClicked = (e: any) => {
		if (e.key === 'Enter') {
			if (e.target.value && e.target.value.trim() !== '') {
				handleSearch(e.target.value);
			}
			setSearchValue('');
		}
	};
	const handleSearch = (value: any) => {
		const updatedValue: any = [...searchTextArray, value];
		setPageIndex(1);
		setSearchTextArray(updatedValue);
		setLoader(true);
		getOneOnOneRequestListDetails({
			pageIndex: 1,
			sortingText: '',
			order: '',
			finder: updatedValue,
			pageSize: pageSize,
		});
	};
	const clearSearch = (searchText: any) => {
		if (searchText === 'all') {
			setPageIndex(1);
			setSearchTextArray([]);
			setLoader(true);
			getOneOnOneRequestListDetails({
				pageIndex: 1,
				sortingText: '',
				order: '',
				finder: [],
				pageSize: pageSize,
			});
		} else {
			const newArray = searchTextArray.filter((item: any) => item !== searchText);
			setPageIndex(1);
			setSearchTextArray(newArray);
			setLoader(true);
			getOneOnOneRequestListDetails({
				pageIndex: 1,
				sortingText: '',
				order: '',
				finder: newArray,
				pageSize: pageSize,
			});
		}
	};
	const handleClickRequestOneOnOneCreate = (event: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Add' });
	};
	const handleDrawerClose = (event: any, type: string) => {
		if (type === 'save') {
			setOneToOneTitleError(staticErrorObject);
			setOneToOneUserError(staticErrorObject);
			handleSubmitOneOnOneRequest(type);
		} else if (type === 'launch') {
		} else {
			setRequestOneOnOneDrawer({ open: false, type: '' });
		}
	};
	const validateDetails = () => {
		if (!formData?.requestedTo) {
			setOneToOneUserError({
				error: true,
				helperText: t('selectEmployee'),
				type: 'requestedTo',
			});
			return false;
		}

		if (!formData?.oneToOneTitle) {
			setOneToOneTitleError({
				error: true,
				helperText: 'Please enter title',
				type: 'oneToOneTitle',
			});
			return false;
		} else {
			return true;
		}
	};
	const handleSubmitOneOnOneRequest = (type: string) => {
		if (validateDetails()) {
			const requestPayload = { ...formData };
			delete requestPayload?.selectedUser;
			delete requestPayload?.isError;
			console.log('RequestOneOnOneForm ===> ', requestPayload);
			// setRequestOneOnOneDrawer({ open: false, type: '' });
		}
	};

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Box className='eng-1on1-container'>
				<Box className='request-sub-head'>
					<Box className={'request-filter-box'}>
						<FilterBox
							icon={<RequestOneOnOneIcon2 />}
							mainHead={t('pendingMeeting')}
							description={t('pendingMeetingDes')}
							bgColor={'white-color'}
							{...props}
						/>
						<FilterBox
							icon={<RequestOneOnOneIcon2 />}
							mainHead={t('launchedMeeting')}
							description={t('launchedMeetingDes')}
							bgColor={'white-color'}
							{...props}
						/>
					</Box>
					{oneOnOneList && oneOnOneList.length > 0 ? (
						<OKRButton handleClick={handleClickRequestOneOnOneCreate} icon={<AddIconSvg />} className={'add-btn'} />
					) : (
						<></>
					)}
				</Box>
				{oneOnOneList && oneOnOneList.length > 0 ? (
					<Box className='request-meeting'>
						<Box className='col-left'>
							<Box className='meeting-head'>
								<Typography variant='h2'>{t('meetings')}</Typography>
								<Box className='user-list-pagination'>
									{totalUser ? (
										<TablePagination
											component='div'
											className='user-list-pagination'
											count={totalUser}
											page={pageIndex > 1 ? pageIndex - 1 : 0}
											onChangePage={handleChangePage}
											onPageChange={handleChangePage}
											rowsPerPage={pageSize}
											onChangeRowsPerPage={handleChangeRowsPerPage}
											SelectProps={{
												MenuProps: {
													PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
												},
											}}
										/>
									) : (
										<></>
									)}
								</Box>
								<Box className='user-search'>
									<TextField
										className='search-text-field'
										placeholder={t('searchPeople')}
										fullWidth
										value={searchValue}
										onChange={(e) => handleChange(e)}
										onKeyDown={(e) => searchClicked(e)}
										InputProps={{
											startAdornment: (
												<InputAdornment position='start'>
													<SearchIcon />
												</InputAdornment>
											),
										}}
									/>
									{searchTextArray && searchTextArray.length > 0 && (
										<Box className='user-search-chip'>
											<List>
												{searchTextArray.map((user: any, idx: any) => {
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
															onMouseOver={handleUserOpen}
															onMouseLeave={handleUserClose}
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
							{oneOnOneList && oneOnOneList.length > 0 ? (
								<MeetingList
									{...props}
									oneOnOneList={oneOnOneList}
									sortUserList={sortUserList}
									sortingColumn={sortingColumn}
									sortOrder={sortOrder}
								/>
							) : (
								<></>
							)}
						</Box>
						<Box className='col-right'>
							<Box className='team-member-list'></Box>
						</Box>
					</Box>
				) : (
					<></>
				)}
				{oneOnOneList && oneOnOneList.length === 0 ? (
					<Box className={`no-records-area`}>
						<Box className='no-record-message'>
							<Box className='create-align-link-area'>
								<Box className='no-record-head'>
									<Typography variant='h2'>{t('no1on1Yet')}</Typography>
									<Typography>{t('oneOnOneDes')}</Typography>
								</Box>
								<Box className='create-align-card create-new-obj-card'>
									<Box className='card-left'>
										<RequestOneOnOneIcon2 />
										<Box>
											<Typography variant='h2'>{t('requestOnetoOne')}</Typography>
											<Typography>{t('oneOnOneNoRecord')}</Typography>
										</Box>
									</Box>
									<Box className='card-right'>
										<OKRButton
											handleClick={handleClickRequestOneOnOneCreate}
											className='add-btn-white'
											id='one-on-one'
											icon={<AddIconSvg />}
										/>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				) : (
					<></>
				)}
			</Box>

			{requestOneOnOneDrawer && requestOneOnOneDrawer?.open && (
				<MainDrawer
					open={requestOneOnOneDrawer?.open}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('requestOnetoOne')}
					loader={loader}
					children={
						<Box className='drawer-inner-content'>
							<RequestOneOnOneForm
								{...props}
								formData={formData}
								setFormData={setFormData}
								formDataUpdated={formDataUpdated}
								setFormDataUpdated={setFormDataUpdated}
								setIsFormEdited={setIsFormEdited}
								oneToOneTitleError={oneToOneTitleError}
								oneToOneUserError={oneToOneUserError}
								isEdit={false}
								editableDetails={{}}
							/>
						</Box>
					}
					saveButtonText={t('saveBtn')}
					draftButtonText={'Launch'}
					draftButtonIcon={<DraftIcon />}
					rightCloseBtn={false}
					isSaveDraft={true}
					isSaveButtonVisible={true}
					isSaveButtonDisabled={loader}
					isDraftButtonDisabled={loader}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
					handleDraftButtonClick={(event: any) => handleDrawerClose(event, 'launch')}
				/>
			)}
		</>
	);
};
