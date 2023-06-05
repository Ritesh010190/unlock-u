import React, { useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Paper, Popper, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { HighPriorityIcon, LowPriorityIcon, MediumPriorityIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon } from '../../config/svg/Action';
import { Enums } from '../../config/enums';

export const TaskPriorityPopper: React.FC<any> = (props: any) => {
	const { handlePriorityChange, formDetails, uniqueId } = props;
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
	const getPriorityName = (priority: number) => {
		switch (priority) {
			case Enums.TWO:
				return t('mediumLabel');
			case Enums.THREE:
				return t('highLabel');
			default:
				return t('lowLabel');
		}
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
					title={`${getPriorityName(formDetails?.priority)} Priority`}
					id={uniqueId ? `${uniqueId}_priority_btn` : 'priority_btn'}
					handleClick={(e: any) => {
						handleClick(e);
						handlePopperScroll(e, 'priorityPopup');
					}}
				/>
			) : (
				<Box className='selected-item selected-priority'>
					<OKRButton
						className={`blue-btn ${getPriorityClass(formDetails?.priority)}`}
						icon={getPriorityIcon(formDetails?.priority)}
						title={`${getPriorityName(formDetails?.priority)} Priority`}
						id={uniqueId ? `${uniqueId}_'priority_btn'` : 'priority_btn'}
						handleClick={(e: any) => {
							handleClick(e);
							handlePopperScroll(e, 'priorityPopup');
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
									text={getPriorityName(Enums.THREE)}
									icon={getPriorityIcon(Enums.THREE)}
									id={`btn_${getPriorityName(Enums.THREE)}`}
								/>
								<OKRButton
									className={`${getPriorityActive(Enums.TWO)} ${getPriorityClass(Enums.TWO)}`}
									handleClick={(e: any) => {
										handleClose();
										handlePriorityChange(e, Enums.TWO);
									}}
									text={getPriorityName(Enums.TWO)}
									icon={getPriorityIcon(Enums.TWO)}
									id={`btn_${getPriorityName(Enums.TWO)}`}
								/>
								<OKRButton
									className={`${getPriorityActive(Enums.ONE)} ${getPriorityClass(Enums.ONE)}`}
									handleClick={(e: any) => {
										handleClose();
										handlePriorityChange(e, Enums.ONE);
									}}
									text={getPriorityName(Enums.ONE)}
									icon={getPriorityIcon(Enums.ONE)}
									id={`btn_${getPriorityName(Enums.ONE)}`}
								/>
							</Box>
						</Box>
					</ClickAwayListener>
				</Paper>
			</Popper>
		</>
	);
};
