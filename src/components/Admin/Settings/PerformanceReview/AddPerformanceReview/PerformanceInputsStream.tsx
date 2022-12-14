import React from 'react';
import { Box, FormControlLabel, Switch, TextField, Typography, InputAdornment } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { CommittedIcon, ManagerRatingIcon, SelfRatingIcon } from '../../../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../../../config/enums';
import { NumberFormatComponent } from '../../../../Common/NumberFormat';

export const PerformanceInputStream: React.FC<any> = (props: any) => {
	const { performanceFormData, handlePerformanceReviewValueChange } = props;
	const { t } = useTranslation();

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
								name='isOkrProgressPercentage'
								checked={Boolean(performanceFormData?.isOkrProgressPercentage)}
								onChange={handlePerformanceReviewValueChange}
							/>
						}
						label={t('scoreConsidered')}
					/>
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={!performanceFormData?.isOkrProgressPercentage}
							value={performanceFormData?.okrProgressPercentage || '0'}
							onChange={handlePerformanceReviewValueChange}
							name={'okrProgressPercentage'}
							InputLabelProps={{
								shrink: true,
							}}
							inputProps={{
								maxLength: Enums.FIVE,
								inputType: 'numberFieldProgress',
							}}
							InputProps={{
								inputComponent: NumberFormatComponent,
								'aria-label': t('percentScore'),
								disableUnderline: true,
								endAdornment: (
									<InputAdornment position='end'>
										<>%</>
									</InputAdornment>
								),
							}}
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
						control={
							<Switch
								name='isSelfRatingPercentage'
								onChange={handlePerformanceReviewValueChange}
								checked={Boolean(performanceFormData.isSelfRatingPercentage)}
							/>
						}
						label={t('scoreConsidered')}
					/>
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={!performanceFormData?.isSelfRatingPercentage}
							value={performanceFormData?.selfRatingPercentage || '0'}
							onChange={handlePerformanceReviewValueChange}
							name={'selfRatingPercentage'}
							InputLabelProps={{
								shrink: true,
							}}
							inputProps={{
								maxLength: Enums.FIVE,
								inputType: 'numberFieldProgress',
							}}
							InputProps={{
								inputComponent: NumberFormatComponent,
								'aria-label': t('percentScore'),
								disableUnderline: true,
								endAdornment: (
									<InputAdornment position='end'>
										<>%</>
									</InputAdornment>
								),
							}}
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
								name='isManagerRatingPercentage'
								onChange={handlePerformanceReviewValueChange}
								checked={Boolean(performanceFormData.isManagerRatingPercentage)}
							/>
						}
						label={t('scoreConsidered')}
					/>
					<Box className='setting-des'>
						<Typography variant='h6'>{t('scoreFinalAssessment')}</Typography>
						<TextField
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={!performanceFormData?.isManagerRatingPercentage}
							value={performanceFormData?.managerRatingPercentage || '0'}
							onChange={handlePerformanceReviewValueChange}
							name={'managerRatingPercentage'}
							InputLabelProps={{
								shrink: true,
							}}
							inputProps={{
								maxLength: Enums.FIVE,
								inputType: 'numberFieldProgress',
							}}
							InputProps={{
								inputComponent: NumberFormatComponent,
								'aria-label': t('percentScore'),
								disableUnderline: true,
								endAdornment: (
									<InputAdornment position='end'>
										<>%</>
									</InputAdornment>
								),
							}}
						/>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
