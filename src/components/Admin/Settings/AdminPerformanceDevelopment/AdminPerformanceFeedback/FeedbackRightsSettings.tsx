import React, { useEffect, useState } from 'react';
import { Box, FormControlLabel, Switch, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';

export const FeedbackRightsSettings: React.FC<any> = (props: any) => {
	const {
		t,
		loader,
		feedbackSettingDetails,
		setFeedbackSettingDetails,
		updateFeedbackSettingAPICall,
		resetFeedbackSetting,
		isFeedbackStatusUpdated,
		setIsFeedbackStatusUpdated,
	} = props;

	const handleAllowReviewersToEditChange = (event: any) => {
		try {
			const { name, checked } = event?.target || {};
			updateFeedbackSetting(name, checked);
		} catch (error) {
			console.error(error);
		}
	};
	const handleIsFeedbackVisibleToRMChange = (event: any) => {
		try {
			const { name, checked } = event?.target || {};
			updateFeedbackSetting(name, checked);
		} catch (error) {
			console.error(error);
		}
	};
	const updateFeedbackSetting = (key: string, value: boolean) => {
		setIsFeedbackStatusUpdated(true);
		setFeedbackSettingDetails({ ...feedbackSettingDetails, [key]: value });
	};

	return (
		<Box className='performance-development-card full-rectangular-card feedback-rights-settings'>
			<Box className='pd-card-header'>
				<Typography variant='h4' className='font-weight-normal'>
					{t('rightsSettingsLabel')}
				</Typography>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={
						<Switch
							id='allowReviewersToEditFeedback'
							name='allowReviewersToEditFeedback'
							checked={feedbackSettingDetails?.allowReviewersToEditFeedback || false}
							inputProps={{ 'aria-label': 'controlled' }}
							onChange={handleAllowReviewersToEditChange}
						/>
					}
					label={t('allowReviewersToGetRightsFeedback')}
				/>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={
						<Switch
							id='isFeedbackVisibleToRM'
							name='isFeedbackVisibleToRM'
							checked={feedbackSettingDetails?.isFeedbackVisibleToRM || false}
							inputProps={{ 'aria-label': 'controlled' }}
							onChange={handleIsFeedbackVisibleToRMChange}
						/>
					}
					label={t('allowNomineeReportingManagerFeedback')}
				/>
			</Box>
			<Box className='pd-setting-card-actions'>
				<Box className='pd-setting-card-actions-left'></Box>
				<Box className='pd-setting-card-actions-right'>
					<OKRButton
						className='btn-link'
						text={t('cancelBtn')}
						disabled={loader || !isFeedbackStatusUpdated}
						handleClick={resetFeedbackSetting}
					/>
					<OKRButton
						className='btn-primary'
						text={t('saveBtn')}
						disabled={loader || !isFeedbackStatusUpdated}
						handleClick={updateFeedbackSettingAPICall}
					/>
				</Box>
			</Box>
		</Box>
	);
};
