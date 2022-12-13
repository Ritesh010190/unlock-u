import React, { useEffect, useState } from 'react';
import { Box, FormControlLabel, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { CommittedIcon, ManagerRatingIcon, SelfRatingIcon } from '../../../../../config/svg/CommonSvgIcon';

export const PerformanceInputStream: React.FC<any> = (props: any) => {
	const { performanceFormData, handlePerformanceReviewValueChange } = props;
	const { t } = useTranslation();
	console.log('PerformanceInputStream ===> ', performanceFormData);

	return (
		<Box className='col-full '>
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<CommittedIcon />
					<Typography>{t('committedOKRsPrg')}</Typography>
				</Box>
				<Box className='setting-user-action'>
					<FormControlLabel
						control={
							<Switch
								name='scoreConsidered'
								checked={Boolean(performanceFormData?.isOkrProgressPercentage)}
								onChange={handlePerformanceReviewValueChange}
							/>
						}
						label={t('scoreConsidered')}
					/>
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							id='committed-okr-prg'
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={!performanceFormData?.isOkrProgressPercentage}
							value={performanceFormData?.okrProgressPercentage || '0'}
							name={t('committedOKRsPrg')}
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
					<FormControlLabel
						control={<Switch name='scoreConsidered' checked={Boolean(performanceFormData.isSelfRatingPercentage)} />}
						label={t('scoreConsidered')}
					/>
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							id='committed-okr-prg'
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={!performanceFormData?.isSelfRatingPercentage}
							value={performanceFormData?.selfRatingPercentage || '0'}
							name={t('selfRating')}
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
					<FormControlLabel
						control={
							<Switch
								disabled={true}
								name='scoreConsidered'
								checked={Boolean(performanceFormData.isManagerRatingPercentage)}
							/>
						}
						label={t('scoreConsidered')}
					/>
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							id='manager-rating'
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={!performanceFormData?.isManagerRatingPercentage}
							value={performanceFormData?.managerRatingPercentage || '0'}
							name={t('managerRating')}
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
