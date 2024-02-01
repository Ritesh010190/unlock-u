import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CalendarIcon, NameRenameIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { ErrorIcon } from '../../../../../../config/svg/formElementIcons';
import { FeedbackCategoryDropdown } from './FeedbackCategoryDropdown';

export const CreateAdminFeedbackDrawer: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='drawer-content-panel create-feedback-drawer'>
			<form className='drawer-form-fields' noValidate autoComplete='off'>
				<Box className='drawer-form-fields'>
					<Box className='drawer-input-field' id='feedback-category-title'>
						<TextField
							fullWidth
							label={
								<Fragment>
									<NameRenameIcon />
									{t('categoryName')}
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
								'aria-label': t('categoryName'),
								disableUnderline: true,
							}}
							name={'title'}
							helperText={
								<Fragment>
									<ErrorIcon />
									Category name is required
								</Fragment>
							}
						/>
					</Box>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-form-fields-group'>
							<Box className='drawer-input-field drawer-input-field-col2'>
								<Box className='helperText-bottom' id='feedback-category-timeframe'>
									<FormLabel id='scale-type' component='legend'>
										<CalendarIcon />
										{t('timeFrameText')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									<FeedbackCategoryDropdown />
									<Typography className='error-field'>
										<ErrorIcon /> Timeframe is required
									</Typography>
								</Box>
								<Box className='helperText-bottom' id='feedback-category-timeframe-type'>
									<FormLabel id='scale-type' component='legend'>
										<CalendarIcon />
										{t('Timeframe Type')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									<FeedbackCategoryDropdown />
									<Typography className='error-field'>
										<ErrorIcon /> Timeframe type is required
									</Typography>
								</Box>
							</Box>
							<Box className='drawer-input-field drawer-input-field-col2'>
								<Box className='okr-team-dropdown' id='feedback-category-duration'>
									<TextField
										fullWidth
										label={
											<Fragment>
												<NameRenameIcon />
												{t('Duration')}
												<i style={{ color: 'red' }}>*</i>
											</Fragment>
										}
										className='helperText-bottom'
										placeholder={t('Enter Duration')}
										inputProps={{ maxLength: 50 }}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{
											'aria-label': t('Duration'),
											disableUnderline: true,
										}}
										name={'title'}
										helperText={
											<Fragment>
												<ErrorIcon />
												Duration is required
											</Fragment>
										}
									/>
								</Box>
								<Box className='okr-team-dropdown' id='feedback-category-noti-duration'>
									<TextField
										fullWidth
										label={
											<Fragment>
												<NameRenameIcon />
												{t('Notification Duration')}
												<i style={{ color: 'red' }}>*</i>
											</Fragment>
										}
										className='helperText-bottom'
										placeholder={t('Enter notification uration')}
										inputProps={{ maxLength: 50 }}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{
											'aria-label': t('Duration'),
											disableUnderline: true,
										}}
										name={'title'}
										helperText={
											<Fragment>
												<ErrorIcon />
												Notification Duration is required
											</Fragment>
										}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</form>
		</Box>
	);
};
