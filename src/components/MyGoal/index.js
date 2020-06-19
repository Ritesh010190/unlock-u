/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect, useRef } from 'react';
import {
	Typography,
	ExpansionPanel,
	ExpansionPanelSummary,
	ExpansionPanelDetails,
	IconButton,
	Popper,
	Grow,
	Paper,
	ClickAwayListener,
	MenuList,
	MenuItem,
} from '@material-ui/core';
import { KebabIcon } from '../../config/svg/MyGoalSvg';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';
import '../../styles/feedback.scss';

const FeedbackMenu = () => {
	const [open, setOpen] = useState(false);
	const anchorRef = useRef(null);
	const handleToggle = (e) => {
		e.stopPropagation();
		setOpen((prev) => !prev);
	};

	const handleClose = (event) => {
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpen(false);
	};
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
									<MenuItem onClick={handleClose}>Ask Feedback</MenuItem>
									<MenuItem onClick={handleClose}>View Feedback</MenuItem>
									<MenuItem onClick={handleClose}>Request 1:1</MenuItem>
									<MenuItem onClick={handleClose}>View Alignment Map</MenuItem>
								</MenuList>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};

export default function MyGoal(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	let { quarter, currentYear } = getQuarterStartEnd();
	const [expanded, setExpanded] = useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	/** call fetch notification at initial loading */
	useEffect(() => {
		fetchOkr();
	}, []);

	/** fetch Okr */
	const fetchOkr = () => {
		if (userDetail && userDetail.employeeId) {
			const data = `empId=${userDetail.employeeId}&quarter=${quarter}&year=${currentYear}`;
			props.getObjectiveList(data);
		}
	};

	return (
		<Fragment>
			<div className='top-heading-area'>
				<Typography variant='h2'>My Goal</Typography>
			</div>
			<div className='feedback-okr-listing'>
				{props.listOkrResult.okrRequests && props.listOkrResult.okrRequests.length > 0 ? (
					props.listOkrResult.okrRequests.map((item) => (
						<ExpansionPanel expanded={expanded === 'panel' + item.okrId} onChange={handleChange('panel' + item.okrId)}>
							<ExpansionPanelSummary aria-controls='panel1d-content' id='panel1d-header'>
								<Typography variant='h4'>{item.okrObjective}</Typography>
								<div className='feedback-menu'>
									<FeedbackMenu />
								</div>
							</ExpansionPanelSummary>
							<ExpansionPanelDetails>
								{item.okrDetailsList.map((kr) => (
									<div className='feedback-key-result'>
										<Typography>{kr.keyDesc}</Typography>
										<div className='feedback-menu'>
											<FeedbackMenu />
										</div>
									</div>
								))}
							</ExpansionPanelDetails>
						</ExpansionPanel>
					))
				) : (
					<Typography variant='div'>NO Okr Available</Typography>
				)}
			</div>
		</Fragment>
	);
}
