import React, { Fragment, useRef, useState } from 'react';
import {
	Button,
	Typography,
	ListItemAvatar,
	ListItemText,
	Divider,
	ListItem,
	List,
	makeStyles,
	Popper,
	Paper,
} from '@material-ui/core';
import '../../styles/mygoal.scss';
import {
	DownloadIcon,
	AddIcon,
	RemoveIcon,
	CreateObjective,
	AlignObjectives,
	ImportPreviousObjective,
} from '../../config/svg/MyGoalSvg';
import { ObjectiveDrawer } from './ObjectiveDrawer';

const useStyles = makeStyles((theme) => ({
	root: {
		width: '100%',
		maxWidth: '36ch',
		backgroundColor: theme.palette.background.paper,
	},
	inline: {
		display: 'inline',
	},
}));

const OkrItemLists = (props) => {
	const classes = useStyles();

	return (
		<List className={classes.root}>
			<ListItem alignItems='flex-start' onClick={(e) => props.openDrawer(e)}>
				<ListItemAvatar>
					<AlignObjectives />
				</ListItemAvatar>
				<ListItemText
					primary='Align to Objectives'
					secondary={
						<React.Fragment>
							<Typography component='span' variant='body2' className={classes.inline} color='textPrimary'>
								Align to Objectives
							</Typography>
						</React.Fragment>
					}
				/>
			</ListItem>
			<Divider variant='fullWidth' component='li' />
			<ListItem alignItems='flex-start' onClick={(e) => props.openDrawer(e)}>
				<ListItemAvatar>
					<CreateObjective />
				</ListItemAvatar>
				<ListItemText
					primary='	Create New Objective'
					secondary={
						<React.Fragment>
							<Typography component='span' variant='body2' className={classes.inline} color='textPrimary'>
								Create New Objective
							</Typography>
						</React.Fragment>
					}
				/>
			</ListItem>
			<Divider variant='fullWidth' component='li' />
			<ListItem alignItems='flex-start' onClick={(e) => props.openDrawer(e)}>
				<ListItemAvatar>
					<ImportPreviousObjective />
				</ListItemAvatar>
				<ListItemText
					primary='Import Previous Objectives'
					secondary={
						<React.Fragment>
							<Typography component='span' variant='body2' className={classes.inline} color='textPrimary'>
								Import Previous Objectives
							</Typography>
						</React.Fragment>
					}
				/>
			</ListItem>
		</List>
	);
};

export default function MyGoalHead(props) {
	const anchorRef = useRef(null);
	const { listOkrResult } = props; //.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length > 0
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [drawer, setDrawer] = useState(false);
	const open = Boolean(anchorEl);
	const id = open ? 'transitions-popper' : undefined;

	const handleToggle = (event) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
	};

	const handleClose = (event) => {
		event.preventDefault();
		event.stopPropagation();

		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setAnchorEl(null);
	};

	const getClass = () => {
		if (listOkrResult.okrRequests && listOkrResult.okrRequests.length > 0) {
			return 'my-goal-head';
		}
		return 'no-goal-head';
	};

	const openDrawer = () => {
		setDrawer(true);
	};

	const handleDrawerClose = () => {
		setDrawer(false);
	};

	return (
		<Fragment>
			<div className={getClass()}>
				<div className=''>
					{listOkrResult.okrRequests && listOkrResult.okrRequests.length > 0 && (
						<Typography variant='h2'>My Goals</Typography>
					)}
				</div>
				<div className='goal-head-action'>
					<Button className='download-btn' color='primary'>
						<DownloadIcon />
					</Button>
					<Button aria-describedby={id} className='add-btn' color='primary' ref={anchorRef} onClick={handleToggle}>
						{open ? <RemoveIcon /> : <AddIcon />}
					</Button>
					<Popper id={id} open={open} anchorEl={anchorEl} placement={'bottom-end'} transition>
						<Paper>
							<OkrItemLists openDrawer={openDrawer} />
						</Paper>
					</Popper>
				</div>
			</div>
			{drawer && <ObjectiveDrawer handleDrawerClose={handleDrawerClose} />}
		</Fragment>
	);
}
