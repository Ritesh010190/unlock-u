import React, { useEffect, useState } from 'react';
import { Box, FormControlLabel, Switch, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';

export const FeedbackRightsSettings: React.FC<any> = (props: any) => {
	const { t } = props;

	return (
		<Box className='performance-development-card full-rectangular-card feedback-rights-settings'>
			<Box className='pd-card-header'>
				<Typography variant='h4' className='font-weight-normal'>
					{t('rightsSettingsLabel')}
				</Typography>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={<Switch name='allowReviewersToGetAllRights' />}
					label={t('allowReviewersToGetRightsFeedback')}
				/>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={<Switch name='isVisibleIfEachCompleted' />}
					label={t('allowNomineeReportingManagerFeedback')}
				/>
			</Box>
			<Box className='pd-setting-card-actions'>
				<Box className='pd-setting-card-actions-left'></Box>
				<Box className='pd-setting-card-actions-right'>
					<OKRButton className='btn-link' text={t('cancelBtn')} />
					<OKRButton className='btn-primary' text={t('saveBtn')} />
				</Box>
			</Box>
		</Box>
	);
};
