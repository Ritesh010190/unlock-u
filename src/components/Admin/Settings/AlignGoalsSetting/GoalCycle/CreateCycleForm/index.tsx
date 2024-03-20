import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormControlLabel, FormLabel, Link, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { CalendarIcon, DummyIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { ErrorIcon } from '../../../../../../config/svg/formElementIcons';
import ReactDateRangePicker from '../../../../../Common/ReactDateRangePicker';
import { getRemainingCharacter } from '../../../../../../config/utils';
import { Enums } from '../../../../../../config/enums';
import { AssignUsers } from '../../AssignUsers';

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
		goalCycleNameError,
		goalCycleTimeframeError,
		setGoalCycleTimeframeError,
		goalCycleDurationError,
		setGoalCycleDurationError,
		saveGoalCycleAsDraft,
		saveGoalCycleAsSubmit,
		setIsGoalCycleFormEdited,
		setLoader,
	} = props;
	const { t } = useTranslation();

	const [selectedUsersOptions, setSelectedUsersOptions] = useState<any>([]);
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
						<Box className='add-cycle-form-fields'>
							<Box
								className={`add-cycle-name-field ${
									goalCycleNameError?.type === 'name' && goalCycleNameError?.helperText ? 'custom-error-field' : ''
								}`}
							>
								<TextField
									id='name'
									fullWidth
									className='helperText-bottom'
									placeholder={t('goalCycleNamePlaceholder')}
									value={goalCycleData?.name || ''}
									label={
										<>
											<DummyIcon /> {t('nameLabel')}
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
									error={goalCycleNameError?.type === 'name' && goalCycleNameError?.helperText ? true : false}
									helperText={
										goalCycleNameError?.type === 'name' &&
										goalCycleNameError?.helperText && (
											<>
												<ErrorIcon />
												{goalCycleNameError?.helperText}
											</>
										)
									}
								/>
								<Typography variant='h6' className='input-label-pad'>
									{t('charactersRemaining')}: {getRemainingCharacter(goalCycleData?.name || '', 50)}
								</Typography>
							</Box>
							<Box className={`calendar-fields`}>
								<Box
									className={`add-timeframe-field helperText-bottom ${
										goalCycleTimeframeError?.type === 'timeframeDate' && goalCycleTimeframeError?.helperText
											? 'custom-error-field'
											: ''
									}`}
								>
									<FormLabel id='add-timeframe' component='legend' className='form-label-required'>
										<CalendarIcon />
										{t('timeframeLabel')}
										<i style={{ color: 'red' }}>*</i>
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
												setIsGoalCycleFormEdited(true);
												setSelectedTimeframeDateRange(range);
												setGoalCycleData({ ...goalCycleData, startDate: start, endDate: end });
												setGoalCycleTimeframeError({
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
									{goalCycleTimeframeError?.type === 'timeframeDate' && goalCycleTimeframeError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {goalCycleTimeframeError?.helperText}
										</Typography>
									) : (
										<></>
									)}
								</Box>
								<Box
									className={`add-timeframe-field helperText-bottom ${
										goalCycleDurationError?.type === 'settingDurationDate' && goalCycleDurationError?.helperText
											? 'custom-error-field'
											: ''
									}`}
								>
									<FormLabel id='set-a-duration' component='legend' className='form-label-required'>
										<CalendarIcon />
										{t('settingDurationLabel')}
										<i style={{ color: 'red' }}>*</i>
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
												setIsGoalCycleFormEdited(true);
												setSelectedDurationDateRange(range);
												setGoalCycleData({
													...goalCycleData,
													settingDurationStartDate: start,
													settingDurationEndDate: end,
												});
												setGoalCycleDurationError({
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

									{goalCycleDurationError?.type === 'settingDurationDate' && goalCycleDurationError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {goalCycleDurationError?.helperText}
										</Typography>
									) : (
										<></>
									)}
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<AssignUsers
					{...props}
					setIsGoalCycleFormEdited={setIsGoalCycleFormEdited}
					selectedUsersOptions={selectedUsersOptions}
					setSelectedUsersOptions={setSelectedUsersOptions}
					setLoader={setLoader}
				/>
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
