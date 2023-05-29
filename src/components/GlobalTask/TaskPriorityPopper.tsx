import React, { useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Paper, Popper, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { HighPriorityIcon, LowPriorityIcon, MediumPriorityIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon } from '../../config/svg/Action';

export const TaskPriorityPopper: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = useState(false);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};
	return (
		<>
			<OKRButton
				className='blue-btn low-priority'
				icon={<LowPriorityIcon />}
				title={'Low Priority'}
				handleClick={handleClick}
			/>
			<Box className='selected-item selected-priority'>
				<OKRButton
					className='blue-btn low-priority'
					icon={<LowPriorityIcon />}
					title={'Low Priority'}
					handleClick={handleClick}
				/>
				<OKRButton className='cancel-btn' icon={<CancelIcon />} />
			</Box>
			<Popper
				className='task-quick-link-popup priority-popup'
				open={open}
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
						<Box className='priority-popup-inner'>
							<Typography variant='h6' className=''>
								Priority
							</Typography>
							<Box className='priority-type'>
								<OKRButton
									className={`active high-priority`}
									id={'highPriority'}
									text={t('highLabel')}
									icon={<HighPriorityIcon />}
								/>
								<OKRButton
									className={`medium-priority`}
									id={'mediumPriority'}
									text={t('mediumLabel')}
									icon={<MediumPriorityIcon />}
								/>
								<OKRButton
									className={` low-priority`}
									id={'lowPriority'}
									text={t('lowLabel')}
									icon={<LowPriorityIcon />}
								/>
							</Box>
						</Box>
					</ClickAwayListener>
				</Paper>
			</Popper>
		</>
	);
};
