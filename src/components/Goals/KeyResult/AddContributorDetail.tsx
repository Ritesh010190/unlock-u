import React, { useState, useEffect, Fragment, useRef } from 'react';
import {
	Box,
	FormLabel,
	InputAdornment,
	TextField,
	Typography,
	// ButtonGroup,
	// List,
	// ListItem,
	// ListItemAvatar,
	// MenuItem,
	// Menu,
	// MenuList,
	// Button,
} from '@material-ui/core';
import moment from 'moment';
import DatePicker from '../../Common/DatePicker';
import { BooleanIcon, CurrencyIcon, NoUnitsIcon, NumbersIcon, PercentageIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import { Enums } from '../../../config/enums';
import { formatDate, getUserDetails, getDueDays, getMinDate } from '../../../config/utils';
import '../style.scss';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { getLocalStorageItem } from '../../../services/StorageService';
import { NumberFormatComponent } from '../../Common/NumberFormat';
import { ErrorIcon } from '../../../config/svg/formElementIcons';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { KrWeight } from '../../Common/KrWeight';
import { KrConfidence } from '../../Common/KrConfidence';

export const AddContributorDetail: React.FC<any> = (props) => {
	const {
		keyData,
		durationCycleDetail,
		// onHandleCancelClick,
		onSaveContributorDetailClick,
		onSaveBecomeContributorClick,
		selectedContributorDetails,
		okrMasterData,
		keyAttribute,
		getCurrencyIcon,
		objectiveDetail,
		t,
		type,
		setKRContributorDetailDashboard,
		krContributorDetailDashboard,
		defaultKRDashboardDateError,
		setAssignmentTypeId,
		// goalTypeId,
		setCallOut,
		setAnchorElCallouts,
		initialCallout,
		calloutsData,
		hideKrConfidence,
	} = props;
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [krContributorDetail, setKRContributorDetail] = useState<any>(selectedContributorDetails);
	const [isWithParentObjective, setIsWithParentObjective] = useState<Boolean>(false);
	const [krAssignmentTypes, setKRAssignmentTypes] = useState<any>(selectedContributorDetails);
	const [contributorDetail, setContributorDetail] = useState<any>([]);
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);
	const [selectedGoalData, setSelectedGoalData] = useState<any>(null);
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [goalList, setGoalList] = useState<any>([]);

	const year = getLocalStorageItem('currentYear') || null;
	const selectedYear = getLocalStorageItem('year') || year;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const userDetail: any = getUserDetails();

	useEffect(() => {
		// if (type === 3) {
		// 	fetchOkrForCurrentUser();
		// }
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [type]);

	const fetchOkrForCurrentUser = async () => {
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		const response = await props.fetchObjectiveList(data);
		if (response && response.data.isSuccess) {
			const goals = response.data?.entity?.myGoalOkrResponses;
			const filteredGoal = goals?.filter(
				(goal: any) =>
					(goal.krStatusId !== Enums.KR_STATUS_DECLINED || goal.krStatusId !== Enums.KR_STATUS_PENDING) &&
					goal.assignmentTypeId !== 1 &&
					goal.teamId === 0
			);
			setGoalList(filteredGoal);
		} else {
			setGoalList([]);
		}
	};

	useEffect(() => {
		const { startDate, dueDate, metricId, keyDescription } = keyAttribute;
		const contributorDefaultData = selectedContributorDetails ? selectedContributorDetails : krContributorDetail;

		let myObj: any = {
			keyResult: selectedContributorDetails?.keyResult || keyData?.keyDescription,
			objectiveName: selectedContributorDetails?.objectiveName || objectiveDetail?.objectiveName || '',
			startDate: getDateDifference(keyData?.startDate || selectedContributorDetails?.startDate, 'startDate'),
			dueDate: getDateDifference(keyData?.dueDate || selectedContributorDetails?.endDate, 'dueDate'),
		};
		if (keyData) {
			myObj = {
				...myObj,
				keyResult: selectedContributorDetails?.keyResult || keyData?.keyDescription,
				objectiveName: selectedContributorDetails?.objectiveName || objectiveDetail?.objectiveName || '',
				startDate: getDateDifference(keyData?.startDate, 'startDate'),
				dueDate: getDateDifference(keyData?.dueDate, 'dueDate'),
			};
		}
		if (keyDescription && type !== 2) {
			myObj = {
				...myObj,
				keyResult: keyDescription,
			};
		}
		if (startDate) {
			myObj = {
				...myObj,
				startDate: getDateDifference(startDate, 'startDate'),
			};
		}
		if (dueDate) {
			myObj = {
				...myObj,
				dueDate: getDateDifference(dueDate, 'dueDate'),
			};
		}
		const { metricMasters } = okrMasterData;
		const selectedMetricId = metricId ? metricId : keyData?.metricId === 0 ? 5 : keyData?.metricId;
		const selectedCurrencyId = keyAttribute?.currencyId ? keyAttribute.currencyId : keyData?.currencyId;
		let selectedCurrencyDetail: any = {};
		const selectedMetric =
			metricMasters && metricMasters.length
				? metricMasters.find((item: any) => item.metricId === selectedMetricId)
				: null;
		if (selectedMetric && selectedMetric?.name === 'Currency') {
			const { metricDataMaster } = selectedMetric;
			const selectedCurrency =
				metricDataMaster && metricDataMaster.length
					? metricDataMaster.find((item: any) => item.dataId === selectedCurrencyId)
					: null;
			selectedCurrencyDetail = selectedCurrency;
		}
		if (type === 3) {
			setKRContributorDetail({
				...contributorDefaultData,
				...myObj,
				//assignmentTypeId: Enums.ONE,
				assignmentTypeId: Enums.TWO,
				goalObjectiveId: Enums.ZERO,
				metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
				currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
			});
			setIsWithParentObjective(false);
		} else if (type === 2 || type === 1) {
			if (contributorDefaultData.goalTypeId === 1) {
				setKRContributorDetail({
					...contributorDefaultData,
					...myObj,
					assignmentTypeId: Enums.TWO,
					metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
					currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
				});
				//Do not set assignment in case of team objective
			} else {
				if (type === 1) {
					setKRContributorDetail({
						...contributorDefaultData,
						...myObj,
						assignmentTypeId: Enums.TWO,
						//assignmentTypeId: Enums.ONE,
						metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
						currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
					});
					setAssignmentTypeId(Enums.ONE);
					setAssignmentTypeId(Enums.TWO);
				} else {
					setKRContributorDetail({
						...contributorDefaultData,
						...myObj,
						metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
						currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
					});
				}
			}
		} else {
			setKRContributorDetail({
				...contributorDefaultData,
				...myObj,
				assignmentTypeId: Enums.TWO,
				//assignmentTypeId: Enums.ONE,
				metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
				currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
			});
		}

		setKRContributorDetailDashboard({
			...contributorDefaultData,
			...myObj,
			metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
			currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
		});

		if (okrMasterData) {
			const { assignmentTypes } = okrMasterData;
			const updatedData =
				assignmentTypes && assignmentTypes.length
					? assignmentTypes.map((item: any) => {
						item.activeButton = '';
						if (item.isDefault && selectedContributorDetails?.assignmentTypeId === Enums.ZERO) {
							item.activeButton = Enums.ACTIVE;
						}
						return item;
					})
					: [];
			setKRAssignmentTypes([...updatedData]);
		}
		if (selectedContributorDetails.goalTypeId === 1) {
			setKRContributorDetail({
				...krContributorDetail,
				//assignmentTypeId: selectedContributorDetails.assignmentTypeId,
				assignmentTypeId: Enums.TWO,
			});
			setIsWithParentObjective(true);
		}
		selectedContributorDetails && setContributorDetail([{ ...selectedContributorDetails }]);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [keyAttribute, keyData, selectedContributorDetails, okrMasterData, type]);

	const getDateDifference = (date: any, keyName: string) => {
		const datesDifferenceInDays = moment(new Date(krContributorDetail[keyName] || new Date())).isAfter(
			new Date(formatDate(date) || new Date()),
			'days'
		);
		const daysDiff = moment(new Date(formatDate(date) || new Date())).diff(
			moment(new Date(krContributorDetail[keyName] || new Date())),
			'days'
		);
		return keyName === 'dueDate'
			? daysDiff < 0
				? date
				: krContributorDetail[keyName]
			: !datesDifferenceInDays
				? date
				: krContributorDetail[keyName];
	};
	const checkNumber = (value: any) => {
		const regexp = /^[0-9\b]+$/;
		const regexpWithDecimal = /^(\d*\.)?\d+$/;
		if (Boolean(keyData) && keyData.currencyId === 2) {
			// this is for decimal
			if (value === '' || regexpWithDecimal.test(value)) {
				return parseFloat(!Boolean(value) ? 0 : value);
			}
		} else {
			// this is for number only
			if (value === '' || regexp.test(value)) {
				return parseInt(!Boolean(value) ? 0 : value);
			}
		}
	};
	const validateAddContributorForm = (formData: any) => {
		if (formData.assignmentTypeId === Enums.TWO) {
			if (!formData.objectiveName) {
				setKRAttrDateError({
					error: t('objectiveNameError'),
					helperText: t('objectiveNameError'),
					type: 'objectiveName',
				});
				return false;
			} else if (formData.objectiveName.trim() === '') {
				setKRAttrDateError({
					error: t('objectiveNameError'),
					helperText: t('objectiveNameError'),
					type: 'objectiveName',
				});
				return false;
			}
		}
		if (!formData.keyResult) {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyResult',
			});
			return false;
		} else if (formData.keyResult.trim() === '') {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyResult',
			});
			return false;
		}
		if (formData.metricName !== '' && formData.metricName !== 'Boolean' && formData.metricName !== 'NoUnits') {
			formData.startValue = !formData.startValue ? 0 : formData.startValue;
			formData.targetValue = !formData.targetValue ? 0 : formData.targetValue;
			if (formData.startValue === formData.targetValue) {
				setKRAttrDateError({
					error: t('startCurrentSameError'),
					helperText: t('startCurrentSameError'),
					type: 'targetValue',
				});
				return false;
			}
		}
		return true;
	};
	const onHandleSaveClick = (event: any) => {
		const datesDifferenceInDays = moment(new Date(krContributorDetail.startDate || new Date())).isAfter(
			new Date(krContributorDetail.dueDate || new Date()),
			'days'
		);
		if (Boolean(datesDifferenceInDays)) {
			setKRAttrDateError({
				error: t('startDateDueDateError'),
				helperText: t('startDateDueDateError'),
				type: 'Date',
			});
		} else {
			if (validateAddContributorForm(krContributorDetail)) {
				setKRAttrDateError(defaultKRDateError);
				if (type === 3) {
					onSaveBecomeContributorClick && onSaveBecomeContributorClick(event, krContributorDetail);
				} else {
					onSaveContributorDetailClick && onSaveContributorDetailClick(event, krContributorDetail);
				}
			}
		}
	};
	const handleClickListItem = (event: any) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const handleMenuItemClick = (event: any, selectedGoal: any) => {
		if (selectedGoalData && selectedGoalData?.goalObjectiveId === selectedGoal?.goalObjectiveId) {
			setSelectedGoalData(null);
			setContributorDetail({
				...contributorDetail,
				objectiveName: '',
				goalObjectiveId: Enums.ZERO,
				//assignmentTypeId: Enums.ONE,
				assignmentTypeId: Enums.TWO,
			});
			if (type === 3) {
				setKRContributorDetailDashboard({
					...krContributorDetailDashboard,
					objectiveName: '',
					goalObjectiveId: Enums.ZERO,
					//assignmentTypeId: Enums.ONE,
					assignmentTypeId: Enums.TWO,
				});
				setKRContributorDetail({
					...krContributorDetail,
					objectiveName: '',
					goalObjectiveId: Enums.ZERO,
					//assignmentTypeId: Enums.ONE,
					assignmentTypeId: Enums.TWO,
				});
			}
		} else {
			setContributorDetail({
				...contributorDetail,
				objectiveName: selectedGoal?.objectiveName || '',
				goalObjectiveId: selectedGoal?.goalObjectiveId || Enums.ZERO,
				//assignmentTypeId: selectedGoal.assignmentTypeId || Enums.ONE,
				assignmentTypeId: Enums.TWO,
			});
			setSelectedGoalData(selectedGoal);
			if (type === 3) {
				setKRContributorDetail({
					...krContributorDetail,
					objectiveName: selectedGoal?.objectiveName || '',
					goalObjectiveId: selectedGoal?.goalObjectiveId || Enums.ZERO,
				});
				setKRContributorDetailDashboard({
					...krContributorDetailDashboard,
					objectiveName: selectedGoal?.objectiveName || '',
					goalObjectiveId: selectedGoal?.goalObjectiveId || Enums.ZERO,
				});
			}
		}
		setAnchorEl(null);
	};

	const { metricMasters } = okrMasterData;
	const selectedMetricId = keyAttribute?.metricId
		? keyAttribute.metricId
		: keyData?.metricId === 0
			? 5
			: keyData?.metricId;
	const selectedCurrencyId = keyAttribute?.currencyId ? keyAttribute.currencyId : keyData?.currencyId;
	let selectedCurrencyDetail: any = {};
	const selectedMetric =
		metricMasters && metricMasters.length
			? metricMasters.find((item: any) => item.metricId === selectedMetricId)
			: null;
	if (selectedMetric && selectedMetric?.name === 'Currency') {
		const { metricDataMaster } = selectedMetric;
		const selectedCurrency =
			metricDataMaster && metricDataMaster.length
				? metricDataMaster.find((item: any) => item.dataId === selectedCurrencyId)
				: null;
		selectedCurrencyDetail = selectedCurrency;
	}

	// const onHandleAssignmentTypeClick = (event: any, item: any) => {
	// 	if (item.name === 'StandAlone') {
	// 		setIsWithParentObjective(false);
	// 	} else if (item.name === 'WithParentObjective') {
	// 		setIsWithParentObjective(true);
	// 	} else {
	// 		setIsWithParentObjective(false);
	// 	}

	// 	if (type === 3) {
	// 		if (item.name === 'WithParentObjective') {
	// 			setKRContributorDetail({
	// 				...krContributorDetail,
	// 				goalObjectiveId: selectedContributorDetails.goalObjectiveId,
	// 				assignmentTypeId: Enums.TWO,
	// 				//assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
	// 			});
	// 		} else {
	// 			setKRContributorDetail({
	// 				...krContributorDetail,
	// 				goalObjectiveId: Enums.ZERO,
	// 				assignmentTypeId: Enums.TWO,
	// 				//assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
	// 			});
	// 		}
	// 	} else {
	// 		setKRContributorDetail({
	// 			...krContributorDetail,
	// 			assignmentTypeId: Enums.TWO,
	// 			//assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
	// 		});
	// 	}

	// 	setKRContributorDetailDashboard({
	// 		...krContributorDetailDashboard,
	// 		assignmentTypeId: Enums.TWO,
	// 		//assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
	// 	});

	// 	type === 1 && setAssignmentTypeId(Enums.TWO);

	// 	if (okrMasterData) {
	// 		const { assignmentTypes } = okrMasterData;
	// 		const updatedData =
	// 			assignmentTypes && assignmentTypes.length
	// 				? assignmentTypes.map((assignmentType: any) => {
	// 						assignmentType.activeButton = '';
	// 						if (item.assignmentTypeId === assignmentType.assignmentTypeId) {
	// 							assignmentType.activeButton = Enums.ACTIVE;
	// 						}
	// 						return assignmentType;
	// 				  })
	// 				: [];
	// 		setKRAssignmentTypes([...updatedData]);
	// 	}
	// };

	// const isAssignmentObjectiveDisabled = (item: any) => {
	// 	if (krContributorDetail?.goalTypeId === 1 && item?.assignmentTypeId === 1) {
	// 		return true;
	// 	}
	// 	if (krContributorDetail?.isAddedNew && krContributorDetail.objectiveName) {
	// 		return false;
	// 	} else if (!krContributorDetail.objectiveName) {
	// 		return true;
	// 	} else if (
	// 		!krContributorDetail?.isAddedNew &&
	// 		krContributorDetail.objectiveName &&
	// 		krContributorDetail.goalStatusId === Enums.GOAL_STATUS_DRAFT
	// 	) {
	// 		return false;
	// 	} else if (!krContributorDetail?.isAddedNew && krContributorDetail.goalStatusId !== Enums.GOAL_STATUS_DRAFT) {
	// 		return true;
	// 	}

	// 	return false;
	// };
	//callouts
	const krAssignType: any = useRef();
	useEffect(() => {
		props.updateCalloutPanel('');
		if (
			type === 2 &&
			krAssignType.current &&
			contributorDetail &&
			contributorDetail.length &&
			krContributorDetail?.goalTypeId !== 1
		) {
			setTimeout(() => {
				setAnchorElCallouts && setAnchorElCallouts(krAssignType.current);
				setCallOut && setCallOut(calloutsData[10]);
			}, 800);
		} else {
			setAnchorElCallouts && setAnchorElCallouts(null);
			setCallOut && setCallOut(initialCallout);
		}
	}, [contributorDetail && contributorDetail.length]);

	useEffect(() => {
		const startDateValue = krContributorDetail.startDate;
		const endDateValue = krContributorDetail.dueDate;
		updateDueDays(startDateValue, endDateValue);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [krContributorDetail.startDate, krContributorDetail.dueDate]);

	const updateDueDays = (startDt: any, endDt: any) => {
		const diffInDays = getDueDays(startDt, endDt);
		setDueDaysDiff(diffInDays);
	};
	const dateChangeHandler = (range: any, start: any, end: any, selectionType: any) => {
		setKRContributorDetail({
			...krContributorDetail,
			startDate: formatDate(new Date(start)),
			dueDate: formatDate(new Date(end)),
		});
		setKRAttrDateError(defaultKRDateError);
		setKRContributorDetailDashboard({
			...krContributorDetailDashboard,
			startDate: formatDate(new Date(start)),
			dueDate: formatDate(new Date(end)),
		});
	};
	const [selectedDateRange, setSelectedDateRange] = useState<any>();
	const [dueDaysDiff, setDueDaysDiff] = useState<any>(0);

	const getBecomeAContributor = () => {
		return (
			<Box>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{type === 2 && contributorDetail && contributorDetail.length && contributorDetail[0]?.firstName && (
						<Box className='drawer-field-bottom'>
							<Box className='user-info'>
								<UserAvatarGroup
									contributorDetails={contributorDetail}
									avatarClassName='contributor-people-img'
									isButtonVisible={false}
									isButtonDisable={true}
									avatarGroupClassName='contributor-user-avatar'
									max={1}
								/>
								{contributorDetail && contributorDetail.length ? (
									<Box className='user-info-details'>
										<Typography variant='h4'>{`${contributorDetail[0]?.firstName} ${contributorDetail[0]?.lastName}`}</Typography>
										<Typography variant='subtitle2'>{contributorDetail[0]?.designation}</Typography>
									</Box>
								) : (
									<> </>
								)}
							</Box>
						</Box>
					)}
					{1 && (
						<Box className='drawer-input-field helperText-bottom'>
							<TextField
								value={krContributorDetail?.objectiveName || ''}
								id={'obj-name-field'}
								onChange={(event: any) => {
									const { value } = event.target;
									setKRContributorDetail({ ...krContributorDetail, objectiveName: value });
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										objectiveName: value,
									});
									setKRAttrDateError(defaultKRDateError);
								}}
								multiline
								error={
									(defaultKRDashboardDateError.type === 'objectiveName' && defaultKRDashboardDateError?.error) || ''
								}
								helperText={
									(defaultKRDashboardDateError.type === 'objectiveName' && defaultKRDashboardDateError?.helperText && (
										<>
											<ErrorIcon />
											{defaultKRDashboardDateError?.helperText}
										</>
									)) ||
									''
								}
								rows={2}
								label={t('objective')}
								InputProps={{ 'aria-label': 'Objective', disableUnderline: true }}
								fullWidth
							/>
						</Box>
					)}
					<Box className='drawer-input-field helperText-bottom'>
						<TextField
							value={krContributorDetail.keyResult}
							id={'key-result-field'}
							onChange={(event: any) => {
								const { value } = event.target;
								setKRContributorDetail({ ...krContributorDetail, keyResult: value });
								setKRAttrDateError(defaultKRDateError);
								setKRContributorDetailDashboard({
									...krContributorDetailDashboard,
									keyResult: value,
								});
							}}
							multiline
							error={(defaultKRDashboardDateError.type === 'keyResult' && defaultKRDashboardDateError?.error) || ''}
							helperText={
								(defaultKRDashboardDateError.type === 'keyResult' && defaultKRDashboardDateError?.helperText && (
									<>
										<ErrorIcon />
										{defaultKRDashboardDateError?.helperText}
									</>
								)) ||
								''
							}
							rows={2}
							label={t('keyResult')}
							InputProps={{ 'aria-label': 'key result', disableUnderline: true }}
							fullWidth
						/>
					</Box>
					<Box className='drawer-input-field helperText-bottom'>
						<KrWeight keyAttribute={keyAttribute} {...props} viewOnly={true} />
					</Box>
					<Box className='drawer-input-field drawer-date-field helperText-bottom'>
						<FormLabel component='legend'>{t('setATimeframe')}</FormLabel>
						<ReactDateRangePicker
							type={'AddContributor'}
							currentCycleEndDate={new Date(keyAttribute?.dueDate || keyData?.dueDate || new Date())}
							durationCycleDetail={durationCycleDetail}
							startDateValue={krContributorDetail.startDate}
							endDateValue={krContributorDetail.dueDate}
							minimumDate={new Date(keyAttribute?.startDate || keyData?.startDate || new Date())}
							maximumDate={new Date(keyAttribute?.dueDate || keyData?.dueDate || new Date())}
							isDateRangeTextFieldVisible={true}
							handleDateSelection={(
								range: any,
								start: any,
								end: any,
								selectionType: String,
								isCycleChanged: Boolean
							) => {
								if (selectionType === 'range') {
									const startDt = moment(start);
									const endDt = moment(end);
									const daysDiff = getDueDays(startDt, endDt);
									setDueDaysDiff(daysDiff);
								}
								setSelectedDateRange(range);
								dateChangeHandler(range, start, end, selectionType);
							}}
							bottomChildComponent={
								props.userSelectedCycle?.cycleStatus === Enums.FUTURE_CYCLE_ID ? (
									<>{`${dueDaysDiff} ${dueDaysDiff > 1 ? 'days' : 'day'} term`}</>
								) : (
									<>{`Due in ${dueDaysDiff} ${dueDaysDiff > 1 ? 'days' : 'day'}`}</>
								)
							}
							allCycleDetails={[]}
							dueDaysDiff={dueDaysDiff}
							setDueDaysDiff={setDueDaysDiff}
							isCurrentCycle={props.userSelectedCycle.organisationCycleId}
							isCycleVisible={false}
							isEndOfMonthVisible={false}
							numberOfCalendars={Enums.TWO}
							selectedDateRange={selectedDateRange}
							setSelectedDateRange={setSelectedDateRange}
						/>
						<Box className='cycle-and-remaining-days'>
							<Typography variant='h6'>
								{`${t('cycle')} ${props.userSelectedCycle ? `${props.userSelectedCycle?.symbol}, ${props.userSelectedCycle?.year}` : ''
									}`}
							</Typography>
							<Typography variant='body2'>
								{props.userSelectedCycle?.cycleStatus === Enums.FUTURE_CYCLE_ID ? (
									<>{`${dueDaysDiff} days term`}</>
								) : (
									<>{`Due in ${dueDaysDiff} days`}</>
								)}
							</Typography>
						</Box>
					</Box>
					{!hideKrConfidence && <Box className='drawer-input-field drawer-date-field helperText-bottom'>
						<KrConfidence {...props}
							confidenceLabel={true}
							handleConfidenceClick={(confidenceValue: number) => {
								setKRContributorDetail({
									...krContributorDetail,
									confidenceId: confidenceValue,
								});
								
								setKRContributorDetailDashboard({
									...krContributorDetailDashboard,
									confidenceId: confidenceValue,
								});
							}}
							confidenceValue={krContributorDetail.confidenceId}
							showWeekelyTrend={false} />

					</Box>}
					<Box className='drawer-input-field kr-measure-unit'>
						<FormLabel component='legend'>{t('manageProgress')}</FormLabel>
						<Box display='flex'>
							<OKRButton
								className={`measure-btn active`}
								id={`measure-btn-${selectedMetric && selectedMetric?.name}`}
								icon={
									selectedMetric && selectedMetric?.name === 'Percentage' ? (
										<PercentageIcon />
									) : selectedMetric && selectedMetric?.name === 'Numbers' ? (
										<NumbersIcon />
									) : selectedMetric && selectedMetric?.name === 'Currency' ? (
										<CurrencyIcon />
									) : selectedMetric && selectedMetric?.name === 'Boolean' ? (
										<BooleanIcon />
									) : selectedMetric && selectedMetric?.name === 'NoUnits' ? (
										<NoUnitsIcon />
									) : (
										<></>
									)
								}
								text={selectedMetric?.description}
								disabled={true}
							/>
							{selectedMetric?.name === 'NoUnits' || selectedMetric?.name === 'Boolean' ? (
								<></>
							) : (
								<Box className='kr-metrics-fileds'>
									<Box className='kr-metrics-fileds-inner'>
										<TextField
											// disabled={krContributorDetail?.isAddedNew ? false : true}
											value={krContributorDetail.startValue || ''}
											className='current-value helperText-bottom'
											id='kr-contributor-start-value'
											label={t('current')}
											placeholder={keyData.currencyId === 1 ? '0' : '0'}
											fullWidth
											error={
												(defaultKRDashboardDateError.type === 'startValue' && defaultKRDashboardDateError?.error) || ''
											}
											helperText={
												(defaultKRDashboardDateError.type === 'startValue' &&
													defaultKRDashboardDateError?.helperText && (
														<>
															<ErrorIcon />
															{defaultKRDashboardDateError?.helperText}
														</>
													)) ||
												''
											}
											onChange={(event: any) => {
												// event.preventDefault();
												// event.stopPropagation();

												const { value } = event?.target;
												setKRContributorDetail({ ...krContributorDetail, startValue: value });
												setKRContributorDetailDashboard({
													...krContributorDetailDashboard,
													startValue: value,
												});
											}}
											InputLabelProps={{
												shrink: true,
											}}
											inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
											InputProps={{
												...(selectedMetric.name !== 'Percentage' && {
													inputComponent: NumberFormatComponent,
												}),
												startAdornment: (
													<InputAdornment position='start'>
														{selectedMetric.name === 'Percentage' ? (
															<PercentageIcon />
														) : selectedMetric.name === 'Numbers' ? (
															<NumbersIcon />
														) : (
															getCurrencyIcon(selectedCurrencyDetail?.name ? selectedCurrencyDetail.name : 'Dollar')
														)}
													</InputAdornment>
												),
											}}
										/>
										<Box className='matrics-field-seprator' component='span'>
											{'/'}
										</Box>
										<TextField
											// disabled={krContributorDetail?.isAddedNew ? false : true}
											value={krContributorDetail.targetValue || ''}
											className='target-value helperText-bottom'
											id='kr-contributor-target-value'
											label={t('target')}
											placeholder={keyData.currencyId === 1 ? '0' : '0'}
											fullWidth
											error={
												(defaultKRDashboardDateError.type === 'targetValue' && defaultKRDashboardDateError?.error) || ''
											}
											helperText={
												(defaultKRDashboardDateError.type === 'targetValue' &&
													defaultKRDashboardDateError?.helperText && (
														<>
															<ErrorIcon />
															{defaultKRDashboardDateError?.helperText}
														</>
													)) ||
												''
											}
											onChange={(event: any) => {
												// event.preventDefault();
												// event.stopPropagation();
												const { value } = event?.target;
												setKRContributorDetail({ ...krContributorDetail, targetValue: value });
												setKRAttrDateError(defaultKRDateError);
												setKRContributorDetailDashboard({
													...krContributorDetailDashboard,
													targetValue: value,
												});
											}}
											InputLabelProps={{
												shrink: true,
											}}
											inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
											InputProps={{
												...(selectedMetric.name !== 'Percentage' && {
													inputComponent: NumberFormatComponent,
												}),
												startAdornment: (
													<InputAdornment position='start'>
														{selectedMetric.name === 'Percentage' ? (
															<PercentageIcon />
														) : selectedMetric.name === 'Numbers' ? (
															<NumbersIcon />
														) : (
															getCurrencyIcon(selectedCurrencyDetail?.name ? selectedCurrencyDetail.name : 'Dollar')
														)}
													</InputAdornment>
												),
											}}
										/>
									</Box>
								</Box>
							)}
						</Box>
					</Box>
					{/* <Box className='drawer-input-field'>
						<TextField
							className='kr-text-field'
							value={krContributorDetail?.krAssignerMessage}
							id='kr-assign-msg'
							onChange={(event: any) => {
								const { value } = event.target;
								setKRContributorDetail({ ...krContributorDetail, krAssignerMessage: value });
								setKRContributorDetailDashboard({
									...krContributorDetailDashboard,
									krAssignerMessage: value,
								});
							}}
							multiline
							rows={2}
							label={t('addMessage')}
							InputProps={{ 'aria-label': t('addMessage'), disableUnderline: true }}
							fullWidth
						/>
					</Box> */}
				</form>
			</Box>
		);
	};
	return <Fragment>{type === 1 || type === 3 ? getBecomeAContributor() : <>{getBecomeAContributor()}</>}</Fragment>;
};
