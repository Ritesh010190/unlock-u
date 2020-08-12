import React, { Fragment, useRef, useEffect, useState } from 'react';
import {
	Button,
	Typography,
	InputBase,
	List,
	ListItem,
	Avatar,
	Link
} from '@material-ui/core';
import {
	DownloadIcon,
	SearchIcon,
	AddIconWhite
} from '../../../config/svg/MyGoalSvg';
import { AddUser } from './AddUser';
import { EditUser } from './EditUser';
import { CancelIcon } from '../../../config/svg/MyGoalSvg';

export default function MyUserHead(props) {
	const { openDrawer, handleDrawerClose, drawer, userDetail, organizationList, roleList } = props;
	return (
		<Fragment>
			<div className="global-header">
				<div className='global-head-info'>
					<Fragment>
						<div className='global-head-title'>
							<Typography variant='h2'>Users</Typography>
						</div>
						<div className='global-head-link'>

						</div>
					</Fragment>
				</div>
				<div className="user-head-action">
					<div className='global-head-action'>
						<div className="search-btn">
							<div className="search-icon">
								<SearchIcon />
							</div>
							<InputBase
								placeholder="Search…"
								inputProps={{ 'aria-label': 'search' }}
							/>
						</div>
						<Button className='download-btn' color='primary'>
							<DownloadIcon />
						</Button>
						<Button className='add-btn' color='primary' onClick={(e) => openDrawer(e, 'createUser')}>
							<AddIconWhite />
						</Button>
					</div>
					<div className='contributors-chip'>
						<List>

							<ListItem>
								<Avatar />
								<Typography>Ritesh Shrivastava</Typography>
								<Button className='cancel-btn'><CancelIcon /></Button>
							</ListItem>
							<ListItem className='clear-all'>
								<Link>Clear All</Link>
							</ListItem>
						</List>
					</div>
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
