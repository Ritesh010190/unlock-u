import React, { useRef, useState } from 'react';
import {
	Box,
	Button,
	ClickAwayListener,
	Grow,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Paper,
	Popper,
	Typography,
} from '@material-ui/core';
import './style.scss';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { isModulePermission } from '../../../config/utils';
import { AlignObjectiveIcon, ImportFromObjectiveIcon, SetGoalIcon } from '../../../config/svg/MyGoalSvg';
import { getLocalStorageItem } from '../../../services/StorageService';
import { IS_VISIBLE } from '../../../config/constant';


export const PageHeader: React.FC<any> = (props) => {
	const anchorRef = useRef<HTMLButtonElement>(null);
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const year: any = getLocalStorageItem('year') || null;
	const currentYear: any = getLocalStorageItem('currentYear') || null;
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [open, setOpen] = useState<boolean>(false);

	const handleToggle = (evnt: React.MouseEvent<HTMLElement>) => {
		if (year !== currentYear) {
			window.location.reload();
			setAnchorEl(null);
			setOpen(false);
		} else {
			setAnchorEl(anchorEl ? null : evnt.currentTarget);
			setOpen(anchorEl ? false : true);
		}
	};
	return (
		<Box className='content-header' display='flex' alignItems='ceniter' justifyContent='space-between'>
			<Box className='content-header-left'>
				<Typography variant='h2'>Hi, {userDetail.firstName}</Typography>
				<Typography>Have a nice day!</Typography>
			</Box>
			<Box className='content-header-right'>
				<Button className='add-btn' color='primary' ref={anchorRef} onClick={handleToggle}>
					<AddIconSvg />
				</Button>
				<Popper className='my-goal-actions' open={open} anchorEl={anchorEl} placement={'bottom-end'} transition>
					{({ TransitionProps }) => (
						<Grow {...TransitionProps}>
							<Paper>
								<GoalsActionLists openDrawer={openDrawer} closePopup={closePopup} />
							</Paper>
						</Grow>
					)}
				</Popper>
			</Box>
		</Box>
	)
}
