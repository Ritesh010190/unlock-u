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

export default function MyUserHead(props) {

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
		</Fragment>
	);
}
