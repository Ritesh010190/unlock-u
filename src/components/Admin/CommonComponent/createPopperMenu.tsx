import React, { useState, useRef } from 'react';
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
	Button,
} from '@material-ui/core';
import { AddIconSvg } from '../../../config/svg/CommonSvg';

export const CreatePopperMenu: React.FC<any> = (props) => {
	const { t } = useTranslation();

	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};
	return (
		<React.Fragment>
			<Button className={'add-btn'} color='primary' onClick={handleClick}>
				<AddIconSvg />
			</Button>

			<Popper className='create-popper-menu' open={open} anchorEl={anchorEl} placement={'bottom-end'} transition>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={() => handleClose()}>
								<List>
									<ListItem onClick={(e) => {}}>
										<ListItemAvatar>
											<></>
										</ListItemAvatar>
										<ListItemText primary={t('addUserLabel')} />
									</ListItem>
									<ListItem onClick={(e) => {}}>
										<ListItemAvatar>
											<></>
										</ListItemAvatar>
										<ListItemText primary={t('addRolesLabel')} />
									</ListItem>
								</List>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</React.Fragment>
	);
};
