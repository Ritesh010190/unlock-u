import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DocumentIcon, NameRenameIcon, ReviewersIcon, ScaleType } from '../../../../config/svg/CommonSvgIcon';
import { FeedbackTypeDropdown } from './FeedbackTypeDropdown';
import { SearchPeopleIcon } from '../../../../config/svg/MyGoalSvg';
import { TeamIcon } from '../../../../config/svg/CommonSvg';
import { TeamsIcon } from '../../../../config/svg/formElementIcons';
import { UploadDocuments } from '../../Common/UploadDocuments';

export const CreateFeedbackDrawer: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='drawer-content-panel create-feedback-drawer'>
			<form className='drawer-form-fields' noValidate autoComplete='off'>
				<Box className='drawer-form-fields'>
					<Box className='drawer-input-field'></Box>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-form-fields-group'>
							<Box className='drawer-input-field'>
								<FormLabel id='scale-type' component='legend'>
									<ScaleType />
									{t('typeLabel')}
									<i style={{ color: 'red' }}>*</i>
								</FormLabel>
								<FeedbackTypeDropdown />
							</Box>
							<Box className='drawer-input-field'>
								<TextField
									fullWidth
									id='feedback-title'
									label={
										<Fragment>
											<NameRenameIcon />
											{t('titleLabel')}
											<i style={{ color: 'red' }}>*</i>
										</Fragment>
									}
									className='helperText-bottom'
									maxRows={3}
									multiline
									placeholder={t('enterTitleText')}
									inputProps={{ maxLength: 50 }}
									InputLabelProps={{
										shrink: true,
									}}
									InputProps={{
										'aria-label': t('titleLabel'),
										disableUnderline: true,
									}}
									name={'title'}
									value={''}
								/>
								<Typography variant='h6' className='input-label-pad'>
									50 {t('charactersRemaining')}
								</Typography>
							</Box>
							<Box className='drawer-input-field'>
								<TextField
									fullWidth
									id='feedback-summary'
									label={
										<Fragment>
											<DocumentIcon />
											{t('summaryLabel')}
										</Fragment>
									}
									className='helperText-bottom'
									maxRows={3}
									multiline
									placeholder={t('feedbackSummaryPlaceholder')}
									InputLabelProps={{
										shrink: true,
									}}
									InputProps={{
										'aria-label': t('summaryLabel'),
										disableUnderline: true,
									}}
									name={'summary'}
									value={''}
								/>
							</Box>
							<Box className='drawer-input-field'>
								<FormLabel id='pip-review-dates' component='legend'>
									<ReviewersIcon />
									{t('reviewersLabel')}
									<i style={{ color: 'red' }}>*</i>
								</FormLabel>
								<Box className='feedback-reviewers-notes'>
									<Typography variant='h6'>{t('feedbackReviewersNotes')}</Typography>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='drawer-input-field'>
						<UploadDocuments />
					</Box>
				</Box>
			</form>
		</Box>
	);
};
