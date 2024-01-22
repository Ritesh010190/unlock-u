import React, { useEffect, useState } from 'react';
import { Box, FormControlLabel, Switch, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';

export const PipRightsSettings: React.FC<any> = (props: any) => {
	const { t } = props;

	return (
		<Box className='performance-development-card full-rectangular-card pip-rights-settings'>
			<Box className='pd-card-header'>
				<Typography variant='h4' className='font-weight-normal'>
					{t('pipRightsSettingsLabel')}
				</Typography>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={<Switch name='allowReviewersToGetAllRights' />}
					label={t('allowReviewersToGetRights')}
				/>
			</Box>
			<Box className='pd-card-switch'>
				<FormControlLabel
					control={<Switch name='isVisibleIfEachCompleted' />}
					label={t('allowNomineeReportingManager')}
				/>
			</Box>
			<Box className='pip-setting-card-actions'>
				<Box className='pip-setting-card-actions-left'></Box>
				<Box className='pip-setting-card-actions-right'>
					<OKRButton className='btn-link' text={t('cancelBtn')} />
					<OKRButton className='btn-primary' text={t('saveBtn')} />
				</Box>
			</Box>
		</Box>
	);
};
