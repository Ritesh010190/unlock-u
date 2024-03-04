import React, { useEffect, useState } from 'react';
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
import { formatDate } from '../../../../../../config/utils';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import { Enums } from '../../../../../../config/enums';

export const CreateCycleForm: React.FC<any> = (props: any) => {
	const { goalCycleOpen, setGoalCycleOpen, handleGoalCycleOpen, setTabSelected } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();

	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);

	const handleBackButtonOnClick = () => {
		setGoalCycleOpen(false);
		setTabSelected(0);
	};
	const handleDateOverlapCheck = async (range: any, start: any, end: any) => {
		if (range && start && end) {
			//setLoader(true);
			//setCycleDurationError(staticErrorObj);
			const diff = moment(new Date(formatDate(end))).diff(new Date(formatDate(new Date()))) >= 0;

			// const queryParams = `startDate=${formatDate(start)}&endDate=${formatDate(end)}&performanceCycleId=${
			// 	editableDetails?.performanceCycleId || 0
			// }`;
			// const response: any = await dispatch(cycleDateOverlap(queryParams));
			// if (response) {
			// 	if (response?.data && response?.data?.status === 200) {
			// 		const { entity, isSuccess } = response?.data || {};
			// 		if (entity && isSuccess) {
			// 			range && setSelectedDateRange(range);
			// 			setCompleteBy(null);
			// 			setSelfRatingDuration(null);
			// 			setManagerRatingDuration(null);
			// 			setThreeSixtyRatingDuration(null);
			// 			setFinalRatingDuration(null);
			// 			if (diff) {
			// 				setCompleteByMinDateValue(new Date(end));
			// 				setMinDateValueForAssessmentInputs(new Date(start));
			// 			} else {
			// 				setCompleteByMinDateValue(new Date());
			// 				setMinDateValueForAssessmentInputs(new Date());
			// 			}
			// 			setIsPerformanceFormEdited(true);
			// 		} else {
			// 			const { messageList } = response.data;
			// 			const keys = Object.keys(messageList);
			// 			const messages = keys.map((item) => messageList[item]);
			// 			enqueueSnackbar(messages || t('commonErrorMsg'), {
			// 				variant: 'error',
			// 				autoHideDuration: 3000,
			// 			});
			// 		}
			// 	} else {
			// 		const { messageList } = response.data;
			// 		const keys = Object.keys(messageList);
			// 		const messages = keys.map((item) => messageList[item]);
			// 		enqueueSnackbar(messages || t('commonErrorMsg'), {
			// 			variant: 'error',
			// 			autoHideDuration: 3000,
			// 		});
			// 		// setCycleDurationError({
			// 		// 	error: 'Please enter Cycle Duration Date',
			// 		// 	helperText: 'Please enter Cycle Duration Date',
			// 		// 	type: 'startDate',
			// 		// });
			// 	}
			// } else {
			// 	enqueueSnackbar(t('commonErrorMsg'), {
			// 		variant: 'error',
			// 		autoHideDuration: 3000,
			// 	});
			// }
			// setLoader(false);
		}
	};

	return (
		<>
			<Box className='create-cycle-form'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='back-to-main' onClick={handleBackButtonOnClick}>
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
								fullWidth
								className='helperText-bottom'
								placeholder={t('Enter the cycle name')}
								label={
									<>
										<WeightageIcon /> <Typography>{t('nameLabel')}</Typography>
										<i style={{ color: 'red' }}>*</i>
									</>
								}
								name={t('nameLabel')}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									'aria-label': t('nameLabel'),
									disableUnderline: true,
								}}
							/>
							<Typography variant='h6' className='input-label-pad'>
								{t('charactersRemaining')}: 50
							</Typography>
						</Box>
						<GoalCycleAssignUsers />
					</Box>
					<Box className='field-col-2 helperText-bottom'>
						<Box className={`helperText-bottom`}>
							<FormLabel id='set-a-duration' component='legend' className='form-label-required'>
								<CalendarIcon />
								{t('timeframeLabel')}
								<sup>*</sup>
							</FormLabel>
							<ReactDateRangePicker
								type={'ContributorList'}
								selectedCycleDetails={{}}
								startDateValue={null}
								endDateValue={null}
								minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
								maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
								handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
									range && handleDateOverlapCheck(range, start, end);
								}}
								isDateRangeTextFieldVisible={true}
								isOnlyDueDateVisible={false}
								allCycleDetails={[]}
								isCycleVisible={false}
								isEndOfMonthVisible={false}
								numberOfCalendars={Enums.TWO}
								selectionType={'range'}
								selectedDateRange={selectedDateRange}
								setSelectedDateRange={setSelectedDateRange}
								placeholderText={t('selectedDateRange')}
								isDatePickerDisable={false}
							/>

							{/* {cycleDurationError?.type === 'startDate' && cycleDurationError?.helperText ? (
								<Typography className='error-field'>
									<ErrorIcon /> {cycleDurationError?.helperText}
								</Typography>
							) : (
								<></>
							)} */}
						</Box>
					</Box>
					<Box className='field-col-2 '>
						<Box className={`helperText-bottom`}>
							<FormLabel id='set-a-duration' component='legend' className='form-label-required'>
								<CalendarIcon />
								{t('settingDurationLabel')}
								<sup>*</sup>
							</FormLabel>
							<ReactDateRangePicker
								type={'ContributorList'}
								selectedCycleDetails={{}}
								startDateValue={null}
								endDateValue={null}
								minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
								maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
								handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
									range && handleDateOverlapCheck(range, start, end);
								}}
								isDateRangeTextFieldVisible={true}
								isOnlyDueDateVisible={false}
								allCycleDetails={[]}
								isCycleVisible={false}
								isEndOfMonthVisible={false}
								numberOfCalendars={Enums.TWO}
								selectionType={'range'}
								selectedDateRange={selectedDateRange}
								setSelectedDateRange={setSelectedDateRange}
								placeholderText={t('selectedDateRange')}
								isDatePickerDisable={false}
							/>

							{/* {completeByError?.type === 'reviewDate' && completeByError?.helperText ? (
								<Typography className='error-field'>
									<ErrorIcon /> {completeByError?.helperText}
								</Typography>
							) : (
								<></>
							)} */}
						</Box>
					</Box>
				</Box>
				<Box className='create-goal-cycle-actions'>
					<OKRButton className='btn-link' id='save-as-draft' text={t('saveAsDraft')} />
					<OKRButton className='btn-primary' id='save-btn' text={t('saveBtn')} />
				</Box>
			</Box>
		</>
	);
};
