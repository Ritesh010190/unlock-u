import React from 'react';
import { MenuItem, Popper, Grow, Paper, ClickAwayListener, MenuList } from '@material-ui/core';

export default function OrganizationMenu(props) {
	const { open, handleClose, anchorEl } = props;
	console.log(anchorEl);
	return (
		<Popper
			className='global-menu-list'
			open={open}
			anchorOrigin={{
				vertical: 'bottom',
				horizontal: 'right',
			}}
			anchorEl={anchorEl}
			transition
			placement='bottom-end'
		>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<ClickAwayListener onClickAway={handleClose}>
						<Paper>
							<MenuList autoFocusItem={open} id='menu-list-grow'>
								<MenuItem>Edit</MenuItem>
								<MenuItem>Add Parent</MenuItem>
								<MenuItem>Add Child</MenuItem>
								<MenuItem>Add User(s)</MenuItem>
							</MenuList>
						</Paper>
					</ClickAwayListener>
				</Grow>
			)}
		</Popper>
	);
}
