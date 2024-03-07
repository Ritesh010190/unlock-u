import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormControlLabel, FormLabel, Link, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { CalendarIcon, TickIcon, WeightageIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { CancelIcon } from '../../../../../../config/svg/Action';
import { GoalCycleAssignUsers } from '../GoalCycleAssignUsers';
import { ErrorIcon } from '../../../../../../config/svg/formElementIcons';
import ReactDateRangePicker from '../../../../../Common/ReactDateRangePicker';
import { formatDate, getRemainingCharacter } from '../../../../../../config/utils';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import { Enums } from '../../../../../../config/enums';

export const CreateCycleForm: React.FC<any> = (props: any) => {
	const {
		minDateValue,
		maxDateValue,
		handleGoalCycleBackButtonOnClick,
		selectedTimeframeDateRange,
		setSelectedTimeframeDateRange,
		selectedDurationDateRange,
		setSelectedDurationDateRange,
		goalCycleData,
		setGoalCycleData,
		handleGoalCycleValueChange,
		goalCycleError,
		setGoalCycleError,
		saveGoalCycleAsDraft,
		saveGoalCycleAsSubmit,
	} = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='create-cycle-form'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='back-to-main' onClick={handleGoalCycleBackButtonOnClick}>
							<Typography variant='body2'>
								<Link id='back-btn'>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
						<Typography variant='h2'>{t('goalCycleLable')}</Typography>
					</Box>
				</Box>
				<Box className='full-rectangular-card create-cycle-form-card'>
					<Box className='add-cycle-form-wrapper'>
						<Box className='add-cycle-form-field'>
							<TextField
								id='name'
								fullWidth
								className='helperText-bottom'
								required
								placeholder={t('goalCycleNamePlaceholder')}
								value={goalCycleData?.name || ''}
								label={
									<>
										<WeightageIcon /> <Typography>{t('nameLabel')}</Typography>
										<i style={{ color: 'red' }}>*</i>
									</>
								}
								name='name'
								onChange={handleGoalCycleValueChange}
								inputProps={{ maxLength: 50 }}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									'aria-label': t('nameLabel'),
									disableUnderline: true,
								}}
								error={goalCycleError?.type === 'name' && goalCycleError?.helperText ? true : false}
								helperText={
									goalCycleError?.type === 'name' &&
									goalCycleError?.helperText && (
										<Fragment>
											<ErrorIcon />
											{goalCycleError?.helperText}
										</Fragment>
									)
								}
							/>
							<Typography variant='h6' className='input-label-pad'>
								{t('charactersRemaining')}: {getRemainingCharacter(goalCycleData?.name || '', 50)}
							</Typography>
						</Box>
						<GoalCycleAssignUsers />
					</Box>
					<Box className='add-cycle-form-wrapper'>
						<Box className={`add-cycle-form-field`}>
							<FormLabel id='set-a-duration' component='legend' className='form-label-required'>
								<CalendarIcon />
								{t('timeframeLabel')}
								<sup>*</sup>
							</FormLabel>
							<ReactDateRangePicker
								type={'ContributorList'}
								name='timeframeDate'
								selectedCycleDetails={{}}
								startDateValue={goalCycleData?.startDate ? new Date(goalCycleData?.startDate) : null}
								endDateValue={goalCycleData?.endDate ? new Date(goalCycleData?.endDate) : null}
								minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
								maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
								handleDateSelection={(range: any, start: any, end: any) => {
									if (range && start && end) {
										setSelectedTimeframeDateRange(range);
										setGoalCycleData({ ...goalCycleData, startDate: start, endDate: end });
										setGoalCycleError({
											error: '',
											helperText: '',
											type: '',
										});
									}
								}}
								isDateRangeTextFieldVisible={true}
								isOnlyDueDateVisible={false}
								allCycleDetails={[]}
								isCycleVisible={false}
								isEndOfMonthVisible={false}
								numberOfCalendars={Enums.TWO}
								selectionType={'range'}
								selectedDateRange={selectedTimeframeDateRange}
								setSelectedDateRange={setSelectedTimeframeDateRange}
								placeholderText={t('selectedDateRange')}
								isDatePickerDisable={false}
							/>

							{goalCycleError?.type === 'timeframeDate' && goalCycleError?.helperText ? (
								<Typography className='error-field'>
									<ErrorIcon /> {goalCycleError?.helperText}
								</Typography>
							) : (
								<></>
							)}
						</Box>
					</Box>
					<Box className='add-cycle-form-wrapper'>
						<Box className={`add-cycle-form-field`}>
							<FormLabel id='set-a-duration' component='legend' className='form-label-required'>
								<CalendarIcon />
								{t('settingDurationLabel')}
								<sup>*</sup>
							</FormLabel>
							<ReactDateRangePicker
								type={'ContributorList'}
								name='settingDurationDate'
								selectedCycleDetails={{}}
								startDateValue={
									goalCycleData?.settingDurationStartDate ? new Date(goalCycleData?.settingDurationStartDate) : null
								}
								endDateValue={
									goalCycleData?.settingDurationEndDate ? new Date(goalCycleData?.settingDurationEndDate) : null
								}
								minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
								maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
								handleDateSelection={(range: any, start: any, end: any) => {
									if (range && start && end) {
										setSelectedDurationDateRange(range);
										setGoalCycleData({
											...goalCycleData,
											settingDurationStartDate: start,
											settingDurationEndDate: end,
										});
										setGoalCycleError({
											error: '',
											helperText: '',
											type: '',
										});
									}
								}}
								isDateRangeTextFieldVisible={true}
								isOnlyDueDateVisible={false}
								allCycleDetails={[]}
								isCycleVisible={false}
								isEndOfMonthVisible={false}
								numberOfCalendars={Enums.TWO}
								selectionType={'range'}
								selectedDateRange={selectedDurationDateRange}
								setSelectedDateRange={setSelectedDurationDateRange}
								placeholderText={t('selectedDateRange')}
								isDatePickerDisable={false}
							/>

							{goalCycleError?.type === 'settingDurationDate' && goalCycleError?.helperText ? (
								<Typography className='error-field'>
									<ErrorIcon /> {goalCycleError?.helperText}
								</Typography>
							) : (
								<></>
							)}
						</Box>
					</Box>
				</Box>
				<Box className='create-goal-cycle-actions'>
					<OKRButton
						className='btn-link'
						id='save-as-draft'
						handleClick={saveGoalCycleAsDraft}
						text={t('saveAsDraft')}
					/>
					<OKRButton className='btn-primary' id='save-btn' handleClick={saveGoalCycleAsSubmit} text={t('saveBtn')} />
				</Box>
			</Box>
		</>
	);
};
