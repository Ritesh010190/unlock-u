/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useRef, useEffect } from 'react';
import { Drawer, IconButton, Popper, Grow, Paper, ClickAwayListener, MenuList, MenuItem } from '@material-ui/core';
import { KebabIcon } from '../../config/svg/MyGoalSvg';
import AskFeedback from '../Feedback/AskFeedback';
import ViewFeedback from '../Feedback/ViewFeedback';
import { SystemAlert } from '../Common/SystemAlert';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import AlertDialog from '../Common/Dialog';
import { useTranslation } from 'react-i18next';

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

	const { currentUser, userDetail } = props;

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
			<Popper className='feedback-menu-list' open={open} anchorEl={anchorRef.current} transition>
				{({ TransitionProps, placement }) => (
					<Grow
						{...TransitionProps}
						style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
					>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList autoFocusItem={open} id='menu-list-grow'>
									{!currentUser && <MenuItem onClick={(e) => props.handleAskFeedback(e)}>Ask Feedback</MenuItem>}
									{currentUser && userDetail.employeeId !== (currentUser && currentUser.employeeId) && (
										<MenuItem onClick={props.handleGiveFeedback}>Give Feedback</MenuItem>
									)}
									{<MenuItem onClick={props.handleViewFeedback}>View Feedback</MenuItem>}
									{/**currentUser && userDetail.employeeId !== (currentUser && currentUser.employeeId) && (
										<MenuItem onClick={handleRequest}>Request 1:1</MenuItem>
									)**/}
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
	const [openViewFeedback, setOpenViewFeedback] = useState(false);
	const [openAlert, setOpenAlert] = useState({ type: '', message: '', open: false });
	const { giveFeedbackStatus, askFeedbackStatus, resetFeedback, feedbackOneOnOneStatus, commentFeedbackStatus } = props;
	const [modalOpen, setModalOpen] = useState(false);
	const [feedbackDetail, setFeedbackDetail] = useState({ id: 0, employeeId: 0 });

	useEffect(() => {
		console.log(giveFeedbackStatus, 'give');

		if (giveFeedbackStatus === 'success') {
			setOpenAlert({ type: 'success', message: 'Feedback has given successfully', open: true });
		} else if (giveFeedbackStatus === 'error') {
			setOpenAlert({ type: 'error', message: 'Error while giving feedback', open: true });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) {}
		};
	}, [giveFeedbackStatus]);

	useEffect(() => {
		console.log(askFeedbackStatus, 'ask');

		if (askFeedbackStatus === 'success') {
			setOpenAlert({ type: 'success', message: 'Feedback has requested successfully', open: true });
		} else if (askFeedbackStatus === 'error') {
			setOpenAlert({ type: 'error', message: 'Error while requesting feedback', open: true });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) {}
		};
	}, [askFeedbackStatus]);

	useEffect(() => {
		console.log(feedbackOneOnOneStatus);
		if (feedbackOneOnOneStatus === 'success') {
			setOpenAlert({ type: 'success', message: 'Request 1:1 has raised successfully', open: true });
		} else if (feedbackOneOnOneStatus === 'error') {
			setOpenAlert({ type: 'error', message: 'Error while raising Request 1:1', open: true });
		}
	}, [feedbackOneOnOneStatus]);

	useEffect(() => {
		if (commentFeedbackStatus === 'success') {
			setOpenAlert({ type: 'success', message: 'Comment added successfully', open: true });
		} else if (commentFeedbackStatus === 'error') {
			setOpenAlert({ type: 'error', message: 'Error while adding comment', open: true });
		}
	}, [commentFeedbackStatus]);

	const handleClose = () => {
		setOpenAlert({ type: '', message: '', open: false });
	};

	const handleAskFeedback = (e) => {
		e.preventDefault();
		e.stopPropagation();
		resetFeedback();
		handleClose();
		setOpenAskFeedback(true);
		setOpenGiveFeedback(false);
		setOpenViewFeedback(false);
	};
	const handleGiveFeedback = (e) => {
		e.preventDefault();
		e.stopPropagation();
		resetFeedback();
		handleClose();
		setOpenGiveFeedback(true);
		setOpenAskFeedback(false);
		setOpenViewFeedback(false);
	};
	const handleViewFeedback = (e) => {
		e.preventDefault();
		e.stopPropagation();
		resetFeedback();
		handleClose();
		setOpenViewFeedback(true);
		setOpenGiveFeedback(false);
		setOpenAskFeedback(false);
	};
	const handleFeedbackClose = (e) => {
		e.preventDefault();
		e.stopPropagation();
		resetFeedback();
		handleClose();
		setOpenAskFeedback(false);
		setOpenGiveFeedback(false);
		setOpenViewFeedback(false);
		//=== on close right section
		//=== reset feedback data
	};

	const handleRequestOnToOne = (e, feedbackDetailId, employeeId) => {
		e.preventDefault();
		e.stopPropagation();
		setFeedbackDetail({ id: feedbackDetailId, employeeId });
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
				feedbackDetailId: feedbackDetail.id,
				requstedTo: feedbackDetail.employeeId,
				requestedFrom: userDetail.employeeId,
				onetoOneRemark: 'Thank you for the feedback. Can I request you for a 1 on 1?',
			};
			setModalOpen(false);
			props.requestOneToOneFeedback(data);
		}
		setModalOpen(false);
	};

	const { t } = useTranslation();

	return (
		<Fragment>
			<FeedbackMenu
				handleAskFeedback={handleAskFeedback}
				handleGiveFeedback={handleGiveFeedback}
				handleViewFeedback={handleViewFeedback}
				handleRequestOnToOne={handleRequestOnToOne}
				{...props}
			/>

			<Drawer className='feedback-drawer' anchor='right' open={openAskFeedback}>
				{openAlert.open && (askFeedbackStatus === 'success' || askFeedbackStatus === 'error') && (
					<SystemAlert
						severity={openAlert.type}
						message={openAlert.message}
						open={openAlert.open}
						handleClose={handleClose}
					/>
				)}
				<IconButton className='drawer-close-btn' onClick={handleFeedbackClose}>
					<RightArrowIcon />
				</IconButton>
				<AskFeedback isAskFeedback={true} {...props} handleFeedbackClose={handleFeedbackClose} />
			</Drawer>
			<Drawer className='feedback-drawer' anchor='right' open={openGiveFeedback}>
				{openAlert.open && (giveFeedbackStatus === 'success' || giveFeedbackStatus === 'error') && (
					<SystemAlert
						severity={openAlert.type}
						message={openAlert.message}
						open={openAlert.open}
						handleClose={handleClose}
					/>
				)}
				<IconButton className='drawer-close-btn' onClick={handleFeedbackClose}>
					<RightArrowIcon />
				</IconButton>
				<AskFeedback isAskFeedback={false} {...props} handleFeedbackClose={handleFeedbackClose} />
			</Drawer>
			<Drawer className='feedback-drawer' anchor='right' open={openViewFeedback}>
				{openAlert.open &&
					(feedbackOneOnOneStatus ||
						commentFeedbackStatus === 'success' ||
						feedbackOneOnOneStatus ||
						commentFeedbackStatus === 'error') && (
						<SystemAlert
							severity={openAlert.type}
							message={openAlert.message}
							open={openAlert.open}
							handleClose={handleClose}
						/>
					)}
				<IconButton className='drawer-close-btn' onClick={handleFeedbackClose}>
					<RightArrowIcon />
				</IconButton>
				<ViewFeedback
					{...props}
					handleFeedbackClose={handleFeedbackClose}
					handleRequestOnToOne={handleRequestOnToOne}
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
		</Fragment>
	);
}
