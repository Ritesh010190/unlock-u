import React, { Fragment, useRef, useEffect, useState } from 'react';
import {
	Button,
	Typography,
} from '@material-ui/core';
import {
	DownloadIcon,
	CreateObjective,
	AlignObjectives,
	ImportPreviousObjective,
	SearchIcon,
	AddIcon
} from '../../../config/svg/MyGoalSvg';
import { AddUser } from './AddUser';

export default function MyUserHead(props) {

	const anchorRef = useRef(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState({
		createUser: false,
	});

	const open = Boolean(anchorEl);
	const id = open ? 'transitions-popper' : undefined;

	const handleToggle = (event) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
	};

	const closePopup = () => {
		setAnchorEl(null);
	};


	const handleDrawerClose = (e, status) => {
		if (status === 'success') {
			props.fetchUsers();
			props.updateStatus();
		}
		setDrawer({
			createUser: false,
		});
	};
	const openDrawer = (e, type) => {
		closePopup();
		if (type === 'createUser') {
			//props.openAddKeyResult(e, false, '', 'createUser');
			setDrawer({
				createUser: true,
			});
		}
	};

	const getClass = () => {
		if (props.listUsersResult && props.listUsersResult.length > 0) {
			return 'global-header';
		} else if (props.listUsersSuccess) {
			return 'no-data-header';
		}
		return '';
	};

	return (
		<Fragment>
			{/* <div className={getClass()}> */}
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
