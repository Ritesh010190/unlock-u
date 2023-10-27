import { Box, Typography } from '@material-ui/core';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ViewFeedback } from '../../../config/svg/PersonalFeedbackSvg';

export const FeedbackTile = (props: any) => {
	const { tileIcon, tileScore, tileTitle, tileSubHead } = props;
	const { t } = useTranslation();

	return (
		<Box className='feedback-states-area '>
			<Box className={`feedback-state-box`}>
				<Typography variant='h2' className='feedback-state-title'>
					{tileIcon || <ViewFeedback />}
					{tileScore || '--'}
				</Typography>
				<Typography variant='h5'>{tileTitle || t('feedbacksReceived')}</Typography>
				<Typography variant='h6' className='font-weight-normal'>
					{tileSubHead || t('feedbackReceivedNumbers')}
				</Typography>
			</Box>
		</Box>
	);
};
