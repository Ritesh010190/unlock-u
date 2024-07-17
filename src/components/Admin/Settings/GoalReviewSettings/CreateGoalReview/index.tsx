import React, { useEffect, useRef, useState } from 'react';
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
import { formatFeedbackDate, getRemainingCharacter } from '../../../../../config/utils';
import ReactDateRangePicker from '../../../../Common/ReactDateRangePicker';
import { Enums } from '../../../../../config/enums';
import { ReviewWorkflowGroup } from './ReviewWorkflowGroup';
import { NumberFormatComponent } from '../../../../Common/NumberFormat';
import { GoalCycleIcon, GoalWorkflowIcon } from '../../../../../config/svg/MyGoalSvg';
import { MultiSelect } from '../../../CommonComponent/MultiSelect';
import { OKRButton } from '../../../../Common/OKRButton';
import { CancelIcon } from '../../../../../config/svg/Action';
import { useDispatch, useSelector } from 'react-redux';
import {
	goalCycleList,
	deleteGoalCycle,
	setHighlightGoalCycleId,
	setGoalFormCount,
	setGoalCyclePaginationData,
	getPerformanceGoalTabCount,
	goalWorkflowListApi,
	savePerformanceGoalReviewCycle,
	setHighlightGoalReviewCycleId,
	refreshGoalReviewReviewList,
} from '../../../../../action/adminSettings';
import { MultiSelectGoalReviewPopper } from './MultiSelectGoalReviewPopper';
import { FormSelectPopper } from '../../PerformanceReview/AssessmentFormsSetting/FormSelectPopper';
import { AssignReviewUsers } from '../AssignUsers';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';
import { useSnackbar } from 'notistack';
import { checkUnSavePopUpVisible } from '../../../../../config/utils';

