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
	Avatar,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg, SearchIcon, DraftIcon, MissionVisionIcon } from '../../../config/svg/CommonSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import '../../../styles/pages/engagement/one-on-one.scss';
import { FilterBox } from './FilterBox';
import { CrossIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { MeetingList } from './MeetingList';
import LinearLoader from '../../Common/Loader';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { RequestOneOnOneForm } from './RequestOneOnOneForm';
import { LaunchTemplate } from './LaunchTemplate';
import { useDispatch, useSelector } from 'react-redux';
import {
	createOneOneRequest,
	deleteOneOneRequest,
	getOneOnOneList,
	getOneOnOneListDirect,
	getOneOnOneTeamDetails,
	updateOneOneRequest,
} from '../../../action/oneOnOneRequest';
import { Enums } from '../../../config/enums';
import { UserSearchListPopover } from '../../Common/UserSearchListPopover';
import { getLocalStorageItem } from '../../../services/StorageService';
import { formatOneOnOneRequestDate, getUserDetails, getUserName } from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';
import { RequestColorIcon, ResendRequestColorIcon } from '../../../config/svg/AssessmentSvg';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { TeamListRightPanel } from './TeamListRightPanel';

export const Request1on1 = (props: any) => {
	const { selectedDateRange } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser') || '') : null;
	const userDetail = getUserDetails();
	// const { oneOnOneRequestList, oneOnOneRequestListError, oneOnOneRequestListPending } = useSelector(
	// 	(state: any) => state.oneOnOneRequestReducer
	// );
	// console.log('Request1on1 ===>', oneOnOneRequestList, oneOnOneRequestListError, oneOnOneRequestListPending);

	const [loader, setLoader] = useState<boolean>(false);
	const [requestOneOnOneDrawer, setRequestOneOnOneDrawer] = useState<any>({ open: false, type: '' });
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '', details: '' });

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

	const [filterBoxData, setFilterBoxData] = useState<any>({ completed: 0, notCompleted: 0 });
	const [formData, setFormData] = useState<any>(staticData);
	const [formDataUpdated, setFormDataUpdated] = useState<any>(false);
	const [isFormEdited, setIsFormEdited] = useState<any>(false);
	const [oneToOneTitleError, setOneToOneTitleError] = useState<any>(staticErrorObject);
	const [oneToOneUserError, setOneToOneUserError] = useState<any>(staticErrorObject);
	const [oneToOneTitleOnLaunchError, setOneToOneTitleLaunchError] = useState<any>(staticErrorObject);

	const [oneOnOneList, setOneOnOneList] = useState<any>(null);
	const [totalUser, setTotalUser] = useState(0);
	const [pageIndex, setPageIndex] = useState<any>(0);
	const [pageSize, setPageSize] = useState<any>(Enums.TEN);
	const [sortOrder, setSortOrder] = useState<string>('asc');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<any>([]);
	const [searchValue, setSearchValue] = useState('');
	const [openUserSearch, setOpenUserSearch] = useState<any>(false);
	const [anchorElUserSearch, setAnchorElUserSearch] = useState(null);
	const [openLaunchForm, setOpenLaunchForm] = useState<any>({ open: false, type: '', details: '' });

	useEffect(() => {
		// if (checkSupportPermissionType(supportModulePerform)) {}
		setLoader(true);
		setPageIndex(1);
		genericRequestOneOnOneGetCall(1, sortingColumn, sortOrder, searchTextArray, pageSize, 0);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedDateRange]);

	const genericRequestOneOnOneGetCall = (
		pgIndex: number,
		sortColumnVal: string,
		sortOrderVal: string,
		searchTextArrayVal: any,
		pageSizeVal: number,
		statusVal: number
	) => {
		const startDate = selectedDateRange?.start?._d || new Date();
		const endDate = selectedDateRange?.end?._d || new Date();
		getOneOnOneRequestListDetails({
			pageIndex: pgIndex || 1,
			sortingText: sortColumnVal || sortingColumn,
			order: sortOrderVal || sortOrder,
			finder: searchTextArrayVal || searchTextArray,
			pageSize: pageSizeVal || pageSize,
			employeeId: 0, // userDetail?.employeeId
			startDate: formatOneOnOneRequestDate(startDate),
			endDate: formatOneOnOneRequestDate(endDate),
			status: statusVal || 0, // 0 for All, 1 for completed and 2 for not completed
		});
	};
	const getOneOnOneRequestListDetails = async (requestPayload: any) => {
		try {
			const response: any = await dispatch(getOneOnOneListDirect(requestPayload));
			if (response) {
				if (response && response.data && response.data.status === 200) {
					const { entity } = response.data;
					if (entity) {
						const { oneToOneDetails, completedCount, notCompletedCount, totalRecords } = entity || {};
						if (oneToOneDetails && oneToOneDetails.length) {
							const updatedData = oneToOneDetails;
							setOneOnOneList(updatedData);
							setTotalUser(totalRecords || 0);
							setFilterBoxData({ completed: completedCount || 0, notCompleted: notCompletedCount || 0 });
							getTeamDetails();
						} else {
							setDefaultData();
						}
					} else {
						setDefaultData();
					}
					setLoader(false);
				} else {
					setLoader(false);
					setDefaultData();
				}
			}
		} catch (e) {
			setLoader(false);
			setDefaultData();
			console.error(e);
		}
	};
	const setDefaultData = () => {
		setOneOnOneList([]);
		setTotalUser(0);
		setFilterBoxData({ completed: 0, notCompleted: 0 });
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

		genericRequestOneOnOneGetCall(1, column, newSortOrder, searchTextArray, pageSize, 0);
		setSortingColumn(column);
	};
	const handleChangePage = (event: any, newPage: number) => {
		newPage = newPage + 1;
		setPageIndex(newPage);
		setLoader(true);

		genericRequestOneOnOneGetCall(newPage, sortingColumn, sortOrder, searchTextArray, pageSize, 0);
	};
	const handleChangeRowsPerPage = async (event: any) => {
		const pSize = event.target.value;
		setPageSize(pSize);
		setPageIndex(1);
		setLoader(true);
		genericRequestOneOnOneGetCall(1, sortingColumn, sortOrder, searchTextArray, pSize, 0);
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

		genericRequestOneOnOneGetCall(1, '', '', updatedValue, pageSize, 0);
	};
	const clearSearch = (searchText: any) => {
		if (searchText === 'all') {
			setPageIndex(1);
			setSearchTextArray([]);
			setLoader(true);

			genericRequestOneOnOneGetCall(1, '', '', [], pageSize, 0);
		} else {
			const newArray = searchTextArray.filter((item: any) => item !== searchText);
			setPageIndex(1);
			setSearchTextArray(newArray);
			setLoader(true);
			genericRequestOneOnOneGetCall(1, '', '', newArray, pageSize, 0);
		}
	};
	const handleClickRequestOneOnOneEdit = (event: any, record: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Edit', details: record });
	};
	const handleClickRequestOneOnOneCreate = (event: any) => {
		setFormData(staticData);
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
		if (requestOneOnOneDrawer?.type !== 'Edit') {
			if (!formData?.requestedTo) {
				setOneToOneUserError({
					error: true,
					helperText: t('selectEmployee'),
					type: 'requestedTo',
				});
				return false;
			}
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
	const handleSubmitOneOnOneRequest = async (type: string) => {
		if (validateDetails()) {
			setLoader(true);
			const requestType = requestOneOnOneDrawer?.type;
			const requestPayload = { ...formData };
			delete requestPayload?.selectedUser;
			delete requestPayload?.isError;
			// console.log('RequestOneOnOneForm ===> ', requestPayload, type);
			let response: any = null;
			if (requestType === 'Add') {
				response = await dispatch(createOneOneRequest(requestPayload));
				handleAPIResponse(response, requestType);
			} else if (requestType === 'Edit') {
				response = await dispatch(updateOneOneRequest(requestPayload));
				handleAPIResponse(response, requestType);
			} else {
				setFormData(staticData);
				setLoader(false);
				console.log('No RequestType Found');
			}
		}
	};
	const handleAPIResponse = (response: any, requestType: string) => {
		if (response) {
			setLoader(false);
			if (response?.data && response?.data?.status === 200) {
				// const { messageList } = response.data;
				// const keys = Object.keys(messageList);
				// const messages = keys.map((item) => messageList[item]);
				enqueueSnackbar(`'Request 1-on-1 ${requestType === 'Add' ? 'created' : 'updated'} successfully'`, {
					variant: 'success',
					autoHideDuration: 3000,
				});

				// Make Get List API call
				genericRequestOneOnOneGetCall(1, '', '', [], pageSize, 0);
				setRequestOneOnOneDrawer({ open: false, type: '' });
				setFormData(staticData);
			} else {
				// const { messageList } = response.data;
				// const keys = Object.keys(messageList);
				// const messages = keys.map((item) => messageList[item]);
				enqueueSnackbar('Error occurred while creating request 1-on-1', {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
		} else {
			setLoader(false);
			setFormData(staticData);
			enqueueSnackbar('Error occurred while creating request 1-on-1', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	};

	const handleBoxClick = (type: string) => {
		console.log('handleBoxClick', type);
		// 0 for All, 1 for completed and 2 for not completed
		if (type === 'completed') {
			genericRequestOneOnOneGetCall(1, '', '', [], pageSize, 1);
		} else if (type === 'notCompleted') {
			genericRequestOneOnOneGetCall(1, '', '', [], pageSize, 2);
		}
	};
	const handleBackButtonOnClick = () => {
		genericRequestOneOnOneGetCall(1, sortingColumn, sortOrder, searchTextArray, pageSize, 0);
		setOpenLaunchForm({ open: false, type: '', details: '' });
	};
	const handleClickRequestOneOnOneLaunch = (e: any, record: any) => {
		setOpenLaunchForm({ open: true, type: 'Launch', details: record });
	};
	const handleClickRequestOneOnOneEditLaunch = (e: any, record: any) => {
		setOpenLaunchForm({ open: true, type: 'LaunchEdit', details: record });
	};
	const handleClickRequestOneOnOneDelete = (e: any, record: any) => {
		if (record && record?.oneToOneDetailId) {
			setModalProps({
				open: true,
				message: 'Are you sure you want to delete the scheduled 1:1?',
				details: record,
			});
		}
	};
	const handleCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			setLoader(true);
			callDeleteOneOnOneAPI();
		} else {
			setModalProps({ open: false, message: '', details: '' });
		}
	};
	const callDeleteOneOnOneAPI = async () => {
		const { details } = modalProps;
		if (details && details?.oneToOneDetailId) {
			setModalProps({ open: false, message: '', details: '' });
			const requestParams = `requestId=${details?.oneToOneDetailId}`;
			const response: any = await dispatch(deleteOneOneRequest(requestParams));
			if (response && response?.data && response?.data?.status === 200) {
				setLoader(false);
				enqueueSnackbar('Request 1-on-1 deleted successfully', {
					variant: 'success',
					autoHideDuration: 3000,
				});

				genericRequestOneOnOneGetCall(pageIndex, sortingColumn, sortOrder, searchTextArray, pageSize, 0);
			} else {
				setLoader(false);
				enqueueSnackbar('Error occurred while deleting request 1-on-1', {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
		}
	};

	const getTeamDetails = async () => {
		// console.log('Request1on1 ==> currentUser ===>', currentUser);
		// console.log('Request1on1 ==> userDetail ===>', userDetail);
		// const requestParams = `employeeId=${userDetail?.employeeId || 0}`;
		// const response: any = await dispatch(getOneOnOneTeamDetails());
		// debugger;
		// if (response) {
		// 	console.log(response?.data);
		// }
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
					{/* meeting template head */}
					{openLaunchForm && openLaunchForm?.open ? (
						<Box className='meeting-sub-head'>
							<Box className='back-to-main'>
								<OKRButton handleClick={handleBackButtonOnClick} icon={<BackArrow />} text={t('back')} />
							</Box>
							<Box className='user-info v-center'>
								<Box className='user-img'>
									{Boolean(openLaunchForm?.details?.imagePath) ? (
										<Avatar
											alt={`${openLaunchForm?.details?.firstName} ${openLaunchForm?.details?.lastName}`}
											src={openLaunchForm?.details.imagePath}
										/>
									) : (
										<Avatar>{getUserName(openLaunchForm?.details)}</Avatar>
									)}
									<Tooltip title={t('requested1on1withYou')} arrow placement='bottom-start'>
										<span className='request-arrow'>
											<BackArrow />
										</span>
									</Tooltip>
								</Box>
								<Box className='user-info-details'>
									<Typography variant='h4'>
										{openLaunchForm?.details?.firstName || ''} {openLaunchForm?.details?.lastName || ''}
									</Typography>
								</Box>
							</Box>
						</Box>
					) : (
						<>
							{oneOnOneList && oneOnOneList.length > 0 ? (
								<Box className={'request-filter-box'}>
									<FilterBox
										{...props}
										icon={<ResendRequestColorIcon />}
										mainHead={t('launchedMeeting')}
										//mainHead={'Not Completed'}
										description={t('launchedMeetingDes')}
										bgColor={'white-color'}
										tileCount={filterBoxData?.notCompleted}
										handleBoxClick={() => handleBoxClick('notCompleted')}
									/>
									<FilterBox
										{...props}
										icon={<RequestColorIcon />}
										mainHead={t('pendingMeeting')}
										//mainHead={'Completed'}
										description={t('pendingMeetingDes')}
										bgColor={'white-color'}
										tileCount={filterBoxData?.completed}
										handleBoxClick={() => handleBoxClick('completed')}
									/>
								</Box>
							) : (
								<></>
							)}
						</>
					)}
					{oneOnOneList && oneOnOneList.length > 0 ? (
						<OKRButton handleClick={handleClickRequestOneOnOneCreate} icon={<AddIconSvg />} className={'add-btn'} />
					) : (
						<></>
					)}
				</Box>
				{openLaunchForm && openLaunchForm?.open ? (
					<>
						<LaunchTemplate
							{...props}
							openLaunchForm={openLaunchForm}
							setOpenLaunchForm={setOpenLaunchForm}
							oneToOneTitleOnLaunchError={oneToOneTitleOnLaunchError}
							setOneToOneTitleLaunchError={setOneToOneTitleLaunchError}
							userDetail={userDetail}
							currentUser={currentUser}
						/>
					</>
				) : (
					<>
						{oneOnOneList && oneOnOneList.length > 0 ? (
							<Box className='request-meeting'>
								<Box className='col-left'>
									<Box className='meeting-head'>
										<Typography variant='h2'>{t('meetings')}</Typography>
										<Box className='meeting-head-right'>
											<Box>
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
									</Box>
									{oneOnOneList && oneOnOneList.length > 0 ? (
										<MeetingList
											{...props}
											oneOnOneList={oneOnOneList}
											sortUserList={sortUserList}
											sortingColumn={sortingColumn}
											sortOrder={sortOrder}
											handleClickRequestOneOnOneEdit={handleClickRequestOneOnOneEdit}
											handleClickRequestOneOnOneDelete={handleClickRequestOneOnOneDelete}
											handleClickRequestOneOnOneLaunch={handleClickRequestOneOnOneLaunch}
											handleClickRequestOneOnOneEditLaunch={handleClickRequestOneOnOneEditLaunch}
										/>
									) : (
										<></>
									)}
								</Box>
								<Box className='col-right'>
									<Box className='white-box team-member-box'>
										<TeamListRightPanel />
									</Box>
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
					</>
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
								isEdit={requestOneOnOneDrawer?.type === 'Edit' ? true : false}
								editableDetails={requestOneOnOneDrawer?.details || null}
							/>
						</Box>
					}
					saveButtonText={t('saveBtn')}
					draftButtonText={'Launch'}
					draftButtonIcon={<MissionVisionIcon />}
					rightCloseBtn={false}
					isSaveDraft={true}
					isSaveButtonVisible={true}
					isSaveButtonDisabled={loader}
					isDraftButtonDisabled={loader}
					//drawerClassName={'main-drawer-panel main-drawer-titlepanel'}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
					handleDraftButtonClick={(event: any) => handleDrawerClose(event, 'launch')}
				/>
			)}

			{modalProps && modalProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
