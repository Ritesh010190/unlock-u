import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { Box, FormLabel, Grid, Switch, TextField, Typography } from '@material-ui/core';
import {
	AddIconSvg,
	DeleteIcon,
	DocumentIcon,
	ScaleType,
	WeightageIcon,
} from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { CreateOKRIcon } from '../../../../../../config/svg/MyGoalSvg';
import { ResponseTypeDropdown } from './ResponseTypeDropdown';

export const CreateGoalSettings: React.FC<any> = (props: any) => {
	const { setGoalFormOpen, setTabSelected, refObject } = props;

	const { t } = useTranslation();

	return (
		<>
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
						{t('responseTypeLabel')}
					</FormLabel>
					<ResponseTypeDropdown />
				</Box>
				<Box className='goal-reponse-description'>
					<TextField
						fullWidth
						className='helperText-bottom'
						placeholder={t('Assessee can enter the answer, upload images, add links etc')}
						label={
							<>
								<DocumentIcon /> <Typography>{t('descriptionLabel')}</Typography>
							</>
						}
						name={t('descriptionLabel')}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{
							'aria-label': t('descriptionLabel'),
							disableUnderline: true,
						}}
						disabled={true}
					/>
				</Box>
				<Box className='response-action'>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch inputProps={{ 'aria-label': 'controlled' }} />
								</Box>
							</Grid>
							<Grid item>{t('isQuesMandatory')}</Grid>
						</Grid>
					</Box>
					<Box className={'col'}>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch inputProps={{ 'aria-label': 'controlled' }} />
								</Box>
							</Grid>
							<Grid item>{t('needAdditionalComments')}</Grid>
						</Grid>
					</Box>
					<Box className={`col disable-radio`}>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch disabled={true} inputProps={{ 'aria-label': 'controlled' }} />
								</Box>
							</Grid>
							<Grid item>{t('isCommentsMandatory')}</Grid>
						</Grid>
					</Box>
				</Box>
			</Box>
			<Box className='section-actions'>
				<OKRButton className='btn-add-key' icon={<AddIconSvg />} text={t('addGoalLabel')} id={'add-goal-btn'} />
				<OKRButton className='btn-text' text={t('addCategoryLabel')} id={'add-category-btn'} />
			</Box>
		</>
	);
};
