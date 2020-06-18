import React, { Fragment, useState, useRef } from 'react';
import { Typography, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails, IconButton, Popper, Grow, Paper, ClickAwayListener, MenuList, MenuItem } from '@material-ui/core';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import { KebabIcon } from '../../config/svg/MyGoalSvg';

const FeedbackMenu = () => {
	const [open, setOpen] = useState(false);
	const anchorRef = useRef(null);
	const handleToggle = (e) => {
		e.stopPropagation()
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
				aria-haspopup="true"
				onClick={handleToggle}
			>
				<KebabIcon />
			</IconButton>
			<Popper className='feedback-menu-list' open={open} anchorEl={anchorRef.current} transition>
				{({ TransitionProps, placement }) => (
					<Grow
						{...TransitionProps}
						style={{ transformOrigin: placement === 'bottom' ? 'right top' : 'right bottom' }}
					>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList autoFocusItem={open} id="menu-list-grow">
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
	)
};

export default function MyGoal() {
	const [expanded, setExpanded] = useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	return (
		<Fragment>
			<div className="top-heading-area">
				<Typography variant="h2">My Goal</Typography>
			</div>
			<div className="feedback-okr-listing">
				<ExpansionPanel expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
					<ExpansionPanelSummary aria-controls="panel1d-content" id="panel1d-header">
						<Typography variant="h4">Unlock OKR: Release service management or customer success program.</Typography>
						<div className="feedback-menu"><FeedbackMenu /></div>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<div className="feedback-key-result">
							<Typography>Identify and structure a comprehensive multi-channel customer success program</Typography>
							<div className="feedback-menu"><FeedbackMenu /></div>
						</div>
						<div className="feedback-key-result">
							<Typography>Fine-tune and roll out the customer service program with Marketing and Sales teams</Typography>
							<div className="feedback-menu"><FeedbackMenu /></div>
						</div>
						<div className="feedback-key-result">
							<Typography>Lighthouse program that will bring in early adopters who will serve as reference and critics of the platform</Typography>
							<div className="feedback-menu"><FeedbackMenu /></div>
						</div>
					</ExpansionPanelDetails>
				</ExpansionPanel>
				<ExpansionPanel expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
					<ExpansionPanelSummary aria-controls="panel2d-content" id="panel2d-header">
						<Typography variant="h4">WIN Team: Ensure brand promises are woven into as measurable outcomes in all proposals going o...</Typography>
						<div className="feedback-menu"><FeedbackMenu /></div>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<div className="feedback-key-result">
							<Typography>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Typography>
							<div className="feedback-menu"><FeedbackMenu /></div>
						</div>
					</ExpansionPanelDetails>
				</ExpansionPanel>
				<ExpansionPanel expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
					<ExpansionPanelSummary aria-controls="panel3d-content" id="panel3d-header">
						<Typography variant="h4">WIN Team: Ensure brand promises are woven into as measurable outcomes in all proposals going o..</Typography>
						<div className="feedback-menu"><FeedbackMenu /></div>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<div className="feedback-key-result">
							<Typography>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Typography>
							<div className="feedback-menu"><FeedbackMenu /></div>
						</div>
					</ExpansionPanelDetails>
				</ExpansionPanel>
			</div>
		</Fragment >
	);
}
