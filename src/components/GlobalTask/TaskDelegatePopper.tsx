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
	const [open, setOpen] = useState({ active: false, type: '' });
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const handleClick = (event: any, typePopper: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen({ active: true, type: typePopper });
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen({ active: false, type: '' });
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
			<OKRButton
				className='blue-btn'
				icon={<NoUserIcon />}
				title={t('delegateTo')}
				handleClick={(e) => handleClick(e, 'type1')}
			/>
			<Box className='selected-item selected-delegate'>
				<Tooltip arrow title={'Smrita Gupta'}>
					<Avatar onClick={(e) => handleClick(e, 'type2')}>SG</Avatar>
				</Tooltip>
				<OKRButton className='cancel-btn' icon={<CancelIcon />} />
			</Box>
			<Popper
				className={`user-quick-search-popover task-delegate-popper ${
					open.type === 'type1' ? ' task-delegate-popper-type1' : ''
				}`}
				open={open.active}
				anchorEl={anchorEl}
				placement='bottom-start'
				modifiers={{
					flip: {
						enabled: false,
					},
				}}
			>
				<Paper>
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
