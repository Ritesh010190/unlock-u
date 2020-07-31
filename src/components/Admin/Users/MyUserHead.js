import React, { Fragment, useRef} from 'react';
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

export default function MyUserHead(props) {
	const getClass = () => {
		if (props.listUsersResult && props.listUsersResult.length > 0) {
			return 'my-goal-head';
		} else if (props.listUsersSuccess) {
			return 'no-goal-head';
		}
		return '';
	};
	const anchorRef = useRef(null);
	
	return (
		<Fragment>
			<div className={getClass()}>
				<div className='goal-head-info'>
					<Fragment>
						<div className='goal-head-title'>
							<Typography variant='h2'>Users</Typography>
						</div>
						<div className='goal-head-link'>
							
						</div>
					</Fragment>
				</div>
				
				<div className='goal-head-action'>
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
