import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import {
	CalendarIcon,
	CategoryIcon,
	DocumentIcon,
	NameRenameIcon,
	ReviewersIcon,
	ScaleType,
} from '../../../../config/svg/CommonSvgIcon';
import { FeedbackTypeDropdown } from './FeedbackTypeDropdown';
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
							<Box className='drawer-input-field drawer-input-field-col2'>
								<Box>
									<FormLabel id='scale-type' component='legend'>
										<ScaleType />
										{t('typeLabel')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									<FeedbackTypeDropdown />
								</Box>
								<Box>
									<FormLabel id='scale-type' component='legend'>
										<CategoryIcon />
										{t('categoryLevel')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									<FeedbackTypeDropdown />
									<Typography variant='h6' className='input-label-pad'>
										25 days review period
									</Typography>
								</Box>
							</Box>
							<Box className='drawer-input-field drawer-input-field-col2'>
								<Box className='helperText-bottom'>
									<FormLabel id='pip-timeframe' component='legend'>
										<CalendarIcon />
										{t('timeFrameText')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
								</Box>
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
