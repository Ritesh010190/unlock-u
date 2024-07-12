import React, { useEffect, useState } from 'react';
import {
	Box,
	FormControl,
	FormControlLabel,
	FormLabel,
	Link,
	Radio,
	RadioGroup,
	TextField,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../config/svg/GlobalSvg';
import { CalendarIcon, DummyIcon, NameRenameIcon, TickIcon } from '../../../../../config/svg/CommonSvgIcon';
import { getRemainingCharacter } from '../../../../../config/utils';
import ReactDateRangePicker from '../../../../Common/ReactDateRangePicker';
import { Enums } from '../../../../../config/enums';
import { ReviewWorkflowGroup } from './ReviewWorkflowGroup';
import { NumberFormatComponent } from '../../../../Common/NumberFormat';
import { GoalWorkflowIcon } from '../../../../../config/svg/MyGoalSvg';
import { MultiSelect } from '../../../CommonComponent/MultiSelect';
import { OKRButton } from '../../../../Common/OKRButton';
import { CancelIcon } from '../../../../../config/svg/Action';

export const CreateGoalReview: React.FC<any> = (props: any) => {
	const { goalReviewOpen, setGoalReviewOpen, setTabSelected } = props;
	const { t } = useTranslation();
	const [selectedDurationStartDateRange, setSelectedDurationStartDateRange] = useState<any>(null);
	const [selectedDurationEndDateRange, setSelectedDurationEndDateRange] = useState<any>(null);
	const [performanceFormData, setPerformanceFormData] = useState<any>(null);

	const handleScoreChange = (e: any, value: any) => {
		setPerformanceFormData({
			...performanceFormData,
			scoreCalculatedUpon: parseInt(value),
			scoreCalculatedUponRadio: parseInt(value),
			scoreCalculatedUponText: '',
		});
	};
	const [selectedUser, setSelectedUser] = useState([]);
	const handleBackButtonOnClick = (event: any) => {
		setGoalReviewOpen({ open: false, data: {} });
		setTabSelected(0);
	};
	return (
		<Box className='create-goal-review-area'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='back-to-main' onClick={handleBackButtonOnClick}>
						<Typography variant='body2'>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='h2'>{t('goalReviewCycleLevel')}</Typography>
				</Box>
			</Box>
			<Box className='full-rectangular-card create-review-form-card'>
				<Box className='settings-card-row settings-card-row-3'>
					<Box className='settings-card-col'>
						<Box className='review-form-name-field'>
							<TextField
								id='name'
								fullWidth
								className='helperText-bottom'
								placeholder={t('goalCycleNamePlaceholder')}
								//value={goalCycleData?.name || ''}
								label={
									<>
										<NameRenameIcon /> {t('cycleNameLevel')}
										<i style={{ color: 'red' }}>*</i>
									</>
								}
								name={t('cycleNameLevel')}
								//onChange={handleGoalCycleValueChange}
								inputProps={{ maxLength: 50 }}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									'aria-label': t('cycleNameLevel'),
									disableUnderline: true,
									//disabled: goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed,
								}}
								//error={goalCycleNameError?.type === 'name' && goalCycleNameError?.helperText ? true : false}
								//helperText={
								//	goalCycleNameError?.type === 'name' &&
								//	goalCycleNameError?.helperText && (
								//		<>
								//			<ErrorIcon />
								//</>			{goalCycleNameError?.helperText}
								//		</>
								//	)
								//}
							/>
							<Typography variant='h6' className='input-label-pad'>
								{`50 ${t('charactersRemaining')}`}
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='settings-card-row settings-card-row-3'>
					<Box className='settings-card-col'>
						<Box className='setting-duration-field helperText-bottom'>
							<FormLabel id='add-duration-start' component='legend' className='form-label-required'>
								<CalendarIcon />
								{t('reviewDurationLevel')}
								<i style={{ color: 'red' }}>*</i>
							</FormLabel>
							<Box className='calendar-start-end-fields'>
								<ReactDateRangePicker
									type={'ContributorList'}
									name='settingDurationStartDate'
									selectedCycleDetails={{}}
									startDateValue={null}
									//minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
									//maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
									// handleDateSelection={(range: any, start: any, end: any) => {
									// 	if (range) {
									// 		setIsGoalCycleFormEdited(true);
									// 		setSelectedDurationStartDateRange(range);
									// 		setGoalCycleData({ ...goalCycleData, settingDurationStartDate: range });
									// 		setGoalCycleDurationError({
									// 			error: '',
									// 			helperText: '',
									// 			type: '',
									// 		});
									// 	}
									// }}
									isDateRangeTextFieldVisible={true}
									isOnlyDueDateVisible={false}
									allCycleDetails={[]}
									isCycleVisible={false}
									isEndOfMonthVisible={false}
									numberOfCalendars={Enums.ONE}
									selectionType={'single'}
									selectedDateRange={null}
									setSelectedDateRange={(range: any) => {
										if (range) {
											selectedDurationStartDateRange(range);
										}
									}}
									calendarTitle={t('singleDateStartDateTitle')}
									placeholderText={t('selectStartDateLabel')}
									// isDatePickerDisable={
									// 	goalCycleData?.status === EnumPerformanceGoalCycleStatus.Published ||
									// 	goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed
									// }
								/>
								{/* {goalCycleDurationError?.type === 'settingDurationDate' && goalCycleDurationError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {goalCycleDurationError?.helperText}
										</Typography>
									) : (
										<></>
									)} */}

								<ReactDateRangePicker
									type={'ContributorList'}
									name='settingDurationEndDate'
									selectedCycleDetails={{}}
									startDateValue={null}
									//minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
									//maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
									// handleDateSelection={(range: any, start: any, end: any) => {
									// 	if (range) {
									// 		setIsGoalCycleFormEdited(true);
									// 		setSelectedDurationEndDateRange(range);
									// 		setGoalCycleData({ ...goalCycleData, settingDurationEndDate: range });
									// 		setGoalCycleDurationError({
									// 			error: '',
									// 			helperText: '',
									// 			type: '',
									// 		});
									// 	}
									// }}
									isDateRangeTextFieldVisible={true}
									isOnlyDueDateVisible={false}
									allCycleDetails={[]}
									isCycleVisible={false}
									isEndOfMonthVisible={false}
									numberOfCalendars={Enums.ONE}
									selectionType={'single'}
									selectedDateRange={null}
									setSelectedDateRange={(range: any) => {
										if (range) {
											selectedDurationEndDateRange(range);
										}
									}}
									calendarTitle={t('singleDateTitle')}
									placeholderText={t('selectEndDateLabel')}
									//isDatePickerDisable={false}
								/>
							</Box>
						</Box>
					</Box>
					<Box className='settings-card-col'>
						<FormLabel component='legend'>
							<GoalWorkflowIcon />
							{t('reviewWorkflowGroupLevel')}
						</FormLabel>
						<ReviewWorkflowGroup />
					</Box>
					<Box className='settings-card-col'>
						<Box className='review-score-radio'>
							<FormLabel id='review-score-radio-label'>
								<DummyIcon />
								{t('scoreToBeCalculatedOutOf')}
							</FormLabel>
							<Box className='review-score-group-box'>
								<RadioGroup
									aria-labelledby='review-score-buttons-label'
									name='review-score-group'
									onChange={handleScoreChange}
								>
									<FormControlLabel value={4} control={<Radio />} label='4' checked={false} />
									<FormControlLabel value={5} control={<Radio />} label='5' checked={false} />
									<FormControlLabel value={10} control={<Radio />} label='10' checked={false} />
									<FormControlLabel value={100} control={<Radio />} label='100' checked={false} />
								</RadioGroup>
								<Box className='other-score'>
									<TextField
										id='other'
										//value={performanceFormData?.scoreCalculatedUponText}
										fullWidth
										placeholder={t('other')}
										name={'scoreToBeCalculatedOutOf'}
										//onChange={handlePerformanceReviewValueChange}
										InputLabelProps={{
											shrink: true,
										}}
										inputProps={{
											maxLength: Enums.FIVE,
											inputType: 'numberFieldProgress',
											inputComponent: NumberFormatComponent,
										}}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='setting-card-row'>
					<FormControl variant='outlined'>
						{/* <MultiSelect
							key={'employeeSelect'}
							{...props}
							isMulti={true}
							selectedOptions={selectedUser}
							//optionsList={updateValue()}
							//onSelectOption={onSelectEmployee}
							//customFilter={customFilter}
							placeHolder={t('designationPlaceholder')}
							noOptionsMessage={t('designationNotFound')}
							showNoOptions={true}
							performSearch={() => {}}
							labelTemplate={'selectGoalReviewCycle'}
							id={'employee-select'}
							selectClassName={`select-search-dropdown select-search-icon`}
							selectClassNamePrefix={'react-select'}
							//disableSearch={allEmployeeChecked}
							//disabled={allEmployeeChecked}
						/> */}
					</FormControl>
				</Box>
			</Box>
		</Box>
	);
};
