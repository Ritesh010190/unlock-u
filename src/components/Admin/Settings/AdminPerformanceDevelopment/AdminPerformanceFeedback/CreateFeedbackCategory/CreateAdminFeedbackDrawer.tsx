import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CalendarIcon, NameRenameIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { ErrorIcon } from '../../../../../../config/svg/formElementIcons';
import { FeedbackCategoryDropdown } from './FeedbackCategoryDropdown';
import { NumberFormatComponent } from '../../../../../Common/NumberFormat';
import { FeedbackTimeFrame, FeedbackTimeFrameType } from '../../../../../../config/constant';

export const CreateAdminFeedbackDrawer: React.FC<any> = (props: any) => {
	const { createEditData, updateFieldData, errorObjectData, setErrorObjectData } = props;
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
							inputProps={{ maxLength: 15 }}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								'aria-label': t('categoryName'),
								disableUnderline: true,
							}}
							name={'title'}
							helperText={
								errorObjectData &&
								errorObjectData.name && (
									<Fragment>
										<ErrorIcon />
										Category name is required
									</Fragment>
								)
							}
							defaultValue={createEditData.name}
							onChange={(e: any) => {
								updateFieldData('name', e.target.value);
								setErrorObjectData({ ...errorObjectData, name: false });
							}}
						/>
					</Box>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-form-fields-group feedback-cat-fields-group'>
							<Box className='drawer-input-field drawer-input-field-col2'>
								<Box className='helperText-bottom' id='feedback-category-timeframe'>
									<FormLabel id='scale-type' component='legend'>
										<CalendarIcon />
										{t('timeFrameText')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									<FeedbackCategoryDropdown
										feedbackTypesOptions={FeedbackTimeFrame}
										setSelectedValue={(e: any) => {
											updateFieldData('timeframe', e);
										}}
										selectedValue={createEditData.timeframe}
									/>
									{errorObjectData && errorObjectData.timeframe && (
										<Typography className='error-field'>
											<ErrorIcon /> Timeframe is required
										</Typography>
									)}
								</Box>
								{createEditData?.timeframe === 1 && (
									<Box className='helperText-bottom' id='feedback-category-timeframe-type'>
										<FormLabel id='scale-type' component='legend'>
											<CalendarIcon />
											{t('Timeframe Type')}
											<i style={{ color: 'red' }}>*</i>
										</FormLabel>
										<FeedbackCategoryDropdown
											feedbackTypesOptions={FeedbackTimeFrameType}
											setSelectedValue={(e: any) => {
												updateFieldData('timeframeType', e);
											}}
											selectedValue={createEditData.timeframeType}
										/>
										{errorObjectData && errorObjectData.timeframeType && (
											<Typography className='error-field'>
												<ErrorIcon /> Timeframe type is required
											</Typography>
										)}
									</Box>
								)}
							</Box>
							<Box className='drawer-input-field drawer-input-field-col2'>
								{createEditData?.timeframe === 1 && createEditData?.timeframeType === 2 && (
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
												inputComponent: NumberFormatComponent,
											}}
											name={'title'}
											onChange={(e: any) => {
												updateFieldData('timeframeDuration', e.target.value);
												setErrorObjectData({ ...errorObjectData, timeframeDuration: false });
											}}
											defaultValue={createEditData.timeframeDuration}
											helperText={
												errorObjectData &&
												errorObjectData.timeframeDuration && (
													<Fragment>
														<ErrorIcon />
														Duration is required
													</Fragment>
												)
											}
										/>
									</Box>
								)}
								{createEditData?.timeframe === 1 && createEditData?.timeframeType === 2 && (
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
												inputComponent: NumberFormatComponent,
											}}
											name={'title'}
											onChange={(e: any) => {
												updateFieldData('reminderDuration', e.target.value);
												setErrorObjectData({ ...errorObjectData, reminderDuration: false });
											}}
											defaultValue={createEditData.reminderDuration}
											helperText={
												errorObjectData &&
												errorObjectData.reminderDuration && (
													<Fragment>
														<ErrorIcon />
														Notification Duration is required
													</Fragment>
												)
											}
										/>
									</Box>
								)}
							</Box>
						</Box>
					</Box>
				</Box>
			</form>
		</Box>
	);
};
