import React, { useState } from 'react';
import { Box, ClickAwayListener, Popper, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { HappyEmoji, NuetralEmoji, SadEmoji, NotSetEmoji, AlertInfoIcon } from '../../config/svg/CommonSvg';
import { KrConfidence } from './KrConfidence';
import { confidenceIcon } from '../../config/utils';

export const KrConfidencePopper: React.FC<any> = (props) => {
	const { kr, okr, type, currentUser, handleOpenWeeklyTrend, confidenceValue } = props;
	const { t } = useTranslation();
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	return (
		<Box className={`confi-action-btn ${currentUser ? 'people-confi-btn' : ''}`}>
			{/* alert icon */}
			{/*<Tooltip arrow={true} title={`${t('confidenceAlert')}`} classes={{ popper: 'tooltip-alert' }}>
				<Typography className={`confidence-alert ${type === 1 ? 'alert-okr' : ''}`}>
					<AlertInfoIcon />
				</Typography>
	</Tooltip>*/}
			{type === 2 && (
				<Box
					aria-owns={open ? 'mouse-over-popover' : undefined}
					aria-haspopup='true'
					onMouseOver={handleOpen}
					onMouseLeave={handleClose}
				>
					{/* Not Set not-set class  {`${t('notSetTooltip')}`}*/}
					<Tooltip arrow={true} title={''} classes={{ popper: 'tooltip-layout6' }}>
						<Typography component='h6' variant='h6' id={`list-confi-${id}`} className=''>
						{confidenceIcon(confidenceValue)}
							<Typography component='span' variant='h6' className='confi-text'>
								{confidenceValue === 0 && t('notSetLabel')}

							</Typography>
						</Typography>
					</Tooltip>
					{/* high
				<Typography component='h6' variant='h6' id={`list-confi-${id}`}>
					<HappyEmoji />
					<Typography component='span' variant='h6' className='confi-text'>
						{t('highLabel')}
					</Typography>
				</Typography>

				 medium 
				<Typography component='h6' variant='h6' id={`list-confi-${id}`}>
					<NuetralEmoji />
					<Typography component='span' variant='h6' className='confi-text'>
						{t('mediumLabel')}
					</Typography>
				</Typography>

				 Low 
				<Typography component='h6' variant='h6' id={`list-confi-${id}`}>
					<SadEmoji />
					<Typography component='span' variant='h6' className='confi-text'>
						{t('lowLabel')}
					</Typography>
				</Typography> */}

					{/* need to add class in popper based on confidence label */}
					<Popper
						open={open}
						anchorEl={anchorEl}
						transition
						container={anchorEl}
						className='confidence-list-popper '
						placement='top-start'
					>
						<ClickAwayListener onClickAway={handleClose}>
							<KrConfidence {...props} confidenceLabel={false} handleOpenWeeklyTrend={handleOpenWeeklyTrend} />
						</ClickAwayListener>
					</Popper>
				</Box>
			)}
		</Box>
	);
};
