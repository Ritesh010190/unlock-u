import React, { Fragment, useRef, useEffect, useState } from 'react';
import {
	Button,
	Typography,
	InputBase,
} from '@material-ui/core';
import {
	DownloadIcon,
	SearchIcon,
	AddIconWhite
} from '../../../config/svg/MyGoalSvg';
import { AddRole } from './AddRole';
import { AssignRole } from './AssignRole';
import { EditRole } from './EditRole';
import { JsonToExcel } from 'react-json-excel';

export default function MyRoleHead(props) {
	const { openDrawer, handleDrawerClose, drawer, handleSearch,roleList } = props;

	const [searchValue, setSearchValue] = useState('');
	const handleChange = (e) => {
		handleSearch(e.target.value);
		setSearchValue(e.target.value);
	};
	const searchClicked = (e) => {
		if (e.key === 'Enter') {
			setSearchValue('');
		}
	};
	/*============ Download User List ================*/
	const className = 'download-icon',
		filename = 'RoleList',
		fields = {
			"roleName": "Role Name",
			"roleDescription": "Role Description",
			"status": "Status",
			"totalAssignedUsers": "Total Assigned Users",
		},
		style = {
			padding: "5px"
		},
		data = roleList,
		text = "Download Roles";
	/*============ Download User List End ============*/
	return (
		<Fragment>
			<div className="global-header">
				<div className='global-head-info'>
					<Fragment>
						<div className='global-head-title'>
							<Typography variant='h2'>Roles</Typography>
						</div>
						<div className='global-head-link'>

						</div>
					</Fragment>
				</div>

				<div className='global-head-action'>
					<div className="search-btn">
						<div className="search-icon">
							<SearchIcon/>
						</div>
						<InputBase
							placeholder="Search…"
							value={searchValue}
							onChange={(e) => handleChange(e)}
							onKeyDown={(e) => searchClicked(e)}
							inputProps={{ 'aria-label': 'search' }}
						/>
					</div>
					<Button className='download-btn' color='primary'>
						{/* <DownloadIcon /> */}
						{ roleList && roleList.length > 0 &&
								<JsonToExcel
									data={roleList}
									className={className}
									filename={filename}
									fields={fields}
									style={style}
									text={text}
								/>
							}
					</Button>
					<Button className='add-btn' color='primary' onClick={(e) => openDrawer(e, 'createRole')}>
						<AddIconWhite />
					</Button>
				</div>
			</div>
			{drawer.createRole && (
				<AddRole
					fetchRoles={props.fetchRoles}
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					{...props}
				/>
			)}
			{drawer.assignRole && (
				<AssignRole
					handleDrawerClose={handleDrawerClose}
					roleDetail={props.roleDetail}
					openDrawer={openDrawer}
					{...props}
				/>
			)}
			{drawer.editRole && (
				<EditRole
					roleDetail={props.roleDetail}
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					{...props}
				/>
			)}
		</Fragment>
	);
}
