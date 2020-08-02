import React, { Fragment, useRef } from 'react';
import {
	Button,
	Typography,
	ListItemAvatar,
	ListItemText,
	ListItem,
	List,
	ClickAwayListener,
} from '@material-ui/core';
import {
	DownloadIcon,
	CreateObjective,
	AlignObjectives,
	ImportPreviousObjective,
	SearchIcon,
	AddIcon
} from '../../../config/svg/MyGoalSvg';

export default function MyRoleHead(props) {
	const getClass = () => {
		if (props.listRolesResult && props.listRolesResult.length > 0) {
			return 'global-header';
		} else if (props.listRolesSuccess) {
			return 'no-data-header';
		}
		return '';
	};
	const anchorRef = useRef(null);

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
					<Button className='add-btn' color='primary'>
						<AddIcon />
					</Button>
				</div>
			</div>
		</Fragment>
	);
}
