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

const OkrItemLists = (props) => {
	return (
		<ClickAwayListener >
			<List>
				<ListItem >
					<ListItemAvatar>
						<AlignObjectives />
					</ListItemAvatar>
					<ListItemText
						primary='Align to Objectives'
						secondary={
							<Fragment>
								<Typography component='span' variant='body2' color='textPrimary'>
									Align to Objectives
								</Typography>
							</Fragment>
						}
					/>
				</ListItem>
				<ListItem >
					<ListItemAvatar>
						<CreateObjective />
					</ListItemAvatar>
					<ListItemText
						primary='Create New Objective'
						secondary={
							<Fragment>
								<Typography component='span' variant='body2' color='textPrimary'>
									Create New Objective
								</Typography>
							</Fragment>
						}
					/>
				</ListItem>
				<ListItem >
					<ListItemAvatar>
						<ImportPreviousObjective />
					</ListItemAvatar>
					<ListItemText
						primary='Import Previous Objectives'
						secondary={
							<Fragment>
								<Typography component='span' variant='body2' color='textPrimary'>
									Import Previous Objectives
								</Typography>
							</Fragment>
						}
					/>
				</ListItem>
			</List>
		</ClickAwayListener>
	);
};

export default function MyOrgHead(props) {
	const getClass = () => {
		if (props.listOrgResult && props.listOrgResult.length > 0) {
			return 'my-goal-head';
		} else if (props.listOrgSuccess) {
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
							<Typography variant='h2'>Organization</Typography>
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
