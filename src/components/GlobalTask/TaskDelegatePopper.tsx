import React, { useState } from 'react';
import { Avatar, Box, ClickAwayListener, List, ListItem, Paper, Popper, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import {
	HighPriorityIcon,
	LowPriorityIcon,
	MediumPriorityIcon,
	NoUserIcon,
	SearchIcon,
} from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon } from '../../config/svg/Action';
import { SearchUsers } from '../Common/SearchUsers';

export const TaskDelegatePopper: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};
	return (
		<>
			<OKRButton className='blue-btn' icon={<NoUserIcon />} title={t('delegateTo')} handleClick={handleClick} />
			<Box className='selected-item selected-delegate'>
				<Tooltip arrow title={'Smrita Gupta'}>
					<Avatar>SG</Avatar>
				</Tooltip>
				<OKRButton className='cancel-btn' icon={<CancelIcon />} />
			</Box>
			<Popper
				className='task-quick-link-popup user-quick-search-popover'
				open={open}
				anchorEl={anchorEl}
				placement='bottom-start'
				// modifiers={{
				// 	flip: {
				// 		enabled: false,
				// 	},
				// }}
			>
				<Paper >
					<ClickAwayListener onClickAway={handleClose}>
						<Box className='search-user-inner'>
							<OKRButton className={''} icon={<SearchIcon />} color='primary' />
							{/* <OKRButton className='cancel-btn' icon={<CancelIcon />} /> */}
							<SearchUsers
								module={'myGoal'}
								{...props}
								onSelectedUser={(user: any) => {
									//onSelectedUser(user[0], 'update');
									//setAddUserOpen(false);
								}}
								defaultFocus={true}
								onInputChange={handleSearchUserInputChange}
								placeHolderText={t('searchPeople')}
							/>
						</Box>
					</ClickAwayListener>
				</Paper>
			</Popper>
		</>
	);
};
