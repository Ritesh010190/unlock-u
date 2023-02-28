import React from 'react';
import { Box, FormControlLabel, Switch, TextField, Typography, InputAdornment, FormLabel } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import {
	CalendarIcon,
	CommittedIcon,
	FinalRatingIcon,
	ManagerRatingIcon,
	Perform360Icon,
	SelfRatingIcon,
} from '../../../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../../../config/enums';
import { NumberFormatComponent } from '../../../../Common/NumberFormat';
import { supportModuleAlign } from '../../../AdminConstant';
import { checkSupportPermissionType } from '../../../../../config/utils';
import ReactDateRangePicker from '../../../../Common/ReactDateRangePicker';
import { SelfReviewIcon, TeamReviewIcon } from '../../../../../config/svg/CommonSvg';

export const PerformanceInputStream: React.FC<any> = (props: any) => {
	const { performanceFormData, handlePerformanceReviewValueChange, type, editableDetails } = props;
	const { t } = useTranslation();

	return (
		<Box className='col-full '>
			{checkSupportPermissionType(supportModuleAlign) ? (
				<Box className='setting-blue-box committed-okr-box'>
					<Box className='setting-blue-box-head'>
						<CommittedIcon />
						<Typography>{t('committedOKRsPrg')}</Typography>
					</Box>

					<Box className='setting-user-action'>
						<FormControlLabel
							control={
								<Switch
									name='isOkrProgressPercentage'
									disabled={type === 'View' || (type === 'Edit' && editableDetails.status === Enums.TWO) ? true : false}
									checked={Boolean(performanceFormData?.isOkrProgressPercentage)}
									onChange={handlePerformanceReviewValueChange}
								/>
							}
							label={t('scoreConsidered')}
						/>
						<Box className='setting-des'>
							{/* <Typography variant='h6'>{t('scoreFinalAssessment')}</Typography> */}
							<TextField
								fullWidth
								className='helperText-bottom'
								placeholder={t('percentScore')}
								disabled={
									!performanceFormData?.isOkrProgressPercentage ||
									type === 'View' ||
									(type === 'Edit' && editableDetails.status === Enums.TWO)
										? true
										: false
								}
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
					<Box className='committed-okr-des-box'>
						<Typography variant='h6'>{t('performCommittedOkr')}</Typography>
					</Box>
				</Box>
			) : (
				<></>
			)}
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<SelfReviewIcon />
					<Typography>{t('selfRating')}</Typography>
				</Box>
				<Box className='setting-user-action'>
					<FormControlLabel
						control={
							<Switch
								name='isSelfRatingPercentage'
								disabled={type === 'View' || (type === 'Edit' && editableDetails.status === Enums.TWO) ? true : false}
								onChange={handlePerformanceReviewValueChange}
								checked={Boolean(performanceFormData.isSelfRatingPercentage)}
							/>
						}
						label={t('scoreConsidered')}
					/>
					<Box className='setting-des'>
						{/* <Typography variant='h6'>{t('scoreFinalAssessment')}</Typography> */}
						<TextField
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={
								!performanceFormData?.isSelfRatingPercentage ||
								type === 'View' ||
								(type === 'Edit' && editableDetails.status === Enums.TWO)
									? true
									: false
							}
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
				<Box className='helperText-bottom perform-txt-field drawer-date-field'>
					<FormLabel id='set-a-duration' component='legend'>
						<CalendarIcon />
						{t('setDuration')}
					</FormLabel>
					<ReactDateRangePicker
						type={'ContributorList'}
						selectedCycleDetails={{}}
						startDateValue={null}
						endDateValue={null}
						minimumDate={new Date()}
						maximumDate={new Date()}
						// handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
						// 	range && handleDateOverlapCheck(range, start, end);
						// }}
						isDateRangeTextFieldVisible={true}
						isOnlyDueDateVisible={false}
						allCycleDetails={[]}
						isCycleVisible={false}
						isEndOfMonthVisible={false}
						numberOfCalendars={2}
						selectionType={'range'}
						selectedDateRange={null}
						setSelectedDateRange={(range: any) => {
							// console.log('setSelectedDateRange ===>', range);
						}}
						placeholderText={t('selectedDateRange')}
						isDatePickerDisable={type === 'View' ? true : false}
					/>
				</Box>
			</Box>
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<TeamReviewIcon />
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
						{/* <Typography variant='h6'>{t('scoreFinalAssessment')}</Typography> */}
						<TextField
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={
								!performanceFormData?.isManagerRatingPercentage ||
								type === 'View' ||
								(type === 'Edit' && editableDetails.status === Enums.TWO)
									? true
									: false
							}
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
				<Box className='helperText-bottom perform-txt-field drawer-date-field'>
					<FormLabel id='set-a-duration' component='legend'>
						<CalendarIcon />
						{t('setDuration')}
					</FormLabel>
					<ReactDateRangePicker
						type={'ContributorList'}
						selectedCycleDetails={{}}
						startDateValue={null}
						endDateValue={null}
						minimumDate={new Date()}
						maximumDate={new Date()}
						// handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
						// 	range && handleDateOverlapCheck(range, start, end);
						// }}
						isDateRangeTextFieldVisible={true}
						isOnlyDueDateVisible={false}
						allCycleDetails={[]}
						isCycleVisible={false}
						isEndOfMonthVisible={false}
						numberOfCalendars={2}
						selectionType={'range'}
						selectedDateRange={null}
						setSelectedDateRange={(range: any) => {
							// console.log('setSelectedDateRange ===>', range);
						}}
						placeholderText={t('selectedDateRange')}
						isDatePickerDisable={type === 'View' ? true : false}
					/>
				</Box>
			</Box>
			<Box className='setting-blue-box'>
				<Box className='setting-blue-box-head'>
					<Perform360Icon />
					<Typography>{t('assessment360')}</Typography>
				</Box>
				<Box className='setting-user-action'>
					<FormControlLabel control={<Switch name='isSelfRatingPercentage' />} label={t('scoreConsidered')} />
					<Box className='setting-des'>
						{/* <Typography variant='h6'>{t('scoreFinalAssessment')}</Typography> */}
						<TextField
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={false}
							value={'0'}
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
				<Box className='helperText-bottom perform-txt-field drawer-date-field'>
					<FormLabel id='set-a-duration' component='legend'>
						<CalendarIcon />
						{t('setDuration')}
					</FormLabel>
					<ReactDateRangePicker
						type={'ContributorList'}
						selectedCycleDetails={{}}
						startDateValue={null}
						endDateValue={null}
						minimumDate={new Date()}
						maximumDate={new Date()}
						// handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
						// 	range && handleDateOverlapCheck(range, start, end);
						// }}
						isDateRangeTextFieldVisible={true}
						isOnlyDueDateVisible={false}
						allCycleDetails={[]}
						isCycleVisible={false}
						isEndOfMonthVisible={false}
						numberOfCalendars={2}
						selectionType={'range'}
						selectedDateRange={null}
						setSelectedDateRange={(range: any) => {
							// console.log('setSelectedDateRange ===>', range);
						}}
						placeholderText={t('selectedDateRange')}
						isDatePickerDisable={type === 'View' ? true : false}
					/>
				</Box>
			</Box>
			<Box className='setting-blue-box final-rating-box'>
				<Box className='setting-blue-box-head'>
					<FinalRatingIcon />
					<Typography>{t('finalRatingLabel')}</Typography>
				</Box>
				<Box className='setting-user-action'>
					<FormControlLabel control={<></>} label={t('finalRatingLabel')} />
					<Box className='setting-des'>
						{/* <Typography variant='h6'>{t('scoreFinalAssessment')}</Typography> */}
						<TextField
							fullWidth
							className='helperText-bottom'
							placeholder={t('percentScore')}
							disabled={
								!performanceFormData?.isManagerRatingPercentage ||
								type === 'View' ||
								(type === 'Edit' && editableDetails.status === Enums.TWO)
									? true
									: false
							}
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
				<Box className='helperText-bottom perform-txt-field drawer-date-field'>
					<FormLabel id='set-a-duration' component='legend'>
						<CalendarIcon />
						{t('setDuration')}
					</FormLabel>
					<ReactDateRangePicker
						type={'ContributorList'}
						selectedCycleDetails={{}}
						startDateValue={null}
						endDateValue={null}
						minimumDate={new Date()}
						maximumDate={new Date()}
						// handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
						// 	range && handleDateOverlapCheck(range, start, end);
						// }}
						isDateRangeTextFieldVisible={true}
						isOnlyDueDateVisible={false}
						allCycleDetails={[]}
						isCycleVisible={false}
						isEndOfMonthVisible={false}
						numberOfCalendars={2}
						selectionType={'range'}
						selectedDateRange={null}
						setSelectedDateRange={(range: any) => {
							// console.log('setSelectedDateRange ===>', range);
						}}
						placeholderText={t('selectedDateRange')}
						isDatePickerDisable={type === 'View' ? true : false}
					/>
				</Box>
			</Box>
		</Box>
	);
};
