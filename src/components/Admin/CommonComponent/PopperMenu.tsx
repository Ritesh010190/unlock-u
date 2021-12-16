import React from 'react';
import { useTranslation } from 'react-i18next';
import {
	Paper,
	Popper,
	Grow,
	ClickAwayListener,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Box,
} from '@material-ui/core';
import { AddRoleIcon, AddUserIcon } from '../svg/CommonSvgIcon';

export const PopperMenu: React.FC<any> = (props) => {
	const { open, anchorEl, handleClose, handleMenuClick } = props;
	const { t } = useTranslation();

	return (
		<Popper className='create-popper-menu' open={open} anchorEl={anchorEl} placement={'bottom-end'} transition>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<Paper>
						<ClickAwayListener onClickAway={() => handleClose()}>
							<Box>
								<Box className='connnector-icon'></Box>
								<List>
									<ListItem
										onClick={(e) => {
											handleClose();
										}}
									>
										<ListItemAvatar>
											<AddUserIcon />
										</ListItemAvatar>
										<ListItemText primary={t('addUserLabel')} />
									</ListItem>
									<ListItem
										onClick={(e) => {
											handleClose();
											handleMenuClick();
										}}
									>
										<ListItemAvatar>
											<AddRoleIcon />
										</ListItemAvatar>
										<ListItemText primary={t('addRolesLabel')} />
									</ListItem>
								</List>
							</Box>
						</ClickAwayListener>
					</Paper>
				</Grow>
			)}
		</Popper>
	);
};