export const CreateGoalReview: React.FC<any> = (props: any) => {
	const { goalReviewOpen, setGoalReviewOpen, setTabSelected } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const [goalCycleListData, setGoalCycleListData] = useState<any[]>([]);
	const [formObjectData, setFormObjectData] = useState<any>({
		ratingFormId: 0,
		ratingFormName: '',
		ratingFormSectionResponse: [],
	});
	const staticErrorObj = {
		error: '',
		helperText: '',
		type: '',
	};
	const goalCycleObj = {
		performanceGoalCycleId: Enums.ZERO,
		name: '',
		startDate: null,
		endDate: null,
		isAssignToAllEmployee: true,
		status: 1,
		scoreCalculatedOn: 0,
		assignedEmployeeIds: [],
		assignedUsers: [],
	};

	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);
	const [goalCycleData, setGoalCycleData] = useState<any>(goalCycleObj);
	const [goalFormError, setGoalFormError] = useState<any>({
		name: '',
		startDate: '',
		scoreCalculatedUponRadio: 0,
	});
	const [isGoalCycleFormEdited, setIsGoalCycleFormEdited] = useState<boolean>(false);
	const [selectedUsersOptions, setSelectedUsersOptions] = useState<any>([]);
	const ref = useRef<any>(null);

	const [goalCycleAssignedUserError, setGoalCycleAssignedUserError] = useState<any>(staticErrorObj);
	const [reviewWorkflowGroupList, setReviewWorkflowGroupList] = useState<any>([]);

	const [selectedDurationStartDateRange, setSelectedDurationStartDateRange] = useState<any>(null);
	const [selectedDurationEndDateRange, setSelectedDurationEndDateRange] = useState<any>(null);
	const [downloadErrorUsers, setDownloadErrorUsers] = useState([]);
	const [goalCycleSearchTextArray, setGoalCycleSearchTextArray] = useState<string>('');
	const [goalReviewModalProps, setGoalReviewModalProps] = useState<any>({
		open: false,
		event: null,
		message: '',
		details: '',
		type: '',
	});
	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true);
		return () => {
			document.removeEventListener('click', handleClickOutside, true);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isGoalCycleFormEdited]);
	useEffect(() => {
		getGoalCycleList({
			finder: goalCycleSearchTextArray,
			pageIndex: 1,
			sortingText: 'createdOn',
			order: 'desc',
			pageSize: 100,
		});
		getGoalReviewWorkflowList({
			finder: '',
			pageIndex: 1,
			sortingText: 'createdOn',
			order: 'desc',
			pageSize: 100,
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const [selectedUser, setSelectedUser] = useState([]);
	const handleBackButtonOnClick = (event: any) => {
		setGoalReviewOpen({ open: false, data: {} });
		setTabSelected(0);
	};
	const getGoalReviewWorkflowList = async (requestPayload: any) => {
		try {
			const response: any = await dispatch(goalWorkflowListApi(requestPayload));
			if (response) {
				if (response && response.data && response.data.status === 200) {
					const { entity } = response.data;
					if (entity) {
						const { records } = entity || {};
						if (records && records.length) {
							setReviewWorkflowGroupList(records);
						} else {
							setReviewWorkflowGroupList([]);
						}
					} else {
						setReviewWorkflowGroupList([]);
					}
				} else {
					setReviewWorkflowGroupList([]);
				}
			}
		} catch (e) {
			console.error(e);
		}
	};
	const saveGoalCycleAsDraft = (e: any) => {
		//submitGoalCycleCreateRequest(1);
		if (isGoalCycleFormEdited) {
			console.log('unsaved item alert');
		} else {
			setGoalReviewOpen({ open: false, data: {} });
		}
	};
	const validateForm = () => {
		let goalFormErrorCpy: any = { ...goalFormError };
		let error: boolean = true;
		if (!goalCycleData.name) {
			goalFormErrorCpy.name = t('goalCycleNameErrorMsg');
			error = false;
		}
		if (!goalCycleData.startDate || !goalCycleData.endDate) {
			goalFormErrorCpy.startDate = t('reviewDuartionErrorMssg');
			error = false;
		}
		if (!goalCycleData.performanceGoalReviewWorkFlowId) {
			goalFormErrorCpy.performanceGoalReviewWorkFlowId = t('reviewWorkflowGroupErrorMssg');
			error = false;
		}
		if (!goalCycleData.scoreCalculatedOn) {
			goalFormErrorCpy.scoreCalculatedOn = t('reviewScoreErrorMssg');
			error = false;
		}
		if (!goalCycleData.performanceGoalCycleId) {
			goalFormErrorCpy.performanceGoalCycleId = t('goalCycleErrorMssg');
			error = false;
		}
		if (!goalCycleData.assignedUsers || goalCycleData.assignedUsers.length === 0) {
			goalFormErrorCpy.assignedUsers = 'Please Enter assignedUsers';
			setGoalCycleAssignedUserError({
				error: '',
				helperText: 'Please Enter assignedUsers',
				type: 'assignedUser',
			});
			error = false;
		}
		setGoalFormError(goalFormErrorCpy);
		return error;
	};
	const saveGoalCycleAsSubmit = async (e: any) => {
		//submitGoalCycleCreateRequest(2);
		if (validateForm()) {
			const reviewStartDate = goalCycleData.startDate?._d || goalCycleData.startDate;
			const reviewEndDate = goalCycleData.endDate?._d || goalCycleData.endDate;
			let requestPayload: any = {
				name: goalCycleData.name,
				startDate: reviewStartDate ? formatFeedbackDate(reviewStartDate) : null,
				endDate: reviewEndDate ? formatFeedbackDate(reviewEndDate) : null,
				performanceGoalReviewWorkFlowId: goalCycleData.performanceGoalReviewWorkFlowId,
				assignedUsers: goalCycleData.assignedUsers,
				scoreCalculatedOn: goalCycleData.scoreCalculatedOn,
				performanceGoalCycleId: goalCycleData.performanceGoalCycleId,
				status: 2,
			};
			const response: any = await dispatch(savePerformanceGoalReviewCycle(requestPayload));
			if (response && response.data && response.data.status === 200) {
				const { messageList, isSuccess, entity } = response.data;
				if (isSuccess) {
					dispatch(setHighlightGoalReviewCycleId(entity));
					dispatch(refreshGoalReviewReviewList(true));
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages && messages.length > 0 ? messages : `Goal review cycle created successfully`, {
						variant: 'success',
						autoHideDuration: 3000,
					});
					setGoalReviewOpen({ open: false, data: {} });
				} else {
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages || 'Error occurred while adding performance review', {
						variant: 'error',
						autoHideDuration: 3000,
					});
					window.scrollTo(0, 0);
				}
			} else {
				const { messageList } = response.data;
				const keys = Object.keys(messageList);
				const messages = keys.map((item) => messageList[item]);
				enqueueSnackbar(messages || 'Error occurred while adding performance review', {
					variant: 'error',
					autoHideDuration: 3000,
				});
				window.scrollTo(0, 0);
			}
		} else {
			console.log('invalid form');
		}
	};
	const getGoalCycleList = async (requestPayload: any) => {
		try {
			const response: any = await dispatch(goalCycleList(requestPayload));
			if (response) {
				if (response && response.data && response.data.status === 200) {
					const { entity } = response.data;
					if (entity) {
						const { records } = entity || {};
						if (records && records.length) {
							setGoalCycleListData(records);
						} else {
							setGoalCycleListData([]);
						}
					} else {
						setGoalCycleListData([]);
					}
				} else {
					setGoalCycleListData([]);
				}
			}
		} catch (e) {
			console.error(e);
		}
	};
	const handleClickOutside = (event: any) => {
		const datePickerPopup = document.getElementsByClassName('DateRangePicker');

		if (event?.currentTarget?.activeElement?.id === 'download-error-btn') {
			//
		} else {
			if (
				ref.current &&
				!ref.current?.contains(event.target) &&
				checkUnSavePopUpVisible(event) &&
				isGoalCycleFormEdited &&
				!datePickerPopup.length
			) {
				const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
				if (dialogDiv.length === 0) {
					event.preventDefault();
					event.stopPropagation();
					setGoalReviewModalProps({ open: true, event: event, message: t('taskUnsavedChanges'), details: '', type: '' });
				}
			} else {
				//
			}
		}
	};
	const handleGoalCycleValueChange = (name: any, value: any, extraData: any = {}) => {
		if (value) {
			setGoalFormError({
				...goalFormError,
				[name]: '',
			});
			setIsGoalCycleFormEdited(true);
			setGoalCycleData({ ...goalCycleData, [name]: value, ...extraData });
		} else {
			setGoalCycleData({ ...goalCycleData, [name]: '', ...extraData });
		}
		setIsGoalCycleFormEdited(true);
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
								value={goalCycleData?.name || ''}
								label={
									<>
										<NameRenameIcon /> {t('cycleNameLevel')}
										<i style={{ color: 'red' }}>*</i>
									</>
								}
								name={t('cycleNameLevel')}
								onChange={(e: any) => handleGoalCycleValueChange('name', e.target.value)}
								inputProps={{ maxLength: 50 }}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									'aria-label': t('cycleNameLevel'),
									disableUnderline: true,
									//disabled: goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed,
								}}
								error={goalFormError?.name && goalFormError?.name !== '' ? true : false}
								helperText={
									goalFormError?.name &&
									goalFormError?.name !== '' && (
										<>
											<ErrorIcon />
											{goalFormError?.name}
										</>
									)
								}
							/>
							<Typography variant='h6' className='input-label-pad'>
								{`50 ${t('charactersRemaining')}`}
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='settings-card-row settings-card-row-3'>
					<Box className='settings-card-col'>
						<Box
							className={`setting-duration-field helperText-bottom ${
								(goalFormError?.startDate && goalFormError?.startDate !== '') ||
								(goalFormError?.endDate && goalFormError?.endDate !== '')
									? 'custom-error-field'
									: ''
							}`}
						>
							<FormLabel id='add-duration-start' component='legend' className='form-label-required'>
								<CalendarIcon />
								{t('reviewDurationLevel')}
								<i style={{ color: 'red' }}>*</i>
							</FormLabel>
							<Box className='calendar-start-end-fields'>
								<ReactDateRangePicker
									type={'ContributorList'}
									name='startDate'
									selectedCycleDetails={{}}
									startDateValue={null}
									minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
									maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
									handleDateSelection={(range: any, start: any, end: any) => {
										if (range) {
											setIsGoalCycleFormEdited(true);
											setSelectedDurationStartDateRange(range);
											handleGoalCycleValueChange('startDate', range);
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
											setSelectedDurationStartDateRange(range);
										}
									}}
									calendarTitle={t('singleDateStartDateTitle')}
									placeholderText={t('selectStartDateLabel')}
								/>
								{(goalFormError?.startDate && goalFormError?.startDate !== '') ||
								(goalFormError?.endDate && goalFormError?.endDate !== '') ? (
									<Typography className='error-field'>
										<ErrorIcon /> {goalFormError?.startDate}
									</Typography>
								) : (
									<></>
								)}

								<ReactDateRangePicker
									type={'ContributorList'}
									name='endDate'
									selectedCycleDetails={{}}
									startDateValue={null}
									minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
									maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
									handleDateSelection={(range: any, start: any, end: any) => {
										if (range) {
											setIsGoalCycleFormEdited(true);
											setSelectedDurationEndDateRange(range);
											handleGoalCycleValueChange('endDate', range);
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
									calendarTitle={t('singleDateTitle')}
									placeholderText={t('selectEndDateLabel')}
									//isDatePickerDisable={false}
								/>
								{/* {goalFormError?.endDate && goalFormError?.endDate !== '' ? (
									<Typography className='error-field'>
										<ErrorIcon /> {goalFormError?.endDate}
									</Typography>
								) : (
									<></>
								)} */}
							</Box>
						</Box>
					</Box>
					<Box className='settings-card-col'>
						<Box
							className={`review-workflow-group-field helperText-bottom ${
								goalFormError?.performanceGoalReviewWorkFlowId && goalFormError?.performanceGoalReviewWorkFlowId !== ''
									? 'custom-error-field'
									: ''
							}`}
						>
							<FormLabel component='legend'>
								<GoalWorkflowIcon />
								{t('reviewWorkflowGroupLevel')}
								<i style={{ color: 'red' }}>*</i>
							</FormLabel>
							<ReviewWorkflowGroup
								{...props}
								reviewWorkflowGroupList={reviewWorkflowGroupList}
								setReviewWorkflowGroupList={setReviewWorkflowGroupList}
								handleChange={(value: any) => {
									handleGoalCycleValueChange('performanceGoalReviewWorkFlowId', value.performanceGoalReviewWorkFlowId);
								}}
							/>
							{goalFormError?.performanceGoalReviewWorkFlowId &&
							goalFormError?.performanceGoalReviewWorkFlowId !== '' ? (
								<Typography className='error-field'>
									<ErrorIcon /> {goalFormError?.performanceGoalReviewWorkFlowId}
								</Typography>
							) : (
								<></>
							)}
						</Box>
					</Box>
					<Box className='settings-card-col'>
						<Box
							className={`review-score-radio helperText-bottom ${
								goalFormError?.scoreCalculatedOn && goalFormError?.scoreCalculatedOn !== '' ? 'custom-error-field' : ''
							}`}
						>
							<FormLabel id='review-score-radio-label'>
								<DummyIcon />
								{t('scoreToBeCalculatedOutOf')}
								<i style={{ color: 'red' }}>*</i>
							</FormLabel>
							<Box className='review-score-group-box'>
								<RadioGroup
									aria-labelledby='review-score-buttons-label'
									name='review-score-group'
									onChange={(e: any, value: any) => {
										handleGoalCycleValueChange('scoreCalculatedUponRadio', parseInt(value), {
											scoreCalculatedUponText: '',
											scoreCalculatedOn: parseInt(value),
										});
									}}
								>
									<FormControlLabel
										value={4}
										control={<Radio />}
										label='4'
										checked={goalCycleData.scoreCalculatedUponRadio === 4}
									/>
									<FormControlLabel
										value={5}
										control={<Radio />}
										label='5'
										checked={goalCycleData.scoreCalculatedUponRadio === 5}
									/>
									<FormControlLabel
										value={10}
										control={<Radio />}
										label='10'
										checked={goalCycleData.scoreCalculatedUponRadio === 10}
									/>
									<FormControlLabel
										value={100}
										control={<Radio />}
										label='100'
										checked={goalCycleData.scoreCalculatedUponRadio === 100}
									/>
								</RadioGroup>
								<Box className='other-score'>
									<TextField
										id='other'
										value={goalCycleData?.scoreCalculatedUponText}
										fullWidth
										placeholder={t('other')}
										name={'scoreToBeCalculatedOutOf'}
										onChange={(e: any) => {
											handleGoalCycleValueChange('scoreCalculatedUponText', e.target.value, {
												scoreCalculatedUponRadio: '',
												scoreCalculatedOn: parseInt(e.target.value),
											});
										}}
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
								{goalFormError?.scoreCalculatedOn && goalFormError?.scoreCalculatedOn !== '' ? (
									<Typography className='error-field'>
										<ErrorIcon /> {goalFormError?.scoreCalculatedOn}
									</Typography>
								) : (
									<></>
								)}
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='settings-card-row goal-cycle-select-dropdown'>
					<Box
						className={`settings-card-col helperText-bottom ${
							goalFormError?.performanceGoalCycleId && goalFormError?.performanceGoalCycleId !== ''
								? 'custom-error-field'
								: ''
						}`}
					>
						<FormLabel id='goal-setting-cycle-level'>
							<GoalCycleIcon />
							{t('goalSettingCycleLevel')}
							<i style={{ color: 'red' }}>*</i>
						</FormLabel>
						<MultiSelectGoalReviewPopper
							{...props}
							formObjectData={formObjectData}
							setFormObjectData={(value: any) => {
								setFormObjectData(value);
								handleGoalCycleValueChange('goalForm', value, {
									goalFormCycleId: value.performanceGoalCycleId,
									allUsersChecked: true,
									performanceGoalCycleId: value.performanceGoalCycleId,
								});
							}}
							goalCycleListData={goalCycleListData}
							setToggleClick={() => {}}
							setIsFormEdited={() => {}}
							nonRatingQuestion={[]}
							setNonRatingQuestion={() => {}}
						/>
						{goalFormError?.performanceGoalCycleId && goalFormError?.performanceGoalCycleId !== '' ? (
							<Typography className='error-field'>
								<ErrorIcon /> {goalFormError?.performanceGoalCycleId}
							</Typography>
						) : (
							<></>
						)}
					</Box>
				</Box>
			</Box>
			<Box>
				<AssignReviewUsers
					{...props}
					setIsGoalCycleFormEdited={setIsGoalCycleFormEdited}
					selectedUsersOptions={selectedUsersOptions}
					setSelectedUsersOptions={(value: any[]) => {
						setSelectedUsersOptions(value);
						setGoalCycleData({ ...goalCycleData, assignedUsers: value });
						setIsGoalCycleFormEdited(true);
						setGoalCycleAssignedUserError({
							error: '',
							helperText: '',
							type: '',
						});
					}}
					//setLoader={setLoader}
					//loader={loader}
					goalCycleAssignedUserError={goalCycleAssignedUserError}
					setGoalCycleAssignedUserError={setGoalCycleAssignedUserError}
					goalCycleData={goalCycleData}
					allUsersChecked={goalCycleData.allUsersChecked}
					setGoalCycleData={setGoalCycleData}
					handleAllToggleCheck={(value: any) => {
						setGoalCycleData({ ...goalCycleData, allUsersChecked: value });
						setIsGoalCycleFormEdited(true);
						setGoalCycleAssignedUserError({
							error: '',
							helperText: '',
							type: '',
						});
						if (!value) {
							setSelectedUsersOptions([]);
							setGoalCycleAssignedUserError({
								error: '',
								helperText: '',
								type: '',
							});
						}
					}}
				/>
				<Box className='create-goal-cycle-actions'>
					{goalCycleData?.performanceGoalCycleId === 0 || goalCycleData?.status === Enums.ONE ? (
						<OKRButton
							className='btn-link'
							id='save-as-draft'
							handleClick={saveGoalCycleAsDraft}
							text={t('saveAsDraft')}
							//disabled={loader}
						/>
					) : (
						<></>
					)}
					<OKRButton
						className='btn-primary'
						id='save-btn'
						//	disabled={loader}
						handleClick={saveGoalCycleAsSubmit}
						text={t('saveBtn')}
					/>
				</Box>
			</Box>
		</Box>
	);
};
