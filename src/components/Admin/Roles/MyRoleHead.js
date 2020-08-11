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
	AddIconWhite
} from '../../../config/svg/MyGoalSvg';
import { AddRole } from './AddRole';
import { AssignRole } from './AssignRole';
import { EditRole } from './EditRole';

export default function MyRoleHead(props) {
	const { openDrawer, handleDrawerClose, drawer } = props;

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
					<Button className="search-btn" color='primary'>
						<SearchIcon />
					</Button>
					<Button className='download-btn' color='primary'>
						<DownloadIcon />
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
