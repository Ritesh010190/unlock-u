import React, { Fragment } from 'react';
import { Box, FormControlLabel, FormLabel, InputAdornment, Switch, TextField, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { CalendarIcon } from '../../../../config/svg/CommonSvgIcon';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { EmailTriggerIcon, TimerIcon } from '../../../../config/svg/formElementIcons';
import { OKRButton } from '../../../Common/OKRButton';
import { CheckInsIcon } from '../../../../config/svg/MyGoalSvg';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';

export const EngageSetting: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const checkinVisibilityList = [
		{
			checkInVisibilityId: 1,
			checkInVisibilityName: 'Visible to All',
		},
		{
			checkInVisibilityId: 2,
			checkInVisibilityName: 'Visible to Reporting Manager',
		},
	];

	return (
		<>
			<Box className='align-settings'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='admin-tabpanel-head-left'>
							<Typography variant='h2'>{t('engageSettingsLabel')}</Typography>
						</Box>
						<Box className='admin-tabpanel-head-right'></Box>
					</Box>
					<Box className='engage-setting-card full-rectangular-card'>
						<Box className='so-setting-head'>
							<Box>
								<Typography variant='h4' className='font-weight-normal'>
									{t('checkInsLabel')}
								</Typography>
							</Box>
						</Box>
						<Box className='engage-setting-switch'>
							<FormControlLabel
								control={<Switch name='check-ins-visibility' />}
								label={t('checkinsVisibilitySwitch')}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='so-setting-card-col'></Box>
			</Box>

			<Box className='so-setting-card-actions'>
				<Box className='so-setting-card-actions-left'></Box>
				<Box className='so-setting-card-actions-right'>
					<OKRButton className='btn-link' text={t('cancelBtn')} />
					<OKRButton className='btn-primary' text={t('saveBtn')} />
				</Box>
			</Box>
		</>
	);
};
