import React, { useRef, useState } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import './style.scss';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { getLocalStorageItem } from '../../../services/StorageService';
import { GoalsActionItem } from './GoalsActionItem';

export const PageHeader: React.FC<any> = (props) => {
	const { showAddGoalForm } = props;
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [open, setOpen] = useState<boolean>(false);

	const anchorRef = useRef<HTMLButtonElement>(null);
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const year: any = getLocalStorageItem('year') || null;
	const currentYear: any = getLocalStorageItem('currentYear') || null;

	const handleToggle = (event: React.MouseEvent<HTMLElement>) => {
		if (year !== currentYear) {
			window.location.reload();
			setAnchorEl(null);
			setOpen(false);
		} else {
			setAnchorEl(anchorEl ? null : event.currentTarget);
			setOpen(anchorEl ? false : true);
		}
	};
	const closePopup = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	return (
		<Box className='content-header' display='flex' alignItems='center' justifyContent='space-between'>
			<Box className='content-header-left'>
				<Typography variant='h2'>Hi, {userDetail.firstName}</Typography>
				<Typography>Have a nice day!</Typography>
			</Box>
			<Box className='content-header-right'>
				<Button className={open ? 'add-btn active' : 'add-btn'} color='primary' ref={anchorRef} onClick={handleToggle}>
					<AddIconSvg />
				</Button>
				<GoalsActionItem
					open={open}
					anchorEl={anchorEl}
					closePopup={closePopup}
					{...props}
					showAddGoalForm={showAddGoalForm}
				/>
			</Box>
		</Box>
	);
};
