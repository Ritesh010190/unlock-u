import React, { useEffect, useState } from 'react';
import { Box, FormControlLabel, Link, Switch, TextField, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { TickIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { CancelIcon } from '../../../../../../config/svg/Action';

export const CreateGoalForm: React.FC<any> = (props: any) => {
	const { setGoalFormOpen, setTabSelected, refObject } = props;

	const { t } = useTranslation();

	const handleBackButtonOnClick = () => {
		setGoalFormOpen(false);
		setTabSelected(1);
	};

	return (
		<>
			<Box className='create-goal-form'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='back-to-main' onClick={handleBackButtonOnClick}>
							<Typography variant='body2'>
								<Link id='back-btn'>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
						<Typography variant='h2'>{t('goalFormCreation')}</Typography>
					</Box>
				</Box>
				<div ref={refObject}>
					<Box className='full-rectangular-card create-goal-form-card'>
						<Box className='add-goal-form-wrapper'>
							<Box className='add-goal-form-field-edit'>
								<Typography variant='h4'>Bench Sales</Typography>
							</Box>
							<Box className='helperText-bottom add-goal-form-field'>
								<TextField className='add-goal-field' placeholder={t('addGoalFormName')} fullWidth />
								<Box className='add-goal-form-actions'>
									<OKRButton className='add-goal-cancel-btn' icon={<CancelIcon />} />
									<OKRButton className='add-goal-save-btn' icon={<TickIcon />} />
								</Box>
							</Box>
						</Box>
						<Box className='weightage-toggle-wrapper'>
							<Box className='weightage-switch'>
								<FormControlLabel
									control={<Switch name='categoryWeightage' checked={false} />}
									label={t('categoryWeightage')}
									labelPlacement='end'
									className='toggle-label'
								/>
							</Box>
							<Box className='weightage-switch'>
								<FormControlLabel
									control={<Switch name='goalWeightage' checked={false} />}
									label={t('goalWeightage')}
									labelPlacement='end'
									className='toggle-label'
								/>
							</Box>
						</Box>
					</Box>
				</div>
			</Box>
		</>
	);
};
