import React from 'react';
import { Box, Button, ClickAwayListener, ListItemText, MenuItem, MenuList, Popper } from '@material-ui/core';
import { CrossIcon } from '../svg/CommonSvgIcon';

export const UserSearchListPopover: React.FC<any> = (props) => {
	const { open, anchorEl, setOpen, setAnchorEl } = props;
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleListKeyDown = (event: any) => {
		if (event.key === 'Tab') {
			event.preventDefault();
			setOpen(false);
		}
	};

	return (
		<Popper className='user-search-list-popover' open={open} anchorEl={anchorEl} transition placement='bottom-end'>
			<ClickAwayListener onClickAway={handleClose}>
				<Box className='' onKeyDown={handleListKeyDown}>
					<MenuList className='search-details-list'>
						<MenuItem key={`filter`}>
							<ListItemText>{'user'}</ListItemText>
							<Button
								onClick={() => {
									handleClose();
								}}
							>
								<CrossIcon />
							</Button>
						</MenuItem>
						<MenuItem key={`filter`}>
							<ListItemText>{'user'}</ListItemText>
							<Button
								onClick={() => {
									handleClose();
								}}
							>
								<CrossIcon />
							</Button>
						</MenuItem>
						<MenuItem key={`filter`}>
							<ListItemText>{'user'}</ListItemText>
							<Button
								onClick={() => {
									handleClose();
								}}
							>
								<CrossIcon />
							</Button>
						</MenuItem>
					</MenuList>
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};
