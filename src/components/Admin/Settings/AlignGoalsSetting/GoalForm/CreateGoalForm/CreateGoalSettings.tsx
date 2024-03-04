import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { DeleteIcon, ScaleType, WeightageIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { CreateOKRIcon } from '../../../../../../config/svg/MyGoalSvg';
import { ResponseTypeDropdown } from './ResponseTypeDropdown';

export const CreateGoalSettings: React.FC<any> = (props: any) => {
	const { setGoalFormOpen, setTabSelected, refObject } = props;

	const { t } = useTranslation();

	return (
		<Box className='create-goal-row'>
			<Box className='goal-info'>
				<Box className='col-1'>
					<TextField
						className='helperText-bottom'
						label={
							<>
								<CreateOKRIcon /> <Typography>{t('goalLabel')} 1</Typography>
							</>
						}
						placeholder={t('enterGoals')}
						name={t('goalLabel')}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{ 'aria-label': t('goalLabel'), disableUnderline: true }}
					/>
				</Box>
				<Box className='col-2'>
					<Box className='weightage-field'>
						<TextField
							fullWidth
							className='helperText-bottom'
							placeholder={t('enterWeightage')}
							label={
								<>
									<WeightageIcon /> <Typography>{t('weightageLabel')}</Typography>
								</>
							}
							name={t('weightageLabel')}
							InputLabelProps={{
								shrink: true,
							}}
							inputProps={{
								maxLength: 3,
							}}
							InputProps={{
								'aria-label': t('weightageLabel'),
								disableUnderline: true,
							}}
						/>
					</Box>
					<OKRButton icon={<DeleteIcon />} className='editIcon' title={t('delete')} />
				</Box>
			</Box>
			<Box className='goal-response-type'>
				<FormLabel component='legend'>
					<ScaleType />
					{t('Response Type')}
				</FormLabel>
				<ResponseTypeDropdown />
			</Box>
		</Box>
	);
};
