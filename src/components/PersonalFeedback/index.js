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
	viewFeedback,
	GiveFeedbackIcon,
	AskFeedbackIcon,
	RequestOneOnOneIcon,
} from '../../config/svg/PersonalFeedbackSvg';
import '../../styles/personalFeedback.scss';
import { getLocalStorageItem } from '../../services/StorageService';

const PersonalFeedbackMenu = (props) => {
	const { userDetail } = props;
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	const [anchorEl, setAnchorEl] = useState(null);

	const handlePopoverOpen = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handlePopoverClose = () => {
		setAnchorEl(null);
	};

	const open = Boolean(anchorEl);

	return (
		<Fragment>
			{currentUser && userDetail.employeeId !== currentUser.employeeId && (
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
										<MenuList>
											<MenuItem>
												<ListItemIcon>
													<viewFeedback />
												</ListItemIcon>
												<ListItemText primary='View Feedback' />
											</MenuItem>
											<MenuItem>
												<ListItemIcon>
													<GiveFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary='Give Feedback' />
											</MenuItem>
											<MenuItem>
												<ListItemIcon>
													<AskFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary='Ask Feedback' />
											</MenuItem>
											<MenuItem>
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
			)}
		</Fragment>
	);
};

export default PersonalFeedbackMenu;
