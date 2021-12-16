/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import {
	Typography,
	List,
	ListItem,
	Button,
	Avatar,
	FormControlLabel,
	Checkbox,
	TablePagination,
	Tooltip,
	Box,
} from '@material-ui/core';
import MyUserHead from './MyUserHead';
import UserImage from '../../../images/my-user-bg.svg';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';
import { getUserName } from '../../../config/utils';
import '../../../styles/users.scss';
import { UnLockIconUser } from '../../../config/svg/Action';
import { EditIcon, LockIcon, SortIcon } from '../../../config/svg/CommonSvg';
import _ from 'lodash';
import { getLocalStorageItem } from '../../../services/StorageService';
import { LockIconPurple } from '../../../config/svg/Action';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../../Common/AnimatedIcon';

export default function Users(props) {
	const { licenseDetails, tabSelected } = props;
	const loginUser = JSON.parse(getLocalStorageItem('userDetail'));
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const [modalProps, setModalProps] = useState({ open: false, message: '', type: '' });
	const [isApiCalled, setIsApiCalled] = useState(false);

	const handleCloseModal = async (e, type) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'unlockOkr') {
				let data = [
					{
						employeeId: userDetail.employeeId,
						year: userDetail.currentCycleYear,
						cycle: userDetail.currentCycleId,
					},
				];
				const response = await props.unlockUsers(data);
				if (response.data.status === 200) {
					enqueueSnackbar('User unlocked successfully', { variant: 'success', autoHideDuration: 3000 });
					setCheckedAll(false);
					setCheckedUser([]);
					fetchUsers(searchTextArray, 1, pageSize);
				} else if (response.data.status === 400) {
					const responseAPI = response.data.messageList;
					const keys = Object.keys(responseAPI);
					const messages = keys.map((item) => responseAPI[item]);
					enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 3000 });
				}
			}
		}
		setUserDetail({});
		setModalProps({ open: false, message: '', type: '' });
	};

	useEffect(() => {
		if (tabSelected === 0) {
			props.getMasterData();
			fetchOrganization();
			fetchUsers(searchTextArray, pageIndex, pageSize);
			props.getLicenseDetails();
		}
	}, [tabSelected]);

	const fetchUsers = (users = [], pi, ps) => {
		pi = pi > 0 ? pi : 1;
		props.getUsersList(users, `pageIndex=${pi}&pageSize=${ps}`);
	};

	const [userDetail, setUserDetail] = useState({});
	// Commented Code - Not in Use
	// const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState({
		createUser: false,
		editUser: false,
		changeRole: false,
		changeOrg: false,
		changeReportingTo: false,
		bulkUpload: false,
	});

	const [userList, setUserList] = useState([]);
	useEffect(() => {
		if (props.listUsersSuccess) {
			setUserList(props.listUsersResult.records);
			setIsApiCalled(false);
			setCheckedAll(false);
			setCheckedUser([]);
		}
	}, [props.listUsersSuccess]);

	const closePopup = () => {
		// setAnchorEl(null);
	};

	const handleDrawerClose = (e, status, type = 0) => {
		if (status === 'success') {
			if (drawer.editUser) {
				enqueueSnackbar(t('editUserSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.createUser) {
				enqueueSnackbar(t('createUserSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.changeRole) {
				enqueueSnackbar(t('changeRoleSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.changeOrg) {
				enqueueSnackbar(t('changeOrganizationSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.changeReportingTo) {
				enqueueSnackbar(t('changeReportingSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.bulkUpload) {
				enqueueSnackbar(t('BulkUserSuccess'), { variant: 'success', autoHideDuration: 3000 });
			}
		}

		if (type !== 1) {
			setDrawer({
				createUser: false,
				editUser: false,
				changeRole: false,
				changeOrg: false,
				changeReportingTo: false,
				bulkUpload: false,
			});
		}

		if (status !== 'cancel') {
			//if cancel btn clicked in drawer
			fetchUsers([], pageIndex, pageSize);
			props.updateStatus();
			setSearchTextArray([]);
			setCheckedUser([]);
			setCheckedAll(false);
		}
	};

	const handleMenuClick = (e, type, userDetail) => {
		if (type === 'editUser') {
			openDrawer(e, type, userDetail);
		} else if (type === 'unlockOkr') {
			setUserDetail(userDetail);
			setModalProps({ open: true, message: t('confirmUnlock'), type: 'unlockOkr' });
		}
	};

	const openDrawer = (e, type, userDetail = {}) => {
		closePopup();
		if (type === 'createUser') {
			setTimeout(() => {
				setDrawer({
					createUser: true,
					editUser: false,
					changeRole: false,
					changeOrg: false,
					changeReportingTo: false,
					bulkUpload: false,
				});
			}, 500);
		} else if (type === 'editUser') {
			setUserDetail(userDetail);
			setTimeout(() => {
				setDrawer({
					createUser: false,
					editUser: true,
					changeRole: false,
					changeOrg: false,
					changeReportingTo: false,
					bulkUpload: false,
				});
			}, 500);
		} else if (type === 'changeRole') {
			setTimeout(() => {
				setDrawer({
					createUser: false,
					editUser: false,
					changeRole: true,
					changeOrg: false,
					changeReportingTo: false,
					bulkUpload: false,
				});
			}, 500);
		} else if (type === 'changeOrg') {
			setTimeout(() => {
				setDrawer({
					createUser: false,
					editUser: false,
					changeRole: false,
					changeOrg: true,
					changeReportingTo: false,
					bulkUpload: false,
				});
			}, 500);
		} else if (type === 'changeReportingTo') {
			setTimeout(() => {
				setDrawer({
					createUser: false,
					editUser: false,
					changeRole: false,
					changeOrg: false,
					changeReportingTo: true,
					bulkUpload: false,
				});
			}, 500);
		} else if (type === 'bulkUpload') {
			setTimeout(() => {
				setDrawer({
					createUser: false,
					editUser: false,
					changeRole: false,
					changeOrg: false,
					changeReportingTo: false,
					bulkUpload: true,
				});
			}, 500);
		}
	};

	const [organizationList, setOrganizationList] = useState({});
	const fetchOrganization = () => {
		props.getOrgList().then((response) => {
			if (response.status === 200) {
				if (response.data && response.data.entityList) {
					setOrganizationList(response.data.entityList);
				}
			}
		});
	};

	/***** ==========  Pagination =========== *****/
	const [pageIndex, setPageIndex] = useState(1);
	const [pageSize, setPageSize] = useState(10);
	const handleChangePage = (event, newPage) => {
		setCheckedAll(false);
		newPage = newPage + 1;
		setPageIndex(newPage);
		fetchUsers(searchTextArray, newPage, pageSize);
	};

	const handleChangeRowsPerPage = async (event) => {
		setCheckedAll(false);
		let pSize = event.target.value;
		setPageSize(pSize);
		setPageIndex(1);
		fetchUsers(searchTextArray, 1, pSize);
	};
	/***** ==========  Pagination end =========== *****/

	/***** ==========  Searching =========== *****/
	const [searchTextArray, setSearchTextArray] = useState([]);
	const handleSearch = (value) => {
		setCheckedAll(false);
		const updatedValue = [...searchTextArray, value];
		setPageIndex(1);
		setSearchTextArray(updatedValue);
		fetchUsers(updatedValue, 1, pageSize);
	};
	const clearSearch = (searchText) => {
		setCheckedAll(false);
		if (searchText === 'all') {
			setPageIndex(1);
			setSearchTextArray([]);
			fetchUsers([], 1, pageSize);
		} else {
			const newArray = searchTextArray.filter((item) => item !== searchText);
			setPageIndex(1);
			setSearchTextArray(newArray);
			fetchUsers(newArray, 1, pageSize);
		}
	};
	/***** ==========  Searching end =========== *****/

	/*========= Sorting ============*/
	const [sortOrder, setSortOrder] = useState('asc');
	const [sortingColumn, setSortingColumn] = useState('');
	const sortUserList = (e, column) => {
		let sortClass = 'desc';
		if (column === sortingColumn) {
			sortClass = sortOrder === 'asc' ? 'desc' : 'asc';
		}
		let list = _.orderBy(userList, column, sortClass);
		setUserList(list);
		setSortOrder(sortClass);
		setSortingColumn(column);
	};
	/*========= Sorting End ============*/

	/*========== Select User with checkbox ========*/
	const [checkedUser, setCheckedUser] = useState([]);
	const [checkedAll, setCheckedAll] = useState(false);
	const [doNotUnlock, setDoNotUnlock] = useState(false);
	const handleChecked = (e, user) => {
		if (user.lockStatus === -1) {
			setDoNotUnlock(true);
		}

		if (e.target.checked) {
			setCheckedUser([
				...checkedUser,
				{
					employeeId: user.employeeId,
					year: user.currentCycleYear,
					cycle: user.currentCycleId,
					reportingTo: user.reportingTo,
				},
			]);
		} else {
			const newCheckedUser = checkedUser.filter((item) => item.employeeId !== user.employeeId);
			setCheckedUser(newCheckedUser);
		}
	};
	const handleAllChecked = (e) => {
		if (e.target.checked) {
			setCheckedAll(true);
			//======= filter Already selected userId
			const newUserList = userList.filter((user) => {
				if (typeof checkedUser.find((item) => item.employeeId === user.employeeId) === 'undefined') {
					return true;
				} else {
					return false;
				}
			});
			//====== get all userId in the page
			let newList = newUserList.map(
				(user) =>
					typeof checkedUser.find((item) => item.employeeId === user.employeeId) === 'undefined' && {
						employeeId: user.employeeId,
						year: user.currentCycleYear,
						cycle: user.currentCycleId,
						reportingTo: user.reportingTo,
					}
			);
			newList = newList.concat(checkedUser);
			setCheckedUser(newList);
		} else {
			setCheckedAll(false);
			setCheckedUser([]);
		}
	};

	const checkUserSelected = async (e, type) => {
		if (checkedUser.length > 0) {
			if (type === 'lockMultipleUser') {
				lockSelectedUser();
			} else if (type === 'deleteUser') {
				deleteSelectedUser();
			} else {
				openDrawer(e, type);
			}
		} else {
			setModalProps({ open: true, message: t('noUserSelected'), type: 'general' });
		}
	};
	const deleteSelectedUser = async () => {
		if (checkedUser.length > 0) {
			const deleteData = checkedUser.map((item) => {
				return item.employeeId;
			});
			setIsApiCalled(true);
			const response = await props.deleteUsers(deleteData);
			if (response.data.status === 200) {
				fetchUsers(searchTextArray, 1, pageSize);
				enqueueSnackbar(t('userDeletedSuccess'), { variant: 'success', autoHideDuration: 3000 });
				props.getLicenseDetails();
			} else if (response.data.status === 400) {
				const responseAPI = response.data.messageList;
				const keys = Object.keys(responseAPI);
				const messages = keys.map((item) => responseAPI[item]);
				enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 3000 });
			}
		} else {
			setModalProps({ open: true, message: t('noUserSelected'), type: 'general' });
		}
	};
	const lockSelectedUser = async () => {
		if (checkedUser.length > 0) {
			const response = await props.unlockUsers(checkedUser);
			if (response.data.status === 200) {
				enqueueSnackbar(t('userUnlockedSuccess'), { variant: 'success', autoHideDuration: 3000 });
				setCheckedAll(false);
				setCheckedUser([]);
				fetchUsers(searchTextArray, 1, pageSize);
			} else if (response.data.status === 400) {
				const responseAPI = response.data.messageList;
				const keys = Object.keys(responseAPI);
				const messages = keys.map((item) => responseAPI[item]);
				enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 3000 });
			}
		} else {
			setModalProps({ open: true, message: t('noUserSelected'), type: 'general' });
		}
	};
	/*========= Select User with checkbox End ========*/

	return (
		<Fragment>
			<MyUserHead
				fetchUsers={fetchUsers}
				openDrawer={openDrawer}
				handleDrawerClose={handleDrawerClose}
				handleSearch={handleSearch}
				searchTextArray={searchTextArray}
				clearSearch={clearSearch}
				drawer={drawer}
				userDetail={userDetail}
				organizationList={organizationList}
				roleList={props.listMasterDataResult.roleMasterDetails}
				userList={props.listUsersResult.records}
				checkUserSelected={checkUserSelected}
				checkedUser={checkedUser}
				doNotUnlock={doNotUnlock}
				{...props}
				addUserType={'users'}
			/>

			{props.listUsersResult.records && props.listUsersResult.records.length > 0 && (
				<div className='user-listing-head'>
					<List component='ul'>
						<ListItem className='user-col1'>
							<FormControlLabel
								control={<Checkbox checked={checkedAll} onChange={(e) => handleAllChecked(e)} />}
								label=''
							/>
							<Typography
								variant='body2'
								className={sortingColumn === 'firstName' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
								onClick={(e) => sortUserList(e, 'firstName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('nameLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col2'>
							<Typography
								variant='body2'
								className={sortingColumn === 'employeeCode' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
								onClick={(e) => sortUserList(e, 'employeeCode')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('empID')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col3'>
							<Typography
								variant='body2'
								className={sortingColumn === 'reportingToFirstName' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
								onClick={(e) => sortUserList(e, 'reportingToFirstName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('reportingToLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col4'>
							<Typography
								variant='body2'
								className={sortingColumn === 'organisationName' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
								onClick={(e) => sortUserList(e, 'organisationName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('organizationLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col5'>
							<Typography
								variant='body2'
								className={sortingColumn === 'headOrganisationName' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
								onClick={(e) => sortUserList(e, 'headOrganisationName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('parentOrganizationLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col6'>
							<Typography
								variant='body2'
								className={sortingColumn === 'roleName' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
								onClick={(e) => sortUserList(e, 'roleName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('roleLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col7'>
							<Typography variant='body2'>
								<span className='txt-wrap'>{t('UsersActions')}</span>
							</Typography>
						</ListItem>
					</List>
				</div>
			)}

			<div className='wrapper-container' id='custom-scroll'>
				{props.listUsersResult.records && props.listUsersResult.records.length > 0 ? (
					<div className='user-listing-area'>
						{userList &&
							userList.map((user) => (
								<div key={`userList${user.employeeId}`} className='user-listing-content'>
									<List component='ul'>
										<ListItem className='user-col1'>
											{loginUser && loginUser.employeeId === user.employeeId ? (
												<Tooltip title={t('updateHimself')} arrow>
													<FormControlLabel
														control={
															<Checkbox
																id={`userChk${user.employeeId}`}
																checked={
																	typeof checkedUser.find((item) => item.employeeId === user.employeeId) !== 'undefined'
																}
																value={user.employeeId}
															/>
														}
														label=''
														disabled={isApiCalled}
													/>
												</Tooltip>
											) : (
												<FormControlLabel
													control={
														<Checkbox
															id={`userChk${user.employeeId}`}
															checked={
																typeof checkedUser.find((item) => item.employeeId === user.employeeId) !== 'undefined'
															}
															onChange={(e) => handleChecked(e, user)}
															value={user.employeeId}
														/>
													}
													label=''
												/>
											)}
											<div className='user-details'>
												{user && user.imagePath && user.imagePath.trim() !== '' ? (
													<Avatar src={user.imagePath} />
												) : user && user.firstName ? (
													<Avatar>{getUserName(user)}</Avatar>
												) : (
													<Avatar></Avatar>
												)}
												<div className='user-details-content'>
													<Typography variant='h4'>
														{user.firstName} {user.lastName}
													</Typography>
													<Typography variant='body2'>{user.designation}</Typography>
													<Typography variant='body2'>{user.emailId}</Typography>
												</div>
											</div>
										</ListItem>
										<ListItem className='user-col2'>
											<Typography variant='subtitle1'>{user.employeeCode}</Typography>
										</ListItem>
										<ListItem className='user-col3'>
											{user && user.reportingToImagePath && user.reportingToImagePath.trim() !== '' ? (
												<Avatar src={user.reportingToImagePath} />
											) : user && user.reportingToFirstName ? (
												<Avatar>{`${user.reportingToFirstName.charAt(0)}${user.reportingToLastName.charAt(0)}`}</Avatar>
											) : (
												<Avatar></Avatar>
											)}
											<div>
												<Typography variant='h4'>
													{user.reportingToFirstName} {user.reportingToLastName}
												</Typography>
												<Typography variant='body2'>{user.reportingToDesignation}</Typography>
											</div>
										</ListItem>
										<ListItem className='user-col4'>
											<Typography variant='subtitle1'>{user.organisationName}</Typography>
										</ListItem>
										<ListItem className='user-col5'>
											<Typography variant='subtitle1'>{user.headOrganisationName}</Typography>
										</ListItem>
										<ListItem className='user-col6'>
											<Typography variant='subtitle1'>{user.roleName}</Typography>
										</ListItem>
										<ListItem className='user-col7'>
											{organizationList &&
												organizationList.length > 0 &&
												props.listMasterDataResult.roleMasterDetails &&
												props.listMasterDataResult.roleMasterDetails.length > 0 && (
													<Button onClick={(e) => handleMenuClick(e, 'editUser', user)}>
														<EditIcon />
													</Button>
												)}
											{user && user.lockStatus === -1 && (
												//lockStatus = -1 - for first 15 day of quatrer start - We are using lock gray ICON with confirmation msg
												<Tooltip title={t('userAlreadyUnlocked')} arrow>
													<Button className='unlock-purple-btn'>
														<UnLockIconUser />
													</Button>
												</Tooltip>
											)}
											{user && user.lockStatus === 0 && (
												//lockStatus = 0 (default) - action btn manual unlock - We are using lock gray ICON
												<Button onClick={(e) => handleMenuClick(e, 'unlockOkr', user)}>
													<LockIcon />
												</Button>
											)}
											{user && user.lockStatus === 1 && (
												//lockStatus = 1 - action btn approve users unlock request - We are using lock purple ICON
												<Button onClick={(e) => handleMenuClick(e, 'unlockOkr', user)}>
													<LockIconPurple />
												</Button>
											)}
											{user && user.lockStatus === 2 && (
												//lockStatus = 2 - user request Approved or manually unlocked - We are using unlock purple ICON
												<Tooltip title={t('userAlreadyUnlocked')} arrow>
													<Button className='unlock-purple-btn'>
														<UnLockIconUser />
													</Button>
												</Tooltip>
											)}
										</ListItem>
									</List>
								</div>
							))}
						<Box className='user-list-details'>
							<Box className='licenses-details'>
								<Typography>
									Licenses Purchased: <strong>{licenseDetails.purchaseLicense}</strong>
								</Typography>
								<Typography>
									License(s) Used: <strong>{licenseDetails.activeUser}</strong>
								</Typography>
								<Typography>
									Available License(s): <strong>{licenseDetails.availableLicense}</strong>
								</Typography>
							</Box>
							<TablePagination
								component='div'
								className='user-list-pagination'
								count={props.listUsersResult.totalRecords}
								page={pageIndex > 1 ? pageIndex - 1 : 0}
								onChangePage={handleChangePage}
								rowsPerPage={pageSize}
								onChangeRowsPerPage={handleChangeRowsPerPage}
							/>
						</Box>
					</div>
				) : props.listUsersSuccess ? (
					<div className='welcome-content'>
						<div align='center'>
							<AnimatedIcon className='' width='369' type='image/svg+xml' alt='UserImage' imagePath={UserImage} />
							<Typography variant='h2'>{t('noUserFound')}</Typography>
						</div>
					</div>
				) : (
					<Typography></Typography>
				)}
			</div>

			{modalProps.open && (
				<AlertDialog
					module='user'
					isCancel={modalProps.type === 'unlockOkr' ? false : true}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
