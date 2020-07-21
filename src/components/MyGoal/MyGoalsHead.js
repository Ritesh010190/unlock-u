import React, { Fragment, useRef, useState, useEffect } from 'react';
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
	CreateObjective,
	AlignObjectives,
	ImportPreviousObjective,
	FilterIcon,
	ArrowIcon,
	DownArrowIcon,
	LockIcon,
} from '../../config/svg/MyGoalSvg';
import { AlignObjective } from './AlignObjective';
import { AddObjective } from './AddObjective';
import { ImportObjective } from './ImportObjective';
import OkrFilter from './OkrFilter';
import { setLocalStorageItem } from '../../services/StorageService';

const OkrItemLists = (props) => {
	return (
		<ClickAwayListener onClickAway={() => props.closePopup()}>
			<List>
				<ListItem onClick={(e) => props.openDrawer(e, 'alignObjective')}>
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
				<ListItem onClick={(e) => props.openDrawer(e, 'createObjective')}>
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
				<ListItem onClick={(e) => props.openDrawer(e, 'importObjective')}>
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
	const { listOkrResult, listOkrSuccess, openKeyResult, sendUnlockRequest } = props; //.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length > 0
	const [anchorEl, setAnchorEl] = useState(null);
	const [drawer, setDrawer] = useState({
		alignObjective: false,
		createObjective: false,
		importObjective: false,
	});

	useEffect(() => {
		if (openKeyResult.open) {
			setDrawer({ ...drawer, createObjective: true });
		}
		//eslint-disable-next-line react-hooks/exhaustive-deps
	}, [openKeyResult]);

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

	const openDrawer = (e, type) => {
		const maxGoalObjectiveId = Math.max(...listOkrResult.myGoalOkrResponses.map((o) => o.goalObjectiveId), 0);
		setLocalStorageItem('maxGoalObjectiveId', maxGoalObjectiveId);
		closePopup();
		props.updateStatus();
		if (type === 'alignObjective') {
			setDrawer({
				alignObjective: true,
				createObjective: false,
				importObjective: false,
			});
		} else if (type === 'createObjective') {
			props.openAddKeyResult(e, false, '', 'addObjective');

			setDrawer({
				alignObjective: false,
				createObjective: true,
				importObjective: false,
			});
		} else if (type === 'importObjective') {
			setDrawer({
				alignObjective: false,
				createObjective: false,
				importObjective: true,
			});
		}
	};

	const handleDrawerClose = (e, status) => {
		props.openAddKeyResult(e, false, '', '');
		if (status === 'success') {
			props.fetchOkr();
			props.updateStatus();
		}
		setDrawer({
			alignObjective: false,
			createObjective: false,
			importObjective: false,
		});
	};

	return (
		<Fragment>
			{listOkrSuccess && (
				<div className={getClass()}>
					{listOkrResult.myGoalOkrResponses && listOkrResult.myGoalOkrResponses.length > 0 && (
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
										{props.expandAll ? <ArrowIcon /> : <DownArrowIcon />} Expand All
									</Link>
									{/* <Button className='filter-btn' color='primary' onClick={props.filterList}>
										<FilterIcon />
									</Button> */}
									<OkrFilter
										{...props}
										clearAllFilter={props.clearAllFilter}
										uncheckFilterCondition={props.uncheckFilterCondition}
										filterCondition={props.filterCondition}
										filterList={props.filterList}
									/>
								</div>
							</Fragment>
						</div>
					)}
					<div className='goal-head-action'>
						{listOkrResult.isLocked && (
							<Button className='download-btn' onClick={sendUnlockRequest}>
								<LockIcon />
							</Button>
						)}
						<Button className='download-btn' color='primary'>
							<DownloadIcon />
						</Button>
						{!listOkrResult.isLocked && (
							<Button
								aria-describedby={id}
								className={open ? 'add-btn active' : 'add-btn'}
								color='primary'
								ref={anchorRef}
								onClick={handleToggle}
							>
								<AddIcon />
							</Button>
						)}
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

			{drawer.alignObjective && (
				<AlignObjective
					fetchOkr={props.fetchOkr}
					openDrawer={openDrawer}
					handleDrawerClose={handleDrawerClose}
					{...props}
				/>
			)}
			{drawer.createObjective && (
				<AddObjective
					fetchOkr={props.fetchOkr}
					handleDrawerClose={handleDrawerClose}
					addKey={openKeyResult}
					openDrawer={openDrawer}
					objective={openKeyResult.objective}
					{...props}
				/>
			)}
			{drawer.importObjective && (
				<ImportObjective
					fetchOkr={props.fetchOkr}
					openDrawer={openDrawer}
					handleDrawerClose={handleDrawerClose}
					{...props}
				/>
			)}
		</Fragment>
	);
}
