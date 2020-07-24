/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useRef, useEffect } from 'react';
import { useSnackbar } from 'notistack';
import { Drawer, IconButton, Popper, Grow, Paper, ClickAwayListener, MenuList, MenuItem } from '@material-ui/core';
import { KebabIcon } from '../../config/svg/MyGoalSvg';
import AskFeedback from '../Feedback/AskFeedback';
import ViewFeedback from '../Feedback/ViewFeedback';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import AlertDialog from '../Common/Dialog';
import { useTranslation } from 'react-i18next';
import { createUUID } from '../../config/utils';

const FeedbackMenu = (props) => {
	const [open, setOpen] = useState(false);
	const anchorRef = useRef(null);

	const handleToggle = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setOpen((prev) => !prev);
	};

	const handleClose = (event) => {
		event.preventDefault();
		event.stopPropagation();

		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpen(false);
	};

	const { currentUser, userDetail, type, id, objective, isLocked } = props;

	return (
		<Fragment>
			<IconButton
				ref={anchorRef}
				aria-controls={open ? 'menu-list-grow' : undefined}
				aria-haspopup='true'
				onClick={handleToggle}
			>
				<KebabIcon />
			</IconButton>
			<Popper className='feedback-menu-list' open={open} anchorEl={anchorRef.current} placement='bottom-end' transition>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList autoFocusItem={open} id='menu-list-grow' key={createUUID()}>
									{!currentUser &&
										type === 'okr' &&
										!isLocked && [
											<MenuItem
												key={`menu_${createUUID()}`}
												onClick={(e) => props.openAddKeyResult(e, true, objective, 'editOkr', type, id)}
											>
												Edit Objective
											</MenuItem>,
											<MenuItem
												key={`menu_${createUUID()}`}
												onClick={(e) => props.openAddKeyResult(e, true, objective, 'addKey', type, id)}
											>
												Add Key Result
											</MenuItem>,
										]}
									{!currentUser && type === 'kr' && !isLocked && (
										<MenuItem onClick={(e) => props.openAddKeyResult(e, true, objective, 'editKey', type, id)}>
											Edit Key Result
										</MenuItem>
									)}
									{!currentUser && !isLocked && (
										<MenuItem onClick={() => props.handleDeleteObjective(id, type)}>Delete</MenuItem>
									)}
									{!currentUser && !isLocked && type === 'kr' ? (
										<MenuItem onClick={(e) => props.openAddKeyResult(e, true, objective, 'assignKr', type, id)}>
											Assign to
										</MenuItem>
									) : (
										!currentUser &&
										!isLocked && (
											<MenuItem onClick={(e) => props.openAddKeyResult(e, true, objective, 'assignOkr', type, id)}>
												Assign to
											</MenuItem>
										)
									)}

									{!currentUser && <MenuItem onClick={(e) => props.handleAskFeedback(e)}>Ask Feedback</MenuItem>}
									{currentUser && userDetail.employeeId !== (currentUser && currentUser.employeeId) && (
										<MenuItem onClick={props.handleGiveFeedback}>Give Feedback</MenuItem>
									)}
									{<MenuItem onClick={props.handleViewFeedback}>View Feedback</MenuItem>}
									<MenuItem onClick={props.handleRequestOneOnOne}>Request 1:1</MenuItem>
									<MenuItem>View Alignment map</MenuItem>
								</MenuList>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};

