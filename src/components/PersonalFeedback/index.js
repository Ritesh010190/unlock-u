import React, { Fragment, useState } from 'react';
import {
	Button,
	MenuList,
	MenuItem,
	ListItemIcon,
	Popper,
	Grow,
	Paper,
	ClickAwayListener,
	ListItemText,
} from '@material-ui/core';
import {
	PersonalFeedbackIcon,
	ViewFeedback,
	GiveFeedbackIcon,
	AskFeedbackIcon,
	RequestOneOnOneIcon,
} from '../../config/svg/PersonalFeedbackSvg';
import '../../styles/personalFeedback.scss';
// import { getLocalStorageItem } from '../../services/StorageService';
import AskPersonalFeedback from './AskPersonalFeedback';
import GivePersonalFeedback from './GivePersonalFeedback';
import ViewPersonalFeedback from './ViewPersonalFeedback';
import RequestOneOnOne from './RequestOneOnOne';

const PersonalFeedbackMenu = (props) => {
	const { loggedInUser } = props;
	// const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	const [anchorEl, setAnchorEl] = useState(null);

	const handlePopoverOpen = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handlePopoverClose = () => {
		setAnchorEl(null);
	};

	const open = Boolean(anchorEl);

	const [drawer, setDrawer] = useState({
		viewPersonalFeedback: false,
		askPersonalFeedback: false,
		givePersonalFeedback: false,
		requestOneOnOne: false,
	});
	const openDrawer = (e, type) => {
		if (type === 'viewPersonalFeedback') {
			setDrawer({
				viewPersonalFeedback: true,
				askPersonalFeedback: false,
				givePersonalFeedback: false,
				requestOneOnOne: false,
			});
		} else if (type === 'askPersonalFeedback') {
			setDrawer({
				viewPersonalFeedback: false,
				askPersonalFeedback: true,
				givePersonalFeedback: false,
				requestOneOnOne: false,
			});
		} else if (type === 'givePersonalFeedback') {
			setDrawer({
				viewPersonalFeedback: false,
				askPersonalFeedback: false,
				givePersonalFeedback: true,
				requestOneOnOne: false,
			});
		} else if (type === 'requestOneOnOne') {
			setDrawer({
				viewPersonalFeedback: false,
				askPersonalFeedback: false,
				givePersonalFeedback: false,
				requestOneOnOne: true,
			});
		}
	};

	return (
		<Fragment>
			{/* {currentUser && userDetail.employeeId !== currentUser.employeeId && ( */}
			<Fragment>
				<Button onClick={handlePopoverOpen} className='personal-feedback-btn'>
					<PersonalFeedbackIcon />
				</Button>
				<Popper
					className='popper-menu-list personal-feedback-menu'
					open={open}
					anchorEl={anchorEl}
					transition
					anchorOrigin={{
						vertical: 'bottom',
						horizontal: 'right',
					}}
					placement='bottom-end'
				>
					{({ TransitionProps }) => (
						<Grow {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handlePopoverClose}>
									<MenuList openDrawer={openDrawer}>
										{loggedInUser && (
											<MenuItem onClick={(e) => openDrawer(e, 'viewPersonalFeedback')}>
												<ListItemIcon>
													<ViewFeedback />
												</ListItemIcon>
												<ListItemText primary='View Feedback' />
											</MenuItem>
										)}
										<MenuItem onClick={(e) => openDrawer(e, 'givePersonalFeedback')}>
											<ListItemIcon>
												<GiveFeedbackIcon />
											</ListItemIcon>
											<ListItemText primary='Give Feedback' />
										</MenuItem>
										<MenuItem onClick={(e) => openDrawer(e, 'askPersonalFeedback')}>
											<ListItemIcon>
												<AskFeedbackIcon />
											</ListItemIcon>
											<ListItemText primary='Ask Feedback' />
										</MenuItem>
										<MenuItem onClick={(e) => openDrawer(e, 'requestOneOnOne')}>
											<ListItemIcon>
												<RequestOneOnOneIcon />
											</ListItemIcon>
											<ListItemText primary='Request 1:1' />
										</MenuItem>
									</MenuList>
								</ClickAwayListener>
							</Paper>
						</Grow>
					)}
				</Popper>
			</Fragment>
			{/* )} */}

			{drawer.viewPersonalFeedback && (
				<ViewPersonalFeedback openDrawer={openDrawer} setDrawer={setDrawer} open={drawer.viewPersonalFeedback} />
			)}
			{drawer.askPersonalFeedback && (
				<AskPersonalFeedback openDrawer={openDrawer} setDrawer={setDrawer} open={drawer.askPersonalFeedback} />
			)}
			{drawer.givePersonalFeedback && (
				<GivePersonalFeedback openDrawer={openDrawer} setDrawer={setDrawer} open={drawer.givePersonalFeedback} />
			)}
			{drawer.requestOneOnOne && (
				<RequestOneOnOne openDrawer={openDrawer} setDrawer={setDrawer} open={drawer.requestOneOnOne} />
			)}
		</Fragment>
	);
};

export default PersonalFeedbackMenu;
