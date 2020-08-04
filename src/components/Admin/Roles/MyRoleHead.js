import React, { Fragment, useRef, useEffect, useState} from 'react';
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
import { AddRole } from './AddRole';

export default function MyRoleHead(props) {
	
	const anchorRef = useRef(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState({
		createRole: false,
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
			props.fetchRoles();
			props.updateStatus();
		}
		setDrawer({
			createRole: false,
		});
	};
	const openDrawer = (e, type) => {
		closePopup();
		if (type === 'createRole') {
			//props.openAddKeyResult(e, false, '', 'createRole');
			setDrawer({
				createRole: true,
			});
		}
	};

	const getClass = () => {
		if (props.listRolesResult && props.listRolesResult.length > 0) {
			return 'global-header';
		} else if (props.listRolesSuccess) {
			return 'no-data-header';
		}
		return '';
	};

	return (
		<Fragment>
			{/* <div className=""{getClass()}> */}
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
					<Button color='primary'>
						<SearchIcon />
					</Button>
					<Button className='download-btn' color='primary'>
						<DownloadIcon />
					</Button>
					<Button className='add-btn' color='primary' onClick={(e) => openDrawer(e, 'createRole')}>
						<AddIcon />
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
		</Fragment>
	);
}
