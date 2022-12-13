import React, { Fragment, useState } from 'react';
import { Box, FormControlLabel, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { CommittedIcon, ManagerRatingIcon, SelfRatingIcon } from '../../../../../config/svg/CommonSvgIcon';

export const PerformanceInputStream: React.FC<any> = (props: any) => {
	const { performanceFormData } = props;
	const { t } = useTranslation();

	return (
		<Box className='col-full '>
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<CommittedIcon />
					<Typography>{t('committedOKRsPrg')}</Typography>
				</Box>
				<Box className='setting-user-action'>
					<FormControlLabel control={<Switch name='scoreConsidered' />} label={t('scoreConsidered')} />
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							id='committed-okr-prg'
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							value={'0%'}
							name={t('committedOKRsPrg')}
							//error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon />
							// 	</>
							// }
							onChange={(e) => {}}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('percentScore'), disableUnderline: true }}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<SelfRatingIcon />
					<Typography>{t('selfRating')}</Typography>
				</Box>
				<Box className='setting-user-action'>
					<FormControlLabel control={<Switch name='scoreConsidered' />} label={t('scoreConsidered')} />
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							id='committed-okr-prg'
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							value={'0%'}
							name={t('selfRating')}
							//error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon />
							// 	</>
							// }
							onChange={(e) => {}}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('percentScore'), disableUnderline: true }}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<ManagerRatingIcon />
					<Typography>{t('managerRating')}</Typography>
				</Box>
				<Box className='setting-user-action'>
					<FormControlLabel control={<Switch name='scoreConsidered' />} label={t('scoreConsidered')} />
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							id='manager-rating'
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							value={'0%'}
							name={t('managerRating')}
							//error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon />
							// 	</>
							// }
							onChange={(e) => {}}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('percentScore'), disableUnderline: true }}
						/>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
