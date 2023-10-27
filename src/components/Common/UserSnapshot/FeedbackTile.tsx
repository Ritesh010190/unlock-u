import { Box, Typography } from '@material-ui/core';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ViewFeedback } from '../../../config/svg/PersonalFeedbackSvg';

export const FeedbackTile = (props: any) => {
	const { tileIcon, tileScore, tileTitle, tileSubHead, tileScoreLeft, directReporteeList = null } = props;
	const { t } = useTranslation();
	console.log('directReporteeList ===>', directReporteeList);

	return (
		<Box className='feedback-states-area '>
			<Box className={`feedback-state-box`}>
				<Typography variant='h2' className='feedback-state-title'>
					{tileIcon || <ViewFeedback />}
					{tileScore}
				</Typography>
				{tileScoreLeft ? (
					<Typography variant='h2' className='feedback-state-title'>
						{tileIcon || <ViewFeedback />}
						{tileScoreLeft}
					</Typography>
				) : (
					<></>
				)}
				{tileTitle ? <Typography variant='h5'>{tileTitle || ''}</Typography> : <></>}
				{tileSubHead ? (
					<Typography variant='h6' className='font-weight-normal'>
						{tileSubHead || ''}
					</Typography>
				) : (
					<></>
				)}
				{/* directReporteeList */}
			</Box>
		</Box>
	);
};
