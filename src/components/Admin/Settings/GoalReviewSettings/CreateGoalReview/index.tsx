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
import { useDispatch, useSelector } from 'react-redux';
import {
	goalCycleList,
	deleteGoalCycle,
	setHighlightGoalCycleId,
	setGoalFormCount,
	setGoalCyclePaginationData,
	getPerformanceGoalTabCount,
	goalWorkflowListApi,
} from '../../../../../action/adminSettings';
import { MultiSelectGoalReviewPopper } from './MultiSelectGoalReviewPopper';
import { FormSelectPopper } from '../../PerformanceReview/AssessmentFormsSetting/FormSelectPopper';
import { AssignReviewUsers } from '../AssignUsers';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';
export const CreateGoalReview: React.FC<any> = (props: any) => {
	const { goalReviewOpen, setGoalReviewOpen, setTabSelected } = props;
	const { t } = useTranslation();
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
		settingDurationStartDate: null,
		settingDurationEndDate: null,
		isAssignToAllEmployee: true,
		status: 1,
		assignedEmployeeIds: [],
	};

	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);
	const [goalCycleData, setGoalCycleData] = useState<any>(goalCycleObj);
	const [goalFormError, setGoalFormError] = useState<any>({
		name: '',
		settingDurationStartDate: '',
		scoreCalculatedUponRadio: 0,
	});
	const [isGoalCycleFormEdited, setIsGoalCycleFormEdited] = useState<boolean>(false);
	const [selectedUsersOptions, setSelectedUsersOptions] = useState<any>([]);

	const [goalCycleAssignedUserError, setGoalCycleAssignedUserError] = useState<any>(staticErrorObj);
	const [reviewWorkflowGroupList, setReviewWorkflowGroupList] = useState<any>([]);

	const [selectedDurationStartDateRange, setSelectedDurationStartDateRange] = useState<any>(null);
	const [selectedDurationEndDateRange, setSelectedDurationEndDateRange] = useState<any>(null);
	const [downloadErrorUsers, setDownloadErrorUsers] = useState([]);
	const [goalCycleSearchTextArray, setGoalCycleSearchTextArray] = useState<string>('');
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
	};

	const saveGoalCycleAsSubmit = (e: any) => {
		//submitGoalCycleCreateRequest(2);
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

	const handleGoalCycleValueChange = (name: any, value: any, extraData: any = {}) => {
		console.log('name', name, value);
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
	};
	console.log('goalCycleData', goalCycleData);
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
											{goalFormError?.helperText}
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
									minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
									maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
									handleDateSelection={(range: any, start: any, end: any) => {
										if (range) {
											setIsGoalCycleFormEdited(true);
											setSelectedDurationStartDateRange(range);
											handleGoalCycleValueChange('settingDurationStartDate', range);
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
								{goalFormError?.settingDurationStartDate && goalFormError?.settingDurationStartDate !== '' ? (
									<Typography className='error-field'>
										<ErrorIcon /> {goalFormError?.settingDurationStartDate}
									</Typography>
								) : (
									<></>
								)}

								<ReactDateRangePicker
									type={'ContributorList'}
									name='settingDurationEndDate'
									selectedCycleDetails={{}}
									startDateValue={null}
									minimumDate={minDateValue ? new Date(minDateValue) : new Date()}
									maximumDate={maxDateValue ? new Date(maxDateValue) : new Date()}
									handleDateSelection={(range: any, start: any, end: any) => {
										if (range) {
											setIsGoalCycleFormEdited(true);
											setSelectedDurationEndDateRange(range);
											handleGoalCycleValueChange('settingDurationEndDate', range);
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
								{goalFormError?.settingDurationEndDate && goalFormError?.settingDurationEndDate !== '' ? (
									<Typography className='error-field'>
										<ErrorIcon /> {goalFormError?.settingDurationEndDate}
									</Typography>
								) : (
									<></>
								)}
							</Box>
						</Box>
					</Box>
					<Box className='settings-card-col'>
						<FormLabel component='legend'>
							<GoalWorkflowIcon />
							{t('reviewWorkflowGroupLevel')}
						</FormLabel>
						<ReviewWorkflowGroup
							{...props}
							reviewWorkflowGroupList={reviewWorkflowGroupList}
							setReviewWorkflowGroupList={setReviewWorkflowGroupList}
							handleChange={(value: any) => {
								console.log(value);
								handleGoalCycleValueChange('performanceGoalReviewWorkFlowId', value.performanceGoalReviewWorkFlowId);
							}}
						/>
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
									onChange={(e: any, value: any) => {
										handleGoalCycleValueChange('scoreCalculatedUponRadio', parseInt(value), {
											scoreCalculatedUponText: '',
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
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='settings-card-row goal-cycle-select-dropdown'>
					<Box className='settings-card-col'>
						<MultiSelectGoalReviewPopper
							{...props}
							formObjectData={formObjectData}
							setFormObjectData={(value: any) => {
								setFormObjectData(value);
								handleGoalCycleValueChange('goalForm', value, {
									goalFormCycleId: value.performanceGoalCycleId,
									allUsersChecked: true,
								});
							}}
							goalCycleListData={goalCycleListData}
							setToggleClick={() => {}}
							setIsFormEdited={() => {}}
							nonRatingQuestion={[]}
							setNonRatingQuestion={() => {}}
						/>
					</Box>
				</Box>
			</Box>
			<Box>
				<AssignReviewUsers
					{...props}
					setIsGoalCycleFormEdited={setIsGoalCycleFormEdited}
					selectedUsersOptions={selectedUsersOptions}
					setSelectedUsersOptions={setSelectedUsersOptions}
					//setLoader={setLoader}
					//loader={loader}
					goalCycleAssignedUserError={goalCycleAssignedUserError}
					setGoalCycleAssignedUserError={setGoalCycleAssignedUserError}
					goalCycleData={goalCycleData}
					setGoalCycleData={setGoalCycleData}
					handleAllToggleCheck={(value: any) => {
						setGoalCycleData({ ...goalCycleData, allUsersChecked: value });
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
