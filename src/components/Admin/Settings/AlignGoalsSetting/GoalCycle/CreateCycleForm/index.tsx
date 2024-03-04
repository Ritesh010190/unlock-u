import React, { useEffect, useState } from 'react';
import { Box, FormControlLabel, Link, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { TickIcon, WeightageIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { CancelIcon } from '../../../../../../config/svg/Action';
import { GoalCycleAssignUsers } from '../GoalCycleAssignUsers';

export const CreateCycleForm: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='create-cycle-form'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='back-to-main'>
							<Typography variant='body2'>
								<Link id='back-btn'>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
						<Typography variant='h2'>{t('goalCycleLable')}</Typography>
					</Box>
				</Box>
				<Box className='full-rectangular-card create-cycle-form-card'>
					<Box className='add-cycle-form-wrapper'>
						<Box className='add-cycle-form-field'>
							<TextField
								fullWidth
								className='helperText-bottom'
								placeholder={t('Enter the cycle name')}
								label={
									<>
										<WeightageIcon /> <Typography>{t('nameLabel')}</Typography>
										<i style={{ color: 'red' }}>*</i>
									</>
								}
								name={t('nameLabel')}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									'aria-label': t('nameLabel'),
									disableUnderline: true,
								}}
							/>
							<Typography variant='h6' className='input-label-pad'>
								{t('charactersRemaining')}: 50
							</Typography>
						</Box>
						<GoalCycleAssignUsers />
					</Box>
				</Box>
				<Box className='create-goal-cycle-actions'>
					<OKRButton className='btn-link' id='save-as-draft' text={t('saveAsDraft')} />
					<OKRButton className='btn-primary' id='save-btn' text={t('saveBtn')} />
				</Box>
			</Box>
		</>
	);
};
