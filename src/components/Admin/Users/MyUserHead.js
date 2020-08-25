import React, { Fragment, useRef, useState } from 'react';
import { Button, Typography, InputBase, List, ListItem, Link, Popper, Grow, ClickAwayListener, Paper, MenuList, MenuItem } from '@material-ui/core';
import { SearchIcon, AddIconWhite, CancelIcon } from '../../../config/svg/MyGoalSvg';
import { AddUser } from './AddUser';
import { EditUser } from './EditUser';
import { ChangeRole } from './ChangeRole';
import { ChangeOrganization } from './ChangeOrganization';
import { ChangeReportingTo } from './ChangeReportingTo';
import { BulkUserUpload } from './BulkUserUpload';
import { EditIcon, DeleteIconWhite } from '../../../config/svg/UserSvg';
import { JsonToExcel } from 'react-json-excel';
import { ArrowIcon } from '../../../config/svg/GlobalSvg';

export default function MyUserHead(props) {
	const {
		openDrawer, handleDrawerClose, drawer,
		checkUserSelected,
		organizationList, roleList, userList, checkedUserId, userDetail,
		searchTextArray, handleSearch, clearSearch,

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
	const [designationList, setDesignationList] = useState(["sdsdsd","Senior Analyst – Presales","Senior Cloud Engineer","Senior Consultant - Strategy  Business Developmen","Senior Creative Designer","Senior Data Scientist","Senior DevOps Engineer","Senior Engineer – Audio","Senior Engineer – IT Tech Support","Senior Executive - Accounts","Senior Executive – Business Development","Senior Executive – Digital Marketing","Senior Executive – Front Desk","Senior Executive – Marketing","Senior Executive – Resourcing","Senior Executive – Sales Operations","Senior Executive – Talent Development","Senior Graphic Designer","Senior HTML Developer","Senior iOS Developer","Senior Lead QA","Senior Learning Experience Architect","Senior Learning Solution Architect","Senior Manager - Accounts","Senior Manager – Business Development","Senior Manager – Human Resources","Senior Manager - IT Systems and Networks","Senior Manager - Marketing","Senior Manager - Marketing Operations","Senior Manager – Strategy  Client Partnerships","Senior Manager- Operations","Senior Media Developer","Senior Media Programmer","Senior Program Manager - Learning Talent and Training Delivery.","Senior Project Manager","Senior Project Manager-Learning","Senior QA Engineer","Senior Resource Manager","Senior Software Engineer","Senior System Support Engineer","Senior Technical Lead","Senior Technical Manager","Senior UI Designer","Senior UI Developer","Senior UX/ UI Designer","Senior Vice President","Senior Vice President-Sales  Recruiting","Senior Web Developer","Senior\u00A0Media Programmer","Senior\u00A0Training Coordinator","Software Developer","Software Engineer","Solution Architect","Sr. VP – Cloud Services","Storyline Developer","string","System Administrator"]);
	const fetchDesignation = async (e) => {
		const { target } = e;
		let resp = await props.getDesignation(`designation=${target.value}`);
		if (resp.data.status === 200) {
			//setDesignationList(resp.data.entityList);
		}
	}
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
			"firstName": "First Name",
			"LastName": "Last Name",
			"emailId": "Email Id",
			"roleName": "Role Name",
			"organisationName": "Organisation Name",
			"employeeCode": "Employee Code",
			"designation": "Designation",
			"reportingToFirstName": "Reporting To FirstName",
			"reportingToLastName": "Reporting To LastName",
			"reportingToDesignation": "Reporting To Designation",
		},
		style = {
			padding: "5px"
		},
		text = "";
	/*============ Download User List End ============*/

	return (
		<Fragment>
			<div className='global-header'>
				<div className='global-head-info'>
					<Fragment>
						<div className='global-head-title'>
							<Typography variant='h2'>Users</Typography>
						</div>
						<div className='user-list-actions'>
							<div className="user-action-dropdown">
								<Button className="edit-icon" onClick={handleActionListToggle}><EditIcon /><ArrowIcon /></Button>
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
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeRole')}>Change Role</MenuItem>
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeOrg')}>Change Organization</MenuItem>
														<MenuItem onClick={(e) => checkUserSelected(e, 'changeReportingTo')}>Change Reporting</MenuItem>
													</MenuList>
												</Paper>
											</ClickAwayListener>
										</Grow>
									)}
								</Popper>
							</div>
							{/* <div className="user-action-dropdown">
								<Button onClick={(e) => checkUserSelected(e, 'changeRole')}>Change Role</Button>
							</div>
							<div className="user-action-dropdown">
								<Button onClick={(e) => checkUserSelected(e, 'changeOrg')}>Change Organization</Button>
							</div>
							<div className="user-action-dropdown">
								<Button onClick={(e) => checkUserSelected(e, 'changeReportingTo')}>Change Reporting</Button>
							</div> */}
							{/* <div className="user-lock">
								<Button className="user-lock-btn" onClick={(e) => checkUserSelected(e, 'lockMultipleUser')}><LockIcon /></Button>
							</div> */}
							<div className="user-delete">
								<Button className="delete-btn" onClick={(e) => checkUserSelected(e, 'deleteUser')}><DeleteIconWhite /></Button>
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
						{userList && userList.length > 0 &&
							<JsonToExcel
								data={userList}
								className={className}
								filename={filename}
								fields={fields}
								style={style}
								text={text}
							/>
						}
						<Button className='add-btn' color='primary' onClick={(e) => openDrawer(e, 'createUser')}>
							<AddIconWhite />
						</Button>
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
					fetchDesignation={fetchDesignation}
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
					{...props}
				/>
			)}
			{drawer.changeRole && (
				<ChangeRole
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					checkedUserId={checkedUserId}
					roleList={roleList}
					{...props}
				/>
			)}
			{drawer.changeOrg && (
				<ChangeOrganization
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					checkedUserId={checkedUserId}
					organizationList={organizationList}
					{...props}
				/>
			)}
			{drawer.changeReportingTo && (
				<ChangeReportingTo
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					checkedUserId={checkedUserId}
					{...props}
				/>
			)}
			{drawer.bulkUpload && (
				<BulkUserUpload
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					{...props}
				/>
			)}
		</Fragment>
	);
}
