import React, { Fragment, useRef, useEffect, useState } from 'react';
import { Button, Typography, InputBase, List, ListItem, Link } from '@material-ui/core';
import { DownloadIcon, SearchIcon, AddIconWhite, CancelIcon } from '../../../config/svg/MyGoalSvg';
import { ArrowIcon, DownArrowIcon } from '../../../config/svg/globalSvg';
import { AddUser } from './AddUser';
import { EditUser } from './EditUser';
import { DeleteIconWhite, LockIcon, EditIcon } from '../../../config/svg/UserSvg';
import { JsonToExcel } from 'react-json-excel';

export default function MyUserHead(props) {
	const {
		openDrawer,
		handleDrawerClose,
		drawer,
		userDetail,
		deleteSelectedUser,
		lockSelectedUser,
		organizationList,
		roleList,
		searchTextArray,
		handleSearch,
		clearSearch,
		userList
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
		data = userList,
		text = "Download Users";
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
								<Button className="edit-icon"><EditIcon /><ArrowIcon /></Button>
							</div>
							<div className="user-lock">
								<Button className="user-lock-btn" onClick={(e) => lockSelectedUser()}><LockIcon /></Button>
							</div>
							<div className="user-delete">
								<Button className="delete-btn" onClick={(e) => deleteSelectedUser()}><DeleteIconWhite /></Button>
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
						{/* <DownloadIcon />   onClick={(e) => deleteSelectedUser()} */}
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
					{...props}
				/>
			)}
		</Fragment>
	);
}
