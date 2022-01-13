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
import AlertDialog from '../../Common/Dialog';
import { UnLockIconUser } from '../../../config/svg/Action';
import { AddIconSvg, SearchIcon, EditIcon, DeleteIcon } from '../../../config/svg/CommonSvg';
import { DownArrowIcon } from '../../../config/svg/ArrowSvg';
import { useTranslation } from 'react-i18next';
import { UserSearchListPopover } from '../../Common/UserSearchListPopover';
import { checkPermission } from '../../../config/rolePermission';
import { addNewUsers, deleteUsers } from '../AdminConstant';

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
		isOnHoverVisible = true,
		getPermissionResult,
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
			if (e.target.value && e.target.value.trim() !== '') {
				handleSearch(e.target.value);
			}
			setSearchValue('');
		}
	};
	const [open, setOpen] = useState(false);
	const handleOpen = (event) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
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

	const handleAddNewUser = (e) => {
		if (props.licenseDetails && props.licenseDetails.isAddUserAllow) {
			openDrawer(e, 'createUser');
		} else {
			setModalProps({
				open: true,
				type: 'addUser',
				isCancel: true,
				message: props.licenseDetails && props.licenseDetails.note,
			});
		}
	};

	return (
		<div className={x.join(' ')}>
			<div className='global-header admin-user-header'>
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
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeRole')}>
															{t('changeRoleLabel')}
														</MenuItem>
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeOrg')}>
															{t('changeOrganizationLabel')}
														</MenuItem>
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeReportingTo')}>
															{t('changeReportingLabel')}
														</MenuItem>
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
												message: t('confirmUnlock'),
											})
										}
									>
										<UnLockIconUser />
									</Button>
								) : (
									<Tooltip
										title={doNotUnlock && checkedUser.length > 0 ? t('userAlreadyUnlocked') : t('noUserSelected')}
										arrow
									>
										<Button className='user-lock-btn disabled'>
											<UnLockIconUser />
										</Button>
									</Tooltip>
								)}
							</div>
							{checkPermission(getPermissionResult.employeePermissions, deleteUsers) ? (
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
							) : (
								<></>
							)}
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
								placeholder={`${t('OrgHeaderSearch')}…`}
								value={searchValue}
								onChange={(e) => handleChange(e)}
								onKeyDown={(e) => searchClicked(e)}
								inputProps={{ 'aria-label': t('OrgHeaderSearch') }}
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
						)}}
						{checkPermission(getPermissionResult.employeePermissions, addNewUsers) ? (
							<Button className='add-btn' color='primary' onClick={(e) => handleAddNewUser(e)}>
								<AddIconSvg />
							</Button>
						) : (
							<></>
						) */}
					</div>

					{searchTextArray && searchTextArray.length > 0 && (
						<div className='contributors-chip user-contributors-chip'>
							<List>
								{searchTextArray.map((user, idx) => {
									if (idx < 3)
										return (
											<ListItem key={`filter${idx}`}>
												{user.length > 20 ? (
													<Tooltip title={user} arrow>
														<Typography>{user.substring(0, 20) + '...'}</Typography>
													</Tooltip>
												) : (
													<Typography>{user}</Typography>
												)}

												<Button className='cancel-btn' onClick={() => clearSearch(user)}>
													<CancelIcon />
												</Button>
											</ListItem>
										);
								})}
								{searchTextArray && searchTextArray.length > 3 && (
									<ListItem
										className='search-more'
										aria-owns={open ? 'mouse-over-popover' : undefined}
										aria-haspopup='true'
										onMouseOver={isOnHoverVisible && handleOpen}
										onMouseLeave={isOnHoverVisible && handleClose}
									>
										<Typography variant='span'>{searchTextArray.length - 3}+</Typography>
										<UserSearchListPopover
											{...props}
											open={open}
											setOpen={setOpen}
											anchorEl={anchorEl}
											setAnchorEl={setAnchorEl}
											searchTextArray={searchTextArray}
										/>
									</ListItem>
								)}
								<ListItem className='clear-all'>
									<Link onClick={() => clearSearch('all')}>{t('clearAll')}</Link>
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
					userDetail={userDetail}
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
					isCancel={modalProps.type === 'addUser' ? true : false}
				/>
			)}
		</div>
	);
}
