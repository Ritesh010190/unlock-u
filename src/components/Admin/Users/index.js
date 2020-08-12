/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect, useRef } from 'react';
import { Typography, List, ListItem, Button, Avatar, FormControlLabel, Checkbox, TablePagination } from '@material-ui/core';
import MyUserHead from './MyUserHead';
import { ReactComponent as UserImage } from '../../../images/my-user-bg.svg';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';
import '../../../styles/admin.scss';
import { getUserName } from '../../../config/utils';
import Pagination from '@material-ui/lab/Pagination';
import '../../../styles/users.scss';
import { SortIcon } from '../../../config/svg/MyGoalSvg';
import { EditIcon, LockIcon, UnLockIcon } from '../../../config/svg/UserSvg';
import _ from 'lodash';

export default function Users(props) {
	const { enqueueSnackbar } = useSnackbar();
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleCloseModal = async (e, type) => {
		setModalProps({ open: false, message: '' });
	};

	useEffect(() => {
		props.getMasterData();
		fetchOrganization();
		fetchUsers();
	}, [props.history.location]);

	const fetchUsers = () => {
		props.getUsersList(searchTextArray, `pageIndex=${page}`);
	}


	const [userDetail, setUserDetail] = useState({});
	const anchorRef = useRef(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState({
		createUser: false,
		editUser: false,
	});

	const open = Boolean(anchorEl);
	const id = open ? 'transitions-popper' : undefined;

	const handleToggle = (event) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
	};

	const [userList, setUserList] = useState([]);
	useEffect(() => {
		if (props.listUsersSuccess) {
			setUserList(props.listUsersResult.records);
		}
	}, [props.listUsersSuccess]);

	const closePopup = () => {
		setAnchorEl(null);
	};


	const handleDrawerClose = (e, status) => {
		if (status === 'success') {
			if (drawer.editUser) {
				enqueueSnackbar('User Updated successfully', { variant: 'success', autoHideDuration: 3000 });
			} else if (drawer.createUser) {
				enqueueSnackbar('User Created successfully', { variant: 'success', autoHideDuration: 3000 });
			}
			fetchUsers();
			props.updateStatus();
		}

		setDrawer({
			createUser: false,
			editUser: false,
		});
	};

	const handleMenuClick = (e, type, userDetail) => {
		if (type === 'editUser') {
			openDrawer(e, type, userDetail);
		} else if (type === 'lockOkr') {

		}
	}
	const openDrawer = (e, type, userDetail = {}) => {
		closePopup();
		if (type === 'createUser') {
			setDrawer({
				createUser: true,
				editUser: false,
			});
		} else if (type === 'editUser') {
			setUserDetail(userDetail);
			setDrawer({
				createUser: false,
				editUser: true,
			});
		}
	};

	const [organizationList, setOrganizationList] = useState({});
	const fetchOrganization = () => {
		props.getOrgList()
			.then((response) => {
				if (response.status === 200) {
					if (response.data && response.data.entityList) {
						setOrganizationList(response.data.entityList);
					}
				}
			});
	}

	/***** ==========  Pagination =========== *****/
	const [page, setPage] = React.useState(2);
	const [rowsPerPage, setRowsPerPage] = React.useState(10);

	const handleChangePage = (event, newPage) => {
		setPage(newPage);
	};

	const handleChangeRowsPerPage = (event) => {
		setRowsPerPage(parseInt(event.target.value, 10));
		setPage(0);
	};
	/***** ==========  Pagination end =========== *****/

	/***** ==========  Searching =========== *****/
	const [searchTextArray, setSearchTextArray] = useState([]);
	const handleSearch = (event, value) => {
		setPage(1);
		fetchUsers();
	};
	/***** ==========  Searching end =========== *****/

	/*========= Sorting ============*/
	const [sortOrder, setSortOrder] = useState('asc');
	const sortUserList = (e, column) => {
		let list = _.orderBy(userList, column, sortOrder);
		setUserList(list);
		setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
	};
	/*========= Sorting End ============*/

	const [checked, setChecked] = useState(false);

	const handleChecked = (event) => {
		setChecked(event.target.checked);
	};

	return (
		<Fragment>
			<MyUserHead
				fetchUsers={fetchUsers}
				openDrawer={openDrawer}
				handleDrawerClose={handleDrawerClose}
				drawer={drawer}
				userDetail={userDetail}
				organizationList={organizationList}
				roleList={props.listMasterDataResult.roleMasterDetails}
				{...props}
			/>

			{props.listUsersResult.records && props.listUsersResult.records.length > 0 && (
				<div className='user-listing-head'>
					<List component='ul'>
						<ListItem className='user-col1'>
							<FormControlLabel
								control={
									<Checkbox
										checked={checked}
										onChange={handleChecked}
									/>
								}
								label=''
							/>
							<Typography onClick={(e) => sortUserList(e, 'firstName')}>Name <SortIcon /></Typography>
						</ListItem>
						<ListItem className='user-col2'>
							<Typography onClick={(e) => sortUserList(e, 'employeeCode')}>EMP ID <SortIcon /></Typography>
						</ListItem>
						<ListItem className='user-col3'>
							<Typography onClick={(e) => sortUserList(e, 'reportingToFirstName')}>Reporting <SortIcon /></Typography>
						</ListItem>
						<ListItem className='user-col4'>
							<Typography onClick={(e) => sortUserList(e, 'organisationName')}>Organisation <SortIcon /></Typography>
						</ListItem>
						<ListItem className='user-col5'>
							<Typography>Team <SortIcon /></Typography>
						</ListItem>
						<ListItem className='user-col6'>
							<Typography onClick={(e) => sortUserList(e, 'roleName')}>Role <SortIcon /></Typography>
						</ListItem>
						<ListItem className='user-col7'>
							<Typography>Actions </Typography>
						</ListItem>
					</List>
				</div>
			)}

			<div className='inner-wrapper' id='custom-scroll'>
				{props.listUsersResult.records && props.listUsersResult.records.length > 0 ? (
					<div className='my-goal-content-area'>

						{userList && userList.map((user) => (
							<div className='user-listing-content'>
								<List component='ul'>
									<ListItem className='user-col1'>
										<FormControlLabel
											control={
												<Checkbox
													checked={checked}
													onChange={handleChecked}
												/>
											}
											label=''
										/>
										<div className="user-details">
											{user && user.imagePath && user.imagePath.trim() !== '' ? (
												<Avatar src={user.imagePath} />
											) : user && user.firstName ? (
												<Avatar>{getUserName(user)}</Avatar>
											) : (
														<Avatar></Avatar>
													)}
											<div>
												<Typography>{user.firstName} {user.lastName}</Typography>
												<Typography variant="body2">{user.designation}</Typography>
												<Typography variant="span">{user.emailId}</Typography>
											</div>
										</div>
									</ListItem>
									<ListItem className='user-col2'>
										<Typography>{user.employeeCode}</Typography>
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
											<Typography>{user.reportingToFirstName} {user.reportingToLastName}</Typography>
											<Typography variant="body2">{user.reportingToDesignation}</Typography>
										</div>
									</ListItem>
									<ListItem className='user-col4'>
										<Typography>{user.organisationName}</Typography>
									</ListItem>
									<ListItem className='user-col5'>
										<Typography>Team Name</Typography>
									</ListItem>
									<ListItem className='user-col6'>
										<Typography>{user.roleName}</Typography>
									</ListItem>
									<ListItem className='user-col7'>
										{/* <Button className="lock-icon"></Button>
										<Button className="lock-icon"><LockIcon /></Button> */}
										<Button onClick={(e) => handleMenuClick(e, 'editUser', user)}><EditIcon /></Button>
-										{/* <Button  onClick={(e) => handleMenuClick(e, 'lockOkr', role)}>Status Update</Button> */}
									</ListItem>
								</List>
							</div>
						))}
						<TablePagination
							component="div"
							className="user-list-pagination"
							count={props.listUsersResult.totalPages}
							page={page}
							onChangePage={handleChangePage}
							rowsPerPage={rowsPerPage}
							onChangeRowsPerPage={handleChangeRowsPerPage}
							showFirstButton
							showLastButton
						/>
					</div>
				) : props.listUsersSuccess ? (
					<div className='welcome-content'>
						<div align='center'>
							<UserImage />
							<Typography variant='h2'>No Users Found</Typography>
						</div>
					</div>
				) : (
							<Typography></Typography>
						)}
			</div>

			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
