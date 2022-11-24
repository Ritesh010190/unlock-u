import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ActiveUserIcon } from '../../../config/svg/CommonSvgIcon';
import { ViewFeedback, AskFeedbackIcon, GiveFeedbackIcon } from '../../../config/svg/PersonalFeedbackSvg';

export default function Feedback() {
	const { t } = useTranslation();
	return (
		<Box className='feedback-states-area'>
			<Box className='feedback-state-box active'>
				<Typography variant='h2' className='feedback-state-title'>
					<ViewFeedback />
					10
				</Typography>
				<Typography variant='h4' className='feedback-state-count'>
					{t('feedbacksReceived')}
				</Typography>
			</Box>
			<Box className='feedback-state-box'>
				<Typography variant='h2' className='feedback-state-title'>
					<AskFeedbackIcon />
					10
				</Typography>
				<Typography variant='h4' className='feedback-state-count'>
					{t('feedbacksRequested')}
				</Typography>
			</Box>
			<Box className='feedback-state-box'>
				<Typography variant='h2' className='feedback-state-title'>
					<GiveFeedbackIcon />
					10
				</Typography>
				<Typography variant='h4' className='feedback-state-count'>
					{t('feedbacksGiven')}
				</Typography>
			</Box>
			<Box className='feedback-state-box'>
				<Typography variant='h2' className='feedback-state-title'>
					<ViewFeedback />
					10
				</Typography>
				<Typography variant='h4' className='feedback-state-count'>
					{t('feedbacksRequestPending')}
				</Typography>
			</Box>
		</Box>
	);
}
