import React, { useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Paper, Popper, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { HighPriorityIcon, LowPriorityIcon, MediumPriorityIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon } from '../../config/svg/Action';
import { Enums } from '../../config/enums';
import { getPriorityName } from '../../config/utils';

export const TaskPriorityPopper: React.FC<any> = (props: any) => {
	const { handlePriorityChange, formDetails, uniqueId, isActionable } = props;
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
	const getPriorityIcon = (priority: number) => {
		switch (priority) {
			case Enums.TWO:
				return <MediumPriorityIcon />;
			case Enums.THREE:
				return <HighPriorityIcon />;
			default:
				return <LowPriorityIcon />;
		}
	};
	const getPriorityClass = (priority: number) => {
		switch (priority) {
			case Enums.TWO:
				return 'medium-priority';
			case Enums.THREE:
				return 'high-priority';
			default:
				return 'low-priority';
		}
	};
	const getPriorityActive = (priority: number) => {
		if (priority === formDetails?.priority) {
			return 'active';
		} else {
			return '';
		}
	};
	const handlePopperScroll = (event: any, elementId: any) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
			}
		}, 100);
	};
	return (
		<>
			{formDetails?.priority === Enums.ONE ? (
				<OKRButton
					className={`blue-btn ${getPriorityClass(formDetails?.priority)}`}
					icon={getPriorityIcon(formDetails?.priority)}
					title={`${getPriorityName(t, formDetails?.priority)} Priority`}
					id={uniqueId ? `${uniqueId}_priority_btn` : 'priority_btn'}
					handleClick={(e: any) => {
						if (isActionable) {
							handleClick(e);
							handlePopperScroll(e, 'priorityPopup');
						}
					}}
				/>
			) : (
				<Box className='selected-item selected-priority'>
					<OKRButton
						className={`blue-btn ${getPriorityClass(formDetails?.priority)}`}
						icon={getPriorityIcon(formDetails?.priority)}
						title={`${getPriorityName(t, formDetails?.priority)} Priority`}
						id={uniqueId ? `${uniqueId}_'priority_btn'` : 'priority_btn'}
						handleClick={(e: any) => {
							if (isActionable) {
								handleClick(e);
								handlePopperScroll(e, 'priorityPopup');
							}
						}}
					/>
					{/* <OKRButton
						className='cancel-btn'
						icon={<CancelIcon />}
						handleClick={(e: any) => handlePriorityChange(e, Enums.ONE)}
					/> */}
				</Box>
			)}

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
				id={'priorityPopup'}
			>
				<Paper>
					<ClickAwayListener onClickAway={handleClose}>
						<Box className='priority-popup-inner'>
							<Typography variant='h6' className=''>
								Priority
							</Typography>
							<Box className='priority-type'>
								<OKRButton
									className={`${getPriorityActive(Enums.THREE)} ${getPriorityClass(Enums.THREE)}`}
									handleClick={(e: any) => {
										handleClose();
										handlePriorityChange(e, Enums.THREE);
									}}
									text={getPriorityName(t, Enums.THREE)}
									icon={getPriorityIcon(Enums.THREE)}
									id={`btn_${getPriorityName(t, Enums.THREE)}`}
								/>
								<OKRButton
									className={`${getPriorityActive(Enums.TWO)} ${getPriorityClass(Enums.TWO)}`}
									handleClick={(e: any) => {
										handleClose();
										handlePriorityChange(e, Enums.TWO);
									}}
									text={getPriorityName(t, Enums.TWO)}
									icon={getPriorityIcon(Enums.TWO)}
									id={`btn_${getPriorityName(t, Enums.TWO)}`}
								/>
								<OKRButton
									className={`${getPriorityActive(Enums.ONE)} ${getPriorityClass(Enums.ONE)}`}
									handleClick={(e: any) => {
										handleClose();
										handlePriorityChange(e, Enums.ONE);
									}}
									text={getPriorityName(t, Enums.ONE)}
									icon={getPriorityIcon(Enums.ONE)}
									id={`btn_${getPriorityName(t, Enums.ONE)}`}
								/>
							</Box>
						</Box>
					</ClickAwayListener>
				</Paper>
			</Popper>
		</>
	);
};
