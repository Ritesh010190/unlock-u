/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect, useState } from 'react';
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
import UserImage from '../../../images/my-user-bg.svg';
import { useSnackbar } from 'notistack';
import { getUserDetails, getUserName } from '../../../config/utils';
import '../../Admin/styles/users.scss';
import { UnLockIconUser } from '../../../config/svg/Action';
import { EditIcon, LockIcon, SortIcon } from '../../../config/svg/CommonSvg';
import _ from 'lodash';
import { LockIconPurple } from '../../../config/svg/Action';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { checkPermission } from '../../../config/rolePermission';
import { editUsers } from '../AdminConstant';
import { NoAdminRecords } from '../CommonComponent/NoAdminRecords';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../svg/formElementIcons';

export const User: React.FC<any> = (props) => {
	const { getPermissionResult, licenseDetails, tabSelected, addUserClick } = props;

	console.log(props.listUsersResult);

	const [isApiCalled, setIsApiCalled] = useState(false);
	const [userList, setUserList] = useState([]);
	const [checkedUser, setCheckedUser] = useState<any>([]);
	const [checkedAll, setCheckedAll] = useState(false);
	const [doNotUnlock, setDoNotUnlock] = useState(false);
	const [userDetail, setUserDetail] = useState({});
	const [modalProps, setModalProps] = useState({ open: false, message: '', type: '' });
	const [organizationList, setOrganizationList] = useState({});
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const loginUser = getUserDetails();

	useEffect(() => {
		if (tabSelected === 0) {
			props.getMasterData();
			fetchOrganization();
			fetchUsers(searchTextArray, pageIndex, pageSize);
			props.getLicenseDetails();
		}
	}, [tabSelected]);

	useEffect(() => {
		if (props.listUsersSuccess) {
			setUserList(props.listUsersResult.records);
			setIsApiCalled(false);
			setCheckedAll(false);
			setCheckedUser([]);
		}
	}, [props.listUsersSuccess]);

	const fetchUsers = (users = [], pi: any, ps: any) => {
		pi = pi > 0 ? pi : 1;
		props.getUsersList(users, `pageIndex=${pi}&pageSize=${ps}`);
	};

	const fetchOrganization = () => {
		props.getOrgList().then((response: any) => {
			if (response.status === 200) {
				if (response.data && response.data.entityList) {
					setOrganizationList(response.data.entityList);
				}
			}
		});
	};

	const handleMenuClick = (e: any, type: any, userDetail: any) => {
		if (type === 'unlockOkr') {
			setUserDetail(userDetail);
			setModalProps({ open: true, message: t('confirmUnlock'), type: 'unlockOkr' });
		}
	};

	const handleChecked = (e: any, user: any) => {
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
			const newCheckedUser = checkedUser.filter((item: any) => item.employeeId !== user.employeeId);
			setCheckedUser(newCheckedUser);
		}
	};

	const handleAllChecked = (e: any) => {
		if (e.target.checked) {
			setCheckedAll(true);
			//======= filter Already selected userId
			const newUserList = userList.filter((user: any) => {
				if (typeof checkedUser.find((item: any) => item.employeeId === user.employeeId) === 'undefined') {
					return true;
				} else {
					return false;
				}
			});
			//====== get all userId in the page
			let newList = newUserList.map(
				(user: any) =>
					typeof checkedUser.find((item: any) => item.employeeId === user.employeeId) === 'undefined' && {
						employeeId: user.employeeId,
						year: user.currentCycleYear,
						cycle: user.currentCycleId,
						reportingTo: user.reportingTo,
					}
			);
			//setCheckedUser(newList.concat(checkedUser) || []);
		} else {
			setCheckedAll(false);
			setCheckedUser([]);
		}
	};

	/*========= Sorting ============*/
	const [sortOrder, setSortOrder] = useState('asc');
	const [sortingColumn, setSortingColumn] = useState('');
	const sortUserList = (e: any, column: any) => {
		let list = [];
		if (column === sortingColumn) {
			list = _.orderBy(userList, column, sortOrder === 'asc' ? 'desc' : 'asc');
			setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
		} else {
			list = _.orderBy(userList, column, 'desc');
			setSortOrder('desc');
		}
		setUserList(list);
		setSortingColumn(column);
	};
	/*========= Sorting End ============*/

	/***** ==========  Pagination =========== *****/
	const [pageIndex, setPageIndex] = useState(1);
	const [pageSize, setPageSize] = useState(10);
	const handleChangePage = (event: any, newPage: number) => {
		setCheckedAll(false);
		newPage = newPage + 1;
		setPageIndex(newPage);
		fetchUsers(searchTextArray, newPage, pageSize);
	};

	const handleChangeRowsPerPage = async (event: any) => {
		setCheckedAll(false);
		let pSize = event.target.value;
		setPageSize(pSize);
		setPageIndex(1);
		fetchUsers(searchTextArray, 1, pSize);
	};
	/***** ==========  Pagination end =========== *****/

	/***** ==========  Searching =========== *****/
	const [searchTextArray, setSearchTextArray] = useState([]);
	const handleSearch = (value: any) => {
		setCheckedAll(false);
		const updatedValue: any = [...searchTextArray, value];
		setPageIndex(1);
		setSearchTextArray(updatedValue);
		fetchUsers(updatedValue, 1, pageSize);
	};
	const clearSearch = (searchText: any) => {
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

	return (
		<Box className='admin-tabpanel-inner'>
			<Box className='admin-tabpanel-head'>
				<Typography variant='h2'>{t('managePeopleLable')}</Typography>
			</Box>
			{props.listUsersResult.records && props.listUsersResult.records.length > 0 && (
				<Box className='user-listing-head'>
					<List component='ul'>
						<ListItem className='user-col1'>
							<FormControlLabel
								control={
									<Checkbox
										checked={checkedAll}
										onChange={(e) => handleAllChecked(e)}
										icon={<BorderCheckboxIcon />}
										checkedIcon={<CheckedIcon />}
										indeterminateIcon={<UnCheckedIcon />}
									/>
								}
								label=''
							/>
							<Typography
								variant='body2'
								className={sortingColumn === 'firstName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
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
								className={sortingColumn === 'roleName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
								onClick={(e) => sortUserList(e, 'roleName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('roleLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col3'>
							<Typography
								variant='body2'
								className={sortingColumn === 'employeeCode' ? `sort-title ${sortOrder}` : 'sort-title asc'}
								onClick={(e) => sortUserList(e, 'employeeCode')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('employeeId')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col4'>
							<Typography
								variant='body2'
								className={sortingColumn === 'reportingToFirstName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
								onClick={(e) => sortUserList(e, 'reportingToFirstName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('reportingToLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col5'>
							<Typography
								variant='body2'
								className={sortingColumn === 'organisationName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
								onClick={(e) => sortUserList(e, 'organisationName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('teamLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='user-col6'>
							<Typography
								variant='body2'
								className={sortingColumn === 'recentSession' ? `sort-title ${sortOrder}` : 'sort-title asc'}
								onClick={(e) => sortUserList(e, 'recentSession')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('recentSession')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem>
						{/* <ListItem className='user-col2'>
							<Typography
								variant='body2'
								className={sortingColumn === 'employeeCode' ? `sort-title ${sortOrder}` : 'sort-title asc'}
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
								className={sortingColumn === 'reportingToFirstName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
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
								className={sortingColumn === 'organisationName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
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
								className={sortingColumn === 'headOrganisationName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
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
								className={sortingColumn === 'roleName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
								onClick={(e) => sortUserList(e, 'roleName')}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('roleLabel')}</span> <SortIcon />
								</span>
							</Typography>
						</ListItem> */}
					</List>
				</Box>
			)}

			{props.listUsersResult.records && props.listUsersResult.records.length > 0 ? (
				<Box className='user-listing-area'>
					{userList &&
						userList.map((user: any) => (
							<Box key={`userList${user.employeeId}`} className='user-listing-content'>
								<List component='ul'>
									<ListItem className='user-col1'>
										{loginUser && loginUser.employeeId === user.employeeId ? (
											<FormControlLabel
												control={
													<Checkbox
														id={`userChk${user.employeeId}`}
														checked={
															typeof checkedUser.find((item: any) => item.employeeId === user.employeeId) !==
															'undefined'
														}
														value={user.employeeId}
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														indeterminateIcon={<UnCheckedIcon />}
													/>
												}
												label=''
												disabled={isApiCalled}
											/>
										) : (
											<FormControlLabel
												control={
													<Checkbox
														id={`userChk${user.employeeId}`}
														checked={
															typeof checkedUser.find((item: any) => item.employeeId === user.employeeId) !==
															'undefined'
														}
														onChange={(e) => handleChecked(e, user)}
														value={user.employeeId}
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														indeterminateIcon={<UnCheckedIcon />}
													/>
												}
												label=''
											/>
										)}
										<Box className='user-details'>
											{user && user.imagePath && user.imagePath.trim() !== '' ? (
												<Avatar src={user.imagePath} />
											) : user && user.firstName ? (
												<Avatar>{getUserName(user)}</Avatar>
											) : (
												<Avatar></Avatar>
											)}
											<Box className='user-details-content'>
												<Typography variant='h4'>
													{user.firstName} {user.lastName}
												</Typography>
												<Typography variant='body2'>{user.designation}</Typography>
												<Typography variant='body2'>{user.emailId}</Typography>
											</Box>
										</Box>
										{checkPermission(getPermissionResult.employeePermissions, editUsers) ? (
											<Button onClick={(e) => handleMenuClick(e, 'editUser', user)}>
												<EditIcon />
											</Button>
										) : (
											<></>
										)}
										{user && user.lockStatus === -1 && (
											//lockStatus = -1 - for first 15 day of quatrer start - We are using lock gray ICON with confirmation msg
											// <Tooltip title={t('userAlreadyUnlocked')} arrow>
											<Button className='unlock-purple-btn'>
												<UnLockIconUser />
											</Button>
											// </Tooltip>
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
											// <Tooltip title={t('userAlreadyUnlocked')} arrow>
											<Button className='unlock-purple-btn'>
												<UnLockIconUser />
											</Button>
											// </Tooltip>
										)}
									</ListItem>
									<ListItem className='user-col2'>
										<Typography variant='subtitle1'>{user.roleName}</Typography>
									</ListItem>
									<ListItem className='user-col3'>
										<Typography variant='subtitle1'>{user.employeeCode}</Typography>
									</ListItem>
									<ListItem className='user-col4'>
										{user && user.reportingToImagePath && user.reportingToImagePath.trim() !== '' ? (
											<Avatar src={user.reportingToImagePath} />
										) : user && user.reportingToFirstName ? (
											<Avatar>{`${user.reportingToFirstName.charAt(0)}${user.reportingToLastName.charAt(0)}`}</Avatar>
										) : (
											<Avatar></Avatar>
										)}
										<Box>
											<Typography variant='h4'>
												{user.reportingToFirstName} {user.reportingToLastName}
											</Typography>
											<Typography variant='body2'>{user.reportingToDesignation}</Typography>
										</Box>
									</ListItem>
									<ListItem className='user-col5'>
										<Typography variant='subtitle1'>{user.organisationName}</Typography>
									</ListItem>
									<ListItem className='user-col6'>
										<Typography variant='body2'>Oct 3, 2021</Typography>
										<Typography variant='subtitle1'>20:45:47 | EST (UTC -5)</Typography>
										<Typography variant='subtitle1'>NY, USA</Typography>
									</ListItem>
								</List>
							</Box>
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
				</Box>
			) : (
				props.listUsersSuccess && <NoAdminRecords addUserClick={addUserClick} {...props} />
			)}
		</Box>
	);
};