export default function Feedback(props) {
	const [openAskFeedback, setOpenAskFeedback] = useState(false);
	const [openGiveFeedback, setOpenGiveFeedback] = useState(false);
	const [openRequestOneOnOne, setOpenRequestOneOnOne] = useState(false);
	const [openViewFeedback, setOpenViewFeedback] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [modalWaringOpen, setWarningModalOpen] = useState(false);

	const { enqueueSnackbar } = useSnackbar();

	const [feedbackDetail, setFeedbackDetail] = useState({ id: 0, employeeId: 0 });
	const {
		openAddKeyResult,
		resetFeedback,
		askFeedbackStatus,
		giveFeedbackStatus,
		handleDeleteObjective,
		feedbackOneOnOneStatus,
		objective,
		isLocked,
		feedbackRedirection,
		showGiveFeedback,
		notificationBy,
		resetNotificationData,
		commentFeedbackStatus,
	} = props;

	useEffect(() => {
		if (giveFeedbackStatus === 'success' || askFeedbackStatus === 'success') {
			handleFeedbackClose();
		} else if (feedbackOneOnOneStatus === 'success') {
			if (feedbackDetail.type !== 1) {
				handleFeedbackClose();
			}
		}
	}, [giveFeedbackStatus, askFeedbackStatus, feedbackOneOnOneStatus]);

	useEffect(() => {
		if (giveFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has given successfully', { variant: 'success' });
		} else if (giveFeedbackStatus === 'error') {
			enqueueSnackbar('Error while giving feedback', { variant: 'error' });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) {}
		};
	}, [giveFeedbackStatus]);

	useEffect(() => {
		if (askFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has requested successfully', { variant: 'success', autoHideDuration: 3000 });
		} else if (askFeedbackStatus === 'error') {
			enqueueSnackbar('Error while requesting feedback', { variant: 'error', autoHideDuration: 3000 });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) {}
		};
	}, [askFeedbackStatus]);

	useEffect(() => {
		if (feedbackOneOnOneStatus === 'success') {
			enqueueSnackbar('Request 1:1 has raised successfully', { variant: 'success', autoHideDuration: 3000 });
		} else if (feedbackOneOnOneStatus === 'error') {
			enqueueSnackbar('Error while raising Request 1:1', { variant: 'error', autoHideDuration: 3000 });
		}
	}, [feedbackOneOnOneStatus]);

	useEffect(() => {
		if (commentFeedbackStatus === 'success') {
			enqueueSnackbar('Comment added successfully', { variant: 'success', autoHideDuration: 3000 });
		} else if (commentFeedbackStatus === 'error') {
			enqueueSnackbar('Error while adding comment', { variant: 'error', autoHideDuration: 3000 });
		}
	}, [commentFeedbackStatus]);

	useEffect(() => {
		if (showGiveFeedback && parseInt(showGiveFeedback) === 1) {
			console.log(showGiveFeedback, 'showGiveFeedback');
			handleGiveFeedback();
		} else if (showGiveFeedback && parseInt(showGiveFeedback) === 2) {
			handleViewFeedback();
		}
	}, [showGiveFeedback]);

	const handleClose = () => {
		//	resetNotificationData();
		//===
	};

	const handleAskFeedback = (e) => {
		e.preventDefault();
		e.stopPropagation();
		resetFeedback();
		handleClose();
		setOpenAskFeedback(true);
		setOpenGiveFeedback(false);
		setOpenViewFeedback(false);
		setOpenRequestOneOnOne(false);
	};
	const handleGiveFeedback = (e) => {
		//	e.preventDefault();
		//	e.stopPropagation();
		resetFeedback();
		handleClose();
		setOpenGiveFeedback(true);
		setOpenAskFeedback(false);
		setOpenViewFeedback(false);
		setOpenRequestOneOnOne(false);
	};
	const handleViewFeedback = (e) => {
		//	e.preventDefault();
		//	e.stopPropagation();
		resetFeedback();
		handleClose();
		setOpenViewFeedback(true);
		setOpenGiveFeedback(false);
		setOpenAskFeedback(false);
		setOpenRequestOneOnOne(false);
	};

	const handleRequestOneOnOne = (e) => {
		e.preventDefault();
		e.stopPropagation();
		resetFeedback();
		handleClose();
		// setOpenViewFeedback(false);
		setOpenGiveFeedback(false);
		setOpenAskFeedback(false);
		setOpenRequestOneOnOne(true);
	};
	// eslint-disable-next-line no-restricted-globals
	const handleFeedbackClose = (e = event) => {
		handleClose();
		setOpenAskFeedback(false);
		setOpenGiveFeedback(false);
		setOpenViewFeedback(false);
		setOpenRequestOneOnOne(false);
		// resetFeedback();
		if (showGiveFeedback) {
			try {
				resetNotificationData();
			} catch (e) {}
		}
		//=== on close right section
		//=== reset feedback data
	};

	const handleRequestOnToOne = (e, typeId, id, employeeId, message, type) => {
		e.preventDefault();
		e.stopPropagation();
		setFeedbackDetail({ typeId, id, employeeId, message, type });
		setOpenAskFeedback(false);
		setOpenGiveFeedback(false);
		setModalOpen(true);
	};
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		e.stopPropagation();
		const { userDetail } = props;
		if (type === 1) {
			const data = {
				requestId: feedbackDetail.id,
				requestType: feedbackDetail.typeId,
				requstedTo: feedbackDetail.employeeId,
				requestedFrom: userDetail.employeeId,
				onetoOneRemark: feedbackDetail.message
					? feedbackDetail.message
					: 'Thank you for the feedback. Can I request you for a 1 on 1?',
			};
			setModalOpen(false);
			props.requestOneToOneFeedback(data);
		}
		setModalOpen(false);
	};

	const handleDrawerConfirmation = (event) => {
		setWarningModalOpen(true);
	};

	const handleWaringCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			handleFeedbackClose(e);
			try {
				resetNotificationData();
			} catch (e) {}
		}
		setWarningModalOpen(false);
	};

	const { t } = useTranslation();

	return (
		<Fragment>
			{!feedbackRedirection && (
				<FeedbackMenu
					handleAskFeedback={handleAskFeedback}
					handleGiveFeedback={handleGiveFeedback}
					handleViewFeedback={handleViewFeedback}
					handleRequestOnToOne={handleRequestOnToOne}
					handleRequestOneOnOne={handleRequestOneOnOne}
					handleDeleteObjective={handleDeleteObjective}
					openAddKeyResult={openAddKeyResult}
					objective={objective}
					isLocked={isLocked}
					{...props}
				/>
			)}

			<Drawer className='okr-drawer' anchor='right' open={openAskFeedback}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<AskFeedback
					isAskFeedback={true}
					requestOneOnOne={false}
					{...props}
					handleFeedbackClose={handleFeedbackClose}
					handleDrawerConfirmation={handleDrawerConfirmation}
				/>
			</Drawer>
			<Drawer className='okr-drawer' anchor='right' open={openGiveFeedback}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<AskFeedback
					isAskFeedback={false}
					requestOneOnOne={false}
					{...props}
					handleFeedbackClose={handleFeedbackClose}
					handleDrawerConfirmation={handleDrawerConfirmation}
					notificationBy={notificationBy}
				/>
			</Drawer>
			<Drawer className='okr-drawer' anchor='right' open={openRequestOneOnOne}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<AskFeedback
					isAskFeedback={false}
					requestOneOnOne={true}
					{...props}
					handleFeedbackClose={handleFeedbackClose}
					handleRequestOnToOne={handleRequestOnToOne}
					handleDrawerConfirmation={handleDrawerConfirmation}
				/>
			</Drawer>
			<Drawer className='okr-drawer' anchor='right' open={openViewFeedback}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<ViewFeedback
					{...props}
					handleFeedbackClose={handleFeedbackClose}
					handleRequestOnToOne={handleRequestOnToOne}
					handleDrawerConfirmation={handleDrawerConfirmation}
				/>
			</Drawer>

			{modalOpen && (
				<AlertDialog
					module='oneToOne'
					message={t('requestOnToOneMsg')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
			{modalWaringOpen && (
				<AlertDialog
					module='mygoal'
					message={'You have unsaved items. Are you sure you want cancel it?'}
					handleCloseModal={handleWaringCloseModal}
					modalOpen={modalWaringOpen}
				/>
			)}
		</Fragment>
	);
}
