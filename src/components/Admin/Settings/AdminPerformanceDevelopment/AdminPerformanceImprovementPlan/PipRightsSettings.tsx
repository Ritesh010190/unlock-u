import React, { useEffect, useState } from 'react';
import { Box, FormControlLabel, Switch, TextField, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';

export const PipRightsSettings: React.FC<any> = (props: any) => {
	const {
		t,
		loader,
		performancePlanSettingDetails,
		setPerformancePlanSettingDetails,
		updatePerformancePlanSettingAPICall,
		resetPerformanceDevelopmentSetting,
		isPerformancePlanStatusUpdated,
		setIsPerformancePlanStatusUpdated,
	} = props;

	const handleAllowReviewersToEditChange = (event: any) => {
		try {
			const { name, checked } = event?.target || {};
			updatePerformancePlanSetting(name, checked);
		} catch (error) {
			console.error(error);
		}
	};
	const handleIsPIPVisibleToRMChange = (event: any) => {
		try {
			const { name, checked } = event?.target || {};
			updatePerformancePlanSetting(name, checked);
		} catch (error) {
			console.error(error);
		}
	};
	const updatePerformancePlanSetting = (key: string, value: boolean) => {
		setIsPerformancePlanStatusUpdated(true);
		setPerformancePlanSettingDetails({ ...performancePlanSettingDetails, [key]: value });
	};

	return (
		<Box className='performance-development-card full-rectangular-card pip-rights-settings'>
			<Box className='pd-card-header'>
				<Typography variant='h4' className='font-weight-normal'>
					{t('otherSettingsLabel')}
				</Typography>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={
						<Switch
							id='allowReviewersToEditPIP'
							name='allowReviewersToEditPIP'
							checked={performancePlanSettingDetails?.allowReviewersToEditPIP || false}
							inputProps={{ 'aria-label': 'controlled' }}
							onChange={handleAllowReviewersToEditChange}
						/>
					}
					label={t('allowReviewersToGetRightsPip')}
				/>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={
						<Switch
							id='isPIPVisibleToRM'
							name='isPIPVisibleToRM'
							checked={performancePlanSettingDetails?.isPIPVisibleToRM || false}
							inputProps={{ 'aria-label': 'controlled' }}
							onChange={handleIsPIPVisibleToRMChange}
						/>
					}
					label={t('allowNomineeReportingManagerPip')}
				/>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={
						<Switch
							id='pipTitlePrefilled'
							name='pipTitlePrefilled'
							checked={performancePlanSettingDetails?.allowReviewersToEditPIP || true}
							inputProps={{ 'aria-label': 'controlled' }}
							onChange={handleAllowReviewersToEditChange}
						/>
					}
					label={t('pipTitlePrefilled')}
				/>
			</Box>
			<Box className='pd-card-textfield'>
				<TextField className='resolution-text-field' value={''} placeholder={t('Add default title')} />
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={
						<Switch
							id='allowEditOfPrefilledValue'
							name='allowEditOfPrefilledValue'
							checked={performancePlanSettingDetails?.allowReviewersToEditPIP || false}
							inputProps={{ 'aria-label': 'controlled' }}
							onChange={handleAllowReviewersToEditChange}
						/>
					}
					label={t('allowEditOfPrefilledValue')}
				/>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={
						<Switch
							id='allowPastDatesForPip'
							name='allowPastDatesForPip'
							checked={performancePlanSettingDetails?.allowReviewersToEditPIP || false}
							inputProps={{ 'aria-label': 'controlled' }}
							onChange={handleAllowReviewersToEditChange}
						/>
					}
					label={t('allowPastDatesForPip')}
				/>
			</Box>

			<Box className='pd-setting-card-actions'>
				<Box className='pd-setting-card-actions-left'></Box>
				<Box className='pd-setting-card-actions-right'>
					<OKRButton
						className='btn-link'
						text={t('cancelBtn')}
						disabled={loader || !isPerformancePlanStatusUpdated}
						handleClick={resetPerformanceDevelopmentSetting}
					/>
					<OKRButton
						className='btn-primary'
						text={t('saveBtn')}
						disabled={loader || !isPerformancePlanStatusUpdated}
						handleClick={updatePerformancePlanSettingAPICall}
					/>
				</Box>
			</Box>
		</Box>
	);
};
