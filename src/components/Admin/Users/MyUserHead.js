import React, { Fragment, useRef, useState, useEffect } from 'react';
import {
	Button,
	Typography,
	InputBase,
	List,
	ListItem,
	Link,
	Popper,
	Grow,
	ClickAwayListener,
	Paper,
	MenuList,
	MenuItem,
	Tooltip,
} from '@material-ui/core';
import { CancelIcon } from '../../../config/svg/Action';
import { AddUser } from './AddUser';
import { EditUser } from './EditUser';
import { ChangeRole } from './ChangeRole';
import { ChangeOrganization } from './ChangeOrganization';
import { ChangeReportingTo } from './ChangeReportingTo';
import { BulkUserUpload } from './BulkUserUpload';
import { JsonToExcel } from 'react-json-excel';
import AlertDialog from '../../Common/Dialog';
import { UnLockIconUser } from '../../../config/svg/Action';
import { AddIconSvg, SearchIcon, EditIcon, DeleteIcon } from '../../../config/svg/CommonSvg';
import { DownArrowIcon } from '../../../config/svg/ArrowSvg';
import { useTranslation } from 'react-i18next';

export default function MyUserHead(props) {
	const { t } = useTranslation();
	const {
		openDrawer,
		handleDrawerClose,
		drawer,
		checkUserSelected,
		organizationList,
		roleList,
		doNotUnlock,
		checkedUser,
		userDetail,
		searchTextArray,
		handleSearch,
		clearSearch,
	} = props;

	/*=========== Search User ==============*/
	const [activeInput, setActiveInput] = useState(false);
	const handleSearchIcon = () => {
		let newState = activeInput ? false : true;
		setActiveInput(newState);
	};
	const [searchValue, setSearchValue] = useState('');
	const handleChange = (e) => {
		setSearchValue(e.target.value);
	};
	const searchClicked = (e) => {
		if (e.key === 'Enter') {
			handleSearch(e.target.value);
			setSearchValue('');
		}
	};
	/*=========== Search User end ==============*/

	/*===== fetch Designation =========*/
	const des = userDetail && userDetail.designation ? userDetail.designation : '';
	const [designationList, setDesignationList] = useState([des]);
	const fetchDesignation = async (e) => {
		const { target } = e;
		let resp = await props.getDesignation(`designation=${target.value}`);
		if (resp.data.status === 200) {
			setDesignationList(resp.data.entityList);
		}
	};
	/*===== fetch Designation End ======*/

	const [openUserAction, setOpenUserAction] = useState(false);
	const [anchorEl, setAnchorEl] = useState(null);
	const anchorRef = useRef(null);
	const handleActionListClose = (event) => {
		setAnchorEl(null);
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpenUserAction(false);
	};
	const handleActionListToggle = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(e.currentTarget);
		setOpenUserAction((prev) => !prev);
	};

	/*============ Download User List ================*/
	const className = 'download-btn',
		filename = 'UserList',
		fields = {
			firstName: 'First Name',
			lastName: 'Last Name',
			emailId: 'Email Id',
			roleName: 'Role Name',
			organisationName: 'Organisation Name',
			employeeCode: 'Employee Code',
			designation: 'Designation',
			reportingToFirstName: 'Reporting To FirstName',
			reportingToLastName: 'Reporting To LastName',
			reportingToDesignation: 'Reporting To Designation',
		},
		style = {
			padding: '5px',
		},
		text = '';
	/*============ Download User List End ============*/

	/*==== Delete User Popup ======*/
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '' });
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'deleteUser') {
				checkUserSelected(e, 'deleteUser');
			} else if (modalProps.type === 'lockMultipleUser') {
				checkUserSelected(e, 'lockMultipleUser');
			}
		}
		setModalProps({ open: false, type: '', message: '' });
	};
	/*=== Delete User Popup End ===*/

	const [scrolled, setScrolled] = useState(false);

	const handleScroll = () => {
		const offset = window.scrollY;
		if (offset > 0) {
			setScrolled(true);
		} else {
			setScrolled(false);
		}
	};
	useEffect(() => {
		window.addEventListener('scroll', handleScroll);
	});

	let x = ['navbar'];
	if (scrolled) {
		x.push('scrolled');
	}

	return (
		<div className={x.join(' ')}>
			<div className='global-header'>
				<div className='global-head-info'>
					<Fragment>
						<div className='global-head-title'>
							<Typography variant='h2'>{t('users')}</Typography>
						</div>
						<div className='user-list-actions'>
							<div className='user-action-dropdown'>
								<Button className='edit-icon' onClick={handleActionListToggle}>
									<EditIcon />
									<DownArrowIcon />
								</Button>
								<Popper
									className='popper-menu-list'
									open={openUserAction}
									anchorEl={anchorEl}
									transition
									placement='bottom-start'
								>
									{({ TransitionProps }) => (
										<Grow {...TransitionProps}>
											<ClickAwayListener onClickAway={handleActionListClose}>
												<Paper>
													<MenuList autoFocusItem={openUserAction} id='user-action-list-grow'>
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeRole')}>{t('changeRoleLabel')}</MenuItem>
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeOrg')}>{t('changeOrganizationLabel')}</MenuItem>
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeReportingTo')}>{t('changeReportingLabel')}</MenuItem>
													</MenuList>
												</Paper>
											</ClickAwayListener>
										</Grow>
									)}
								</Popper>
							</div>
							<div className='user-lock'>
								{checkedUser.length > 0 && !doNotUnlock ? (
									<Button
										className='user-lock-btn'
										onClick={() =>
											setModalProps({
												open: true,
												type: 'lockMultipleUser',
												message: t('confirmUnlock')
											})
										}
									>
										<UnLockIconUser />
									</Button>
								) : (
									<Tooltip title={(doNotUnlock && checkedUser.length > 0) ? t('userAlreadyUnlocked') : t('noUserSelected')} arrow>
										<Button className='user-lock-btn disabled'>
											<UnLockIconUser />
										</Button>
									</Tooltip>
								)}
							</div>
							<div className='user-delete'>
								{checkedUser.length > 0 ? (
									<Button
										className='delete-btn'
										onClick={() =>
											setModalProps({
												open: true,
												type: 'deleteUser',
												message: t('confirmDeleteUser'),
											})
										}
									>
										<DeleteIcon />
									</Button>
								) : (
									<Tooltip title={t('noUserSelected')} arrow>
										<Button className='delete-btn disabled'>
											<DeleteIcon />
										</Button>
									</Tooltip>
								)}
							</div>
						</div>
					</Fragment>
				</div>

				<div className='user-head-action'>
					<div className='global-head-action'>
						<div className='search-btn'>
							<div className='search-icon' onClick={handleSearchIcon}>
								<SearchIcon />
							</div>
							<InputBase
								className={activeInput ? 'activeInput' : ''}
								placeholder='Search…'
								value={searchValue}
								onChange={(e) => handleChange(e)}
								onKeyDown={(e) => searchClicked(e)}
								inputProps={{ 'aria-label': 'search' }}
							/>
						</div>

						{/* {userList && userList.length > 0 && (
							<JsonToExcel
								data={userList}
								className={className}
								filename={filename}
								fields={fields}
								style={style}
								text={text}
							/>
						)} */}
						{organizationList && organizationList.length > 0 && roleList && roleList.length > 0 && (
							<Button className='add-btn' color='primary' onClick={(e) => openDrawer(e, 'createUser')}>
								<AddIconSvg />
							</Button>
						)}
					</div>

					{searchTextArray && searchTextArray.length > 0 && (
						<div className='contributors-chip'>
							<List>
								{searchTextArray.map((user, idx) => (
									<ListItem key={`filter${idx}`}>
										<Typography>{user}</Typography>
										<Button className='cancel-btn' onClick={() => clearSearch(user)}>
											<CancelIcon />
										</Button>
									</ListItem>
								))}
								<ListItem className='clear-all'>
									<Link onClick={() => clearSearch('all')}>Clear All</Link>
								</ListItem>
							</List>
						</div>
					)}
				</div>
			</div>
			
			{drawer.createUser && (
				<AddUser
					fetchUsers={props.fetchUsers}
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					organizationList={organizationList}
					roleList={roleList}
					designationList={designationList}
					showBulkUpload={true}
					fetchDesignation={fetchDesignation}
					open={drawer.createUser}
					{...props}
				/>
			)}

			{drawer.editUser && (
				<EditUser
					fetchUsers={props.fetchUsers}
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					userDetail={userDetail}
					organizationList={organizationList}
					roleList={roleList}
					designationList={designationList}
					fetchDesignation={fetchDesignation}
					open={drawer.editUser}
					{...props}
				/>
			)}

			{drawer.changeRole && (
				<ChangeRole
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					checkedUser={checkedUser}
					roleList={roleList}
					open={drawer.changeRole}
					{...props}
				/>
			)}

			{drawer.changeOrg && (
				<ChangeOrganization
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					checkedUser={checkedUser}
					organizationList={organizationList}
					open={drawer.changeOrg}
					{...props}
				/>
			)}

			{drawer.changeReportingTo && (
				<ChangeReportingTo
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					checkedUser={checkedUser}
					open={drawer.changeReportingTo}
					{...props}
				/>
			)}
			{drawer.bulkUpload && (
				<BulkUserUpload
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					open={drawer.bulkUpload}
					{...props}
				/>
			)}

			{modalProps.open && (
				<AlertDialog
					module='user'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</div>
	);
}
