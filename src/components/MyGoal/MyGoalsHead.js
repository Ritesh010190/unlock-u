import React, { Fragment, useRef, useState } from 'react';
import {
	Button,
	Typography,
	ListItemAvatar,
	ListItemText,
	ListItem,
	List,
	Popper,
	Paper,
	Grow,
	Link,
	ClickAwayListener,
} from '@material-ui/core';
import {
	DownloadIcon,
	AddIcon,
	RemoveIcon,
	CreateObjective,
	AlignObjectives,
	ImportPreviousObjective,
	FilterIcon,
	ArrowIcon,
} from '../../config/svg/MyGoalSvg';
import { ObjectiveDrawer } from './ObjectiveDrawer';

const OkrItemLists = (props) => {
	return (
		<ClickAwayListener onClickAway={() => props.closePopup()}>
			<List>
				<ListItem onClick={(e) => props.openDrawer(e)}>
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
				<ListItem onClick={(e) => props.openDrawer(e)}>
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
				<ListItem onClick={(e) => props.openDrawer(e)}>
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

export default function MyGoalHead(props) {
	const anchorRef = useRef(null);
	const { listOkrResult, listOkrSuccess } = props; //.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length > 0
	const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState(false);
	const open = Boolean(anchorEl);
	const id = open ? 'transitions-popper' : undefined;

	const handleToggle = (event) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
	};

	const closePopup = () => {
		setAnchorEl(null);
	};

	const getClass = () => {
		if (listOkrResult.myGoalOkrResponses && listOkrResult.myGoalOkrResponses.length > 0) {
			return 'my-goal-head';
		} else if (listOkrSuccess) {
			return 'no-goal-head';
		}
		return '';
	};

	const openDrawer = () => {
		setDrawer(true);
	};

	const handleDrawerClose = () => {
		setDrawer(false);
	};

	return (
		<Fragment>
			{listOkrSuccess && (
				<div className={getClass()}>
					{props.listOkrResult.myGoalOkrResponses && props.listOkrResult.myGoalOkrResponses.length > 0 &&
					<div className='goal-head-info'>
						<Fragment>
							<div className='goal-head-title'>
								<Typography variant='h2'>My Goals</Typography>
								<List className=''>
									<ListItem>
										<ListItemText>
											<Typography>
												Objectives <span>{listOkrResult.okrCount}</span>
											</Typography>
										</ListItemText>
									</ListItem>
									<ListItem>
										<ListItemText>
											<Typography>
												Key Results <span>{listOkrResult.keyCount}</span>
											</Typography>
										</ListItemText>
									</ListItem>
								</List>
							</div>
							<div className='goal-head-link'>
								<Link onClick={props.expandAllObjective}>
									<ArrowIcon /> Expand All
								</Link>
								<Button className='filter-btn' color='primary'>
									<FilterIcon />
								</Button>
							</div>
						</Fragment>
					</div>
					}
					<div className='goal-head-action'>
						<Button className='download-btn' color='primary'>
							<DownloadIcon />
						</Button>
						<Button
							aria-describedby={id}
							className={open ? 'add-btn active' : 'add-btn'}
							color='primary'
							ref={anchorRef}
							onClick={handleToggle}
						>
							<AddIcon />
						</Button>
						<Popper
							className='my-goal-actions'
							id={id}
							open={open}
							anchorEl={anchorEl}
							placement={'bottom-end'}
							transition
						>
							{({ TransitionProps }) => (
								<Grow {...TransitionProps}>
									<Paper>
										<OkrItemLists openDrawer={openDrawer} closePopup={closePopup} />
									</Paper>
								</Grow>
							)}
						</Popper>
					</div>
				</div>
			)}
			{drawer && <ObjectiveDrawer handleDrawerClose={handleDrawerClose} {...props} />}
		</Fragment>
	);
}
