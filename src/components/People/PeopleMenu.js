import React from 'react';
import { MenuItem, Popper, Grow, Paper, ClickAwayListener, MenuList } from '@material-ui/core';
import { setLocalStorageItem } from '../../services/StorageService';
import { useHistory } from 'react-router-dom';
import { USER_VIEW } from '../../config/app-url';

export default function PeopleMenu(props) {
	const { open, handleClose, anchorEl, currentData } = props;
	const history = useHistory();

	const openProfile = (item) => {
		setLocalStorageItem('currentUser', JSON.stringify(currentData));
		props.updatePrevRoute(props.currentRoute);
		history.push(USER_VIEW);
		props.updateRoute(USER_VIEW);
		handleClose();
	};

	return (
		<Popper
			className='popper-menu-list'
			open={open}
			anchorOrigin={{
				vertical: 'bottom',
				horizontal: 'right',
			}}
			anchorEl={anchorEl}
			transition
			placement='bottom-end'
			style={{ zIndex: 10 }}
		>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<ClickAwayListener onClickAway={handleClose}>
						<Paper>
							<MenuList autoFocusItem={open} id='menu-list-grow'>
								<MenuItem onClick={() => openProfile(currentData)}>View Objective(s)</MenuItem>
							</MenuList>
						</Paper>
					</ClickAwayListener>
				</Grow>
			)}
		</Popper>
	);
}
