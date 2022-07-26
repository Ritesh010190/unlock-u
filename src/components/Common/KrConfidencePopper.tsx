import React from 'react';
import { Box, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { HappyEmoji, NuetralEmoji, SadEmoji, NotSetEmoji, AlertInfoIcon } from '../../config/svg/CommonSvg';

export const KrConfidencePopper: React.FC<any> = (props) => {
	const { kr, okr, type, currentUser } = props;
	const { t } = useTranslation();
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;
	return (
		<Box className={`confi-action-btn ${currentUser ? 'people-confi-btn' : ''}`}>
			{/* alert icon */}
			<Tooltip arrow={true} title={`${t('confidenceAlert')}`} classes={{ popper: 'tooltip-alert' }}>
				<Typography className={`confidence-alert ${type === 1 ? 'alert-okr' : ''}`}>
					<AlertInfoIcon />
				</Typography>
			</Tooltip>
			{type === 2 && (
				<>
					{/* Not Set not-set class */}
					<Tooltip arrow={true} title={`${t('notSetTooltip')}`} classes={{ popper: 'tooltip-layout6' }}>
						<Typography component='h6' variant='h6' id={`list-confi-${id}`} className=''>
							<NotSetEmoji />
							<Typography component='span' variant='h6' className='confi-text'>
								{t('notSetLabel')}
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
				</>
			)}
		</Box>
	);
};
