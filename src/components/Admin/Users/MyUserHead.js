import React, { Fragment, useRef, useEffect, useState } from 'react';
import {
	Button,
	Typography,
} from '@material-ui/core';
import {
	DownloadIcon,
	SearchIcon,
	AddIcon
} from '../../../config/svg/MyGoalSvg';
import { AddUser } from './AddUser';
import { EditUser } from './EditUser';
import { BulkUserUpload } from './BulkUserUpload';

export default function MyUserHead(props) {
	const { openDrawer, handleDrawerClose, drawer, userDetail } = props;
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
				{/* Jhumur Code Start Here */}
				{/* <BulkUserUpload /> */}
				<div className='global-head-action'>
					<Button color='primary'>
						<SearchIcon />
					</Button>
					<Button className='download-btn' color='primary'>
						<DownloadIcon />
					</Button>
					<Button className='add-btn' color='primary' onClick={(e) => openDrawer(e, 'createUser')}>
						<AddIcon />
					</Button>
				</div>
			</div>
			{drawer.createUser && (
				<AddUser
					fetchUsers={props.fetchUsers}
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					{...props}
				/>
			)}
			{drawer.editUser && (
				<EditUser
					fetchUsers={props.fetchUsers}
					handleDrawerClose={handleDrawerClose}
					openDrawer={openDrawer}
					userDetail={userDetail}
					{...props}
				/>
			)}
		</Fragment>
	);
}
