import React, { Fragment, useState } from 'react';
import { Typography, Button, Popover, MenuList, MenuItem, ListItemIcon } from '@material-ui/core';
import { FeedbackIcon, GiveFeedbackIcon, AskFeedbackIcon, OneOnOneRequestIcon } from '../../config/svg/FeedbackSvg';
import { getLocalStorageItem } from '../../services/StorageService';

const FeedbackPopup = (props) => {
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
					<Button onClick={handlePopoverOpen} className='download-btn'>
						<FeedbackIcon />
					</Button>
					<Popover
						open={open}
						anchorEl={anchorEl}
						className='feedback-popup'
						anchorOrigin={{
							vertical: 'bottom',
							horizontal: 'right',
						}}
						transformOrigin={{
							vertical: 'top',
							horizontal: 'right',
						}}
					>
						<MenuList>
							<MenuItem>
								<ListItemIcon>
									<GiveFeedbackIcon fontSize='small' />
								</ListItemIcon>
								<Typography variant='inherit'>Give Feedback</Typography>
							</MenuItem>
							<MenuItem>
								<ListItemIcon>
									<AskFeedbackIcon fontSize='small' />
								</ListItemIcon>
								<Typography variant='inherit'>Ask Feedback</Typography>
							</MenuItem>
							<MenuItem>
								<ListItemIcon>
									<OneOnOneRequestIcon fontSize='small' />
								</ListItemIcon>
								<Typography variant='inherit'>Request 1:1</Typography>
							</MenuItem>
						</MenuList>
					</Popover>
				</Fragment>
			)}
		</Fragment>
	);
};

export default FeedbackPopup;
