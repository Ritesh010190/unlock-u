import React from 'react';
import { MenuItem, Popper, Grow, Paper, ClickAwayListener, MenuList } from '@material-ui/core';

export default function OrganizationMenu(props) {
	const { open, handleClose, anchorEl, closeSlider, openDrawer } = props;

	const openOrgDrawer = (type, header) => {
		handleClose();
		openDrawer(type, header);
	};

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
								<MenuItem onClick={() => openOrgDrawer(2, 'Edit Organization')}>Edit</MenuItem>
								<MenuItem onClick={() => openOrgDrawer(3, 'Add Parent')}>Add Parent</MenuItem>
								<MenuItem onClick={() => openOrgDrawer(4, 'Add Child')}>Add Child</MenuItem>
								<MenuItem>Add User(s)</MenuItem>
							</MenuList>
						</Paper>
					</ClickAwayListener>
				</Grow>
			)}
		</Popper>
	);
}
