import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormControlLabel, FormLabel, Link, Switch, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { CalendarIcon, DummyIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { ErrorIcon } from '../../../../../../config/svg/formElementIcons';
import ReactDateRangePicker from '../../../../../Common/ReactDateRangePicker';
import { formatFeedbackDate, getRemainingCharacter } from '../../../../../../config/utils';
import { Enums } from '../../../../../../config/enums';
import { AssignUsers } from '../../AssignUsers';
import { useDispatch } from 'react-redux';
import AlertDialog from '../../../../../Common/Dialog';
import {
	addGoalCycle,
	updateGoalCycle,
	goalCycleDetails,
	setHighlightGoalCycleId,
} from '../../../../../../action/adminSettings';
import { useSnackbar } from 'notistack';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import LinearLoader from '../../../../../Common/Loader';

export const CreateCycleForm: React.FC<any> = (props: any) => {
	const { loader, setLoader, setTabSelected, resetSearchAndPagination, setGoalCycleOpen, goalCycleOpen } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const moment = extendMoment(Moment);

	const goalCycleObj = {
		performanceGoalCycleId: Enums.ZERO,
		name: '',
		startDate: null,
		endDate: null,
		settingDurationStartDate: null,
		settingDurationEndDate: null,
		isAssignToAllEmployee: true,
		status: 1,
		assignedEmployeeIds: [],
	};

	const staticErrorObj = {
		error: '',
		helperText: '',
		type: '',
	};

	const [goalCycleModalProps, setGoalCycleModalProps] = useState<any>({
		open: false,
		message: '',
		details: '',
		type: '',
	});
	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const [goalCycleData, setGoalCycleData] = useState(goalCycleObj);
	const [isGoalCycleFormEdited, setIsGoalCycleFormEdited] = useState<boolean>(false);
	const [selectedUsersOptions, setSelectedUsersOptions] = useState<any>([]);
	const [goalCycleNameError, setGoalCycleNameError] = useState<any>(staticErrorObj);
	const [goalCycleTimeframeStartError, setGoalCycleTimeframeStartError] = useState<any>(staticErrorObj);
	const [goalCycleTimeframeEndError, setGoalCycleTimeframeEndError] = useState<any>(staticErrorObj);
	const [goalCycleDurationStartError, setGoalCycleDurationStartError] = useState<any>(staticErrorObj);
	const [goalCycleDurationEndError, setGoalCycleDurationEndError] = useState<any>(staticErrorObj);
	const [goalCycleAssignedUserError, setGoalCycleAssignedUserError] = useState<any>(staticErrorObj);
	const [selectedTimeframeStartDateRange, setSelectedTimeframeStartDateRange] = useState<any>(null);
	const [selectedTimeframeEndDateRange, setSelectedTimeframeEndDateRange] = useState<any>(null);
	const [selectedDurationStartDateRange, setSelectedDurationStartDateRange] = useState<any>(null);
	const [selectedDurationEndDateRange, setSelectedDurationEndDateRange] = useState<any>(null);

	useEffect(() => {
		if (goalCycleOpen && goalCycleOpen.data && Object.keys(goalCycleOpen.data).length > 0) {
			getGoalCycleDetails(goalCycleOpen.data && goalCycleOpen.data?.performanceGoalCycleId);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [goalCycleOpen]);

	const getGoalCycleDetails = async (performanceGoalCycleId: number) => {
		try {
			setLoader(true);
			if (performanceGoalCycleId && performanceGoalCycleId > 0) {
				const requestParam = `performanceGoalCycleId=${performanceGoalCycleId}`;
				const response: any = await dispatch(goalCycleDetails(requestParam));
				if (response) {
					if (response && response.data && response.data.status === 200) {
						const { entity } = response.data;
						if (entity) {
							setSelectedUsersOptions(entity.assignedUsers || []);
							setSelectedTimeframeStartDateRange(entity.startDate ? new Date(entity.startDate) : null);
							setSelectedTimeframeEndDateRange(entity.endDate ? new Date(entity.endDate) : null);
							setSelectedDurationStartDateRange(
								entity.settingDurationStartDate ? new Date(entity.settingDurationStartDate) : null
							);
							setSelectedDurationEndDateRange(
								entity.settingDurationEndDate ? new Date(entity.settingDurationEndDate) : null
							);
							setGoalCycleData({
								...goalCycleData,
								...entity,
								assignedUsersHistory: entity.assignedUsers || [],
							});
						} else {
							setGoalCycleData(goalCycleObj);
						}
						setLoader(false);
					} else {
						setLoader(false);
						setGoalCycleData(goalCycleObj);
					}
				}
			} else {
				setLoader(false);
				setGoalCycleData(goalCycleObj);
			}
		} catch (e) {
			setLoader(false);
			console.error(e);
		}
	};

	const handleGoalCycleBackButtonOnClick = () => {
		if (isGoalCycleFormEdited) {
			setGoalCycleModalProps({ open: true, message: t('taskUnsavedChanges'), details: '', type: '' });
		} else {
			goalCycleBackButtonClick();
		}
	};

	const handleCloseGoalCycleModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			goalCycleBackButtonClick();
		} else {
			if (goalCycleModalProps.type === 'goalCycleCreate') {
				setIsGoalCycleFormEdited(true);
			}
		}
		setGoalCycleModalProps({ open: false, message: '', details: '', type: '' });
	};

	const goalCycleBackButtonClick = () => {
		resetSearchAndPagination();
		setGoalCycleOpen({ open: false, data: {}, type: 'Add' });
		setGoalCycleData(goalCycleObj);
		setTabSelected(0);
		setGoalCycleNameError(staticErrorObj);
		setGoalCycleTimeframeStartError(staticErrorObj);
		setGoalCycleTimeframeEndError(staticErrorObj);
		setGoalCycleDurationStartError(staticErrorObj);
		setGoalCycleDurationEndError(staticErrorObj);
		setGoalCycleAssignedUserError(staticErrorObj);
	};

	const handleGoalCycleValueChange = (event: any) => {
		const { value, name, checked } = event?.target;
		if (name === 'name' && value) {
			setGoalCycleNameError({
				error: '',
				helperText: '',
				type: '',
			});

			setIsGoalCycleFormEdited(true);
			setGoalCycleData({ ...goalCycleData, [name]: value });
		} else {
			setGoalCycleData({ ...goalCycleData, [name]: '' });
		}
	};

	const saveGoalCycleAsDraft = (e: any) => {
		submitGoalCycleCreateRequest(1);
	};

	const saveGoalCycleAsSubmit = (e: any) => {
		submitGoalCycleCreateRequest(2);
	};

	const validateForm = (statusType: number) => {
		let returnFlag: boolean = true;
		if (!goalCycleData?.name) {
			setGoalCycleNameError({
				error: t('goalCycleNameErrorMsg'),
				helperText: t('goalCycleNameErrorMsg'),
				type: 'name',
			});
			returnFlag = false;
		}
		if (statusType === 2) {
			if (!selectedTimeframeStartDateRange) {
				setGoalCycleTimeframeStartError({
					error: t('goalCycleTimeframeStartErrorMsg'),
					helperText: t('goalCycleTimeframeStartErrorMsg'),
					type: 'timeframeStartDate',
				});
				returnFlag = false;
			}
			if (!selectedTimeframeEndDateRange) {
				setGoalCycleTimeframeEndError({
					error: t('goalCycleTimeframeEndErrorMsg'),
					helperText: t('goalCycleTimeframeEndErrorMsg'),
					type: 'timeframeEndDate',
				});
				returnFlag = false;
			}
			if (!selectedDurationStartDateRange) {
				setGoalCycleDurationStartError({
					error: t('goalCycleDurationStartErrorMsg'),
					helperText: t('goalCycleDurationStartErrorMsg'),
					type: 'settingDurationStartDate',
				});
				returnFlag = false;
			}
			if (!selectedDurationEndDateRange) {
				setGoalCycleDurationEndError({
					error: t('goalCycleDurationEndErrorMsg'),
					helperText: t('goalCycleDurationEndErrorMsg'),
					type: 'settingDurationEndDate',
				});
				returnFlag = false;
			}
			if (selectedUsersOptions && selectedUsersOptions.length <= 0) {
				setGoalCycleAssignedUserError({
					error: t('goalCycleAssignUserErrorMsg'),
					helperText: t('goalCycleAssignUserErrorMsg'),
					type: 'assignedUser',
				});
				returnFlag = false;
			}
		}
		return returnFlag;
	};

	const submitGoalCycleCreateRequest = async (statusType: number) => {
		if (validateForm(statusType)) {
			setIsGoalCycleFormEdited(false);
			setGoalCycleNameError(staticErrorObj);
			setGoalCycleTimeframeStartError(staticErrorObj);
			setGoalCycleTimeframeEndError(staticErrorObj);
			setGoalCycleDurationStartError(staticErrorObj);
			setGoalCycleDurationEndError(staticErrorObj);
			setGoalCycleAssignedUserError(staticErrorObj);

			const startDate = selectedTimeframeStartDateRange?.start?._d || '';
			const endDate = selectedTimeframeEndDateRange?.start?._d || '';
			const settingDurationStartDate = selectedDurationStartDateRange?.start?._d || '';
			const settingDurationEndDate = selectedDurationEndDateRange?.start?._d || '';

			const requestPayload: any = {
				performanceGoalCycleId: goalCycleData?.performanceGoalCycleId || Enums.ZERO,
				name: goalCycleData?.name ? goalCycleData.name.trim() : '',
				startDate: startDate ? formatFeedbackDate(startDate) : null,
				endDate: endDate ? formatFeedbackDate(endDate) : null,
				settingDurationStartDate: settingDurationStartDate ? formatFeedbackDate(settingDurationStartDate) : null,
				settingDurationEndDate: settingDurationEndDate ? formatFeedbackDate(settingDurationEndDate) : null,
				isAssignToAllEmployee: false,
				status: statusType,
				assignedUsers: selectedUsersOptions,
			};
			handleGoalCycleForm(requestPayload, goalCycleOpen.type);
		} else {
			window.scrollTo(0, 0);
		}
	};

	const handleGoalCycleForm = async (requestPayload: any, type: string) => {
		setLoader(true);
		const updatedRequestPayload = { ...requestPayload };
		let response: any = null;
		if (type === 'Edit') {
			response = await dispatch(updateGoalCycle(updatedRequestPayload));
		} else {
			response = await dispatch(addGoalCycle(updatedRequestPayload));
		}
		setLoader(false);
		if (response) {
			if (response?.data && response?.data?.status === 200) {
				const { messageList, isSuccess, entity } = response.data;
				if (isSuccess) {
					dispatch(setHighlightGoalCycleId(entity));
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(
						messages && messages.length > 0
							? messages
							: `Goal cycle ${
									type === 'Add' && updatedRequestPayload.status === 2
										? 'created'
										: type === 'Edit'
										? 'updated'
										: 'created'
							  } successfully`,
						{
							variant: 'success',
							autoHideDuration: 3000,
						}
					);
					//setLoader(true);
					goalCycleBackButtonClick();
				} else {
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages || 'Error occurred while adding performance review', {
						variant: 'error',
						autoHideDuration: 3000,
					});
				}
			} else {
				const { messageList } = response.data;
				const keys = Object.keys(messageList);
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || 'Error occurred while adding performance review', {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
		}
	};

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
										goalCycleTimeframeStartError?.type === 'timeframeStartDate' &&
										goalCycleTimeframeStartError?.helperText
											? 'custom-error-field'
											: ''
									}`}
								>
									<FormLabel id='add-timeframe-start' component='legend' className='form-label-required'>
										<CalendarIcon />
										{t('timeframeLabel')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									<ReactDateRangePicker
										type={'ContributorList'}
										name='timeframeStartDate'
										selectedCycleDetails={{}}
										startDateValue={goalCycleData?.startDate ? new Date(goalCycleData?.startDate) : null}
										minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
										maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
										handleDateSelection={(range: any, start: any, end: any) => {
											if (range) {
												setIsGoalCycleFormEdited(true);
												setSelectedTimeframeStartDateRange(range);
												setGoalCycleData({ ...goalCycleData, startDate: range });
												setGoalCycleTimeframeStartError({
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
										numberOfCalendars={Enums.ONE}
										selectionType={'single'}
										selectedDateRange={selectedTimeframeStartDateRange || null}
										setSelectedDateRange={(range: any) => {
											if (range) {
												setSelectedTimeframeStartDateRange(range);
											}
										}}
										placeholderText={t('selectStartDateLabel')}
										isDatePickerDisable={false}
									/>
									{goalCycleTimeframeStartError?.type === 'timeframeStartDate' &&
									goalCycleTimeframeStartError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {goalCycleTimeframeStartError?.helperText}
										</Typography>
									) : (
										<></>
									)}

									<ReactDateRangePicker
										type={'ContributorList'}
										name='timeframeEndDate'
										selectedCycleDetails={{}}
										startDateValue={goalCycleData?.startDate ? new Date(goalCycleData?.startDate) : null}
										minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
										maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
										handleDateSelection={(range: any, start: any, end: any) => {
											if (range) {
												setIsGoalCycleFormEdited(true);
												setSelectedTimeframeEndDateRange(range);
												setGoalCycleData({ ...goalCycleData, endDate: range });
												setGoalCycleTimeframeEndError({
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
										numberOfCalendars={Enums.ONE}
										selectionType={'single'}
										selectedDateRange={selectedTimeframeEndDateRange || null}
										setSelectedDateRange={(range: any) => {
											if (range) {
												setSelectedTimeframeEndDateRange(range);
											}
										}}
										placeholderText={t('selectEndDateLabel')}
										isDatePickerDisable={false}
									/>
									{goalCycleTimeframeEndError?.type === 'timeframeEndDate' && goalCycleTimeframeEndError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {goalCycleTimeframeEndError?.helperText}
										</Typography>
									) : (
										<></>
									)}
								</Box>
								<Box
									className={`add-timeframe-field helperText-bottom ${
										goalCycleDurationStartError?.type === 'settingDurationStartDate' &&
										goalCycleDurationStartError?.helperText
											? 'custom-error-field'
											: ''
									}`}
								>
									<FormLabel id='add-duration-start' component='legend' className='form-label-required'>
										<CalendarIcon />
										{t('settingDurationLabel')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									<ReactDateRangePicker
										type={'ContributorList'}
										name='settingDurationStartDate'
										selectedCycleDetails={{}}
										startDateValue={
											goalCycleData?.settingDurationStartDate ? new Date(goalCycleData?.settingDurationStartDate) : null
										}
										minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
										maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
										handleDateSelection={(range: any, start: any, end: any) => {
											if (range) {
												setIsGoalCycleFormEdited(true);
												setSelectedDurationStartDateRange(range);
												setGoalCycleData({ ...goalCycleData, settingDurationStartDate: range });
												setGoalCycleDurationStartError({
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
										numberOfCalendars={Enums.ONE}
										selectionType={'single'}
										selectedDateRange={selectedDurationStartDateRange || null}
										setSelectedDateRange={(range: any) => {
											if (range) {
												selectedDurationStartDateRange(range);
											}
										}}
										placeholderText={t('selectStartDateLabel')}
										isDatePickerDisable={false}
									/>
									{goalCycleDurationStartError?.type === 'settingDurationStartDate' &&
									goalCycleDurationStartError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {goalCycleDurationStartError?.helperText}
										</Typography>
									) : (
										<></>
									)}

									<ReactDateRangePicker
										type={'ContributorList'}
										name='settingDurationEndDate'
										selectedCycleDetails={{}}
										startDateValue={
											goalCycleData?.settingDurationEndDate ? new Date(goalCycleData?.settingDurationEndDate) : null
										}
										minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
										maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
										handleDateSelection={(range: any, start: any, end: any) => {
											if (range) {
												setIsGoalCycleFormEdited(true);
												setSelectedDurationEndDateRange(range);
												setGoalCycleData({ ...goalCycleData, settingDurationEndDate: range });
												setGoalCycleDurationEndError({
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
										numberOfCalendars={Enums.ONE}
										selectionType={'single'}
										selectedDateRange={selectedDurationEndDateRange || null}
										setSelectedDateRange={(range: any) => {
											if (range) {
												selectedDurationEndDateRange(range);
											}
										}}
										placeholderText={t('selectEndDateLabel')}
										isDatePickerDisable={false}
									/>
									{goalCycleDurationEndError?.type === 'settingDurationEndDate' &&
									goalCycleDurationEndError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {goalCycleDurationEndError?.helperText}
										</Typography>
									) : (
										<></>
									)}
								</Box>
								{/* <Box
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

									{goalCycleDurationEndError?.type === 'settingDurationEndDate' &&
									goalCycleDurationEndError?.helperText ? (
										<Typography className='error-field'>
											<ErrorIcon /> {goalCycleDurationEndError?.helperText}
										</Typography>
									) : (
										<></>
									)}
								</Box> */}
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
					goalCycleAssignedUserError={goalCycleAssignedUserError}
					setGoalCycleAssignedUserError={setGoalCycleAssignedUserError}
					goalCycleData={goalCycleData}
				/>
				<Box className='create-goal-cycle-actions'>
					{goalCycleData?.performanceGoalCycleId === 0 || goalCycleData?.status === Enums.ONE ? (
						<OKRButton
							className='btn-link'
							id='save-as-draft'
							handleClick={saveGoalCycleAsDraft}
							text={t('saveAsDraft')}
							disabled={loader}
						/>
					) : (
						<></>
					)}
					<OKRButton
						className='btn-primary'
						id='save-btn'
						disabled={loader}
						handleClick={saveGoalCycleAsSubmit}
						text={t('saveBtn')}
					/>
				</Box>
			</Box>

			{goalCycleModalProps && goalCycleModalProps.open && (
				<AlertDialog
					module='goalCycleCreate'
					isCancel={false}
					message={goalCycleModalProps?.message || ''}
					handleCloseModal={handleCloseGoalCycleModal}
					modalOpen={goalCycleModalProps.open}
				/>
			)}
		</>
	);
};
