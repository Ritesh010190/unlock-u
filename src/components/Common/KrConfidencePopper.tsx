import React, { useState } from 'react';
import { Box, ClickAwayListener, Popper, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { HappyEmoji, NuetralEmoji, SadEmoji, NotSetEmoji, AlertInfoIcon } from '../../config/svg/CommonSvg';
import { KrConfidence } from './KrConfidence';
import { confidenceIcon, confidenceIconId } from '../../config/utils';
import { Enums } from '../../config/enums';
import { useSnackbar } from 'notistack';

export const KrConfidencePopper: React.FC<any> = (props) => {
	const { kr, okr, type, currentUser, handleOpenWeeklyTrend, confidenceValue = 0, canUpdateConfidence, updateKrData, showWeekelyTrend = true, hidePopover } = props;
	const { t } = useTranslation();
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const { enqueueSnackbar } = useSnackbar();

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleConfidenceUpdate = async (value: number) => {

		const responseConfidence = await props.updateConfidenceData({
			"goalKeyId": id,
			"confidenceId": value
		});
		const messages = responseConfidence?.data?.messageList?.result;
		if (responseConfidence.data.status === Enums.STATUS_SUCCESS) {
			enqueueSnackbar(`${messages} `, { variant: 'success', autoHideDuration: 5000 });
			if (props.getMyTeamOKR) {
				props.getMyTeamOKR(props.selectedTeam);
			} else {
				props.fetchOkr();
			}
		} else {
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		}

	};
	return (
		<Box className={`confi-action-btn ${props.currentUser || props.isTeamView || props.isPastCycle ? 'people-confi-btn' : ''}`}>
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
							<Typography component='span' variant='h6' className={`confi-text ${(props.currentUser || props.isTeamView || props.isPastCycle) && !confidenceValue ? 'disabled-text' : ''}`}>
		
								{props.okrMasterData.confidenceMapping && props.okrMasterData.confidenceMapping[confidenceValue].name}

							</Typography>
						</Typography>
					</Tooltip>
					
					{/* need to add class in popper based on confidence label */}
					<Popper
						open={open && !hidePopover}
						anchorEl={anchorEl}
						transition
						container={anchorEl}
						className={`confidence-list-popper ${confidenceIconId(confidenceValue)} ${!showWeekelyTrend ? 'confidence-no-trend' : props.currentUser || props.isTeamView || props.isPastCycle ? 'confidence-people-popper' : ''}`}
						placement='top-start'
					>
						<ClickAwayListener onClickAway={handleClose}>
							<KrConfidence
								{...props}
								confidenceLabel={false}
								handleOpenWeeklyTrend={handleOpenWeeklyTrend}
								handleConfidenceClick={(confidenceValue: number) => {
									if (canUpdateConfidence) {
										handleConfidenceUpdate(confidenceValue);
									}else{
										updateKrData && updateKrData(confidenceValue)
										handleClose();
									}

								}}
								showWeekelyTrend={showWeekelyTrend}
								showOnlySelected={props.currentUser || props.isTeamView || props.isPastCycle}
							/>
						</ClickAwayListener>
					</Popper>
				</Box>
			)}

         {type === 3 && (
				<Box>
					<Tooltip arrow={true} title={`${t('notSetTooltip')}`} classes={{ popper: 'tooltip-layout6' }}>
						<Typography component='h6' variant='h6' id={`list-confi-${id}`} className=''>
							{confidenceIcon(0)}
							<Typography component='span' variant='h6' className={`confi-text disabled-text`}>
								{t('notSetLabel')}
							</Typography>
						</Typography>
					</Tooltip>
				</Box>
			)}
		</Box>
	);
};
