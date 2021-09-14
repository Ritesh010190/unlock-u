import React, { useState, useEffect, Fragment } from 'react';
import {
	Box,
	FormLabel,
	InputAdornment,
	TextField,
	ButtonGroup,
	Typography,
	List,
	ListItem,
	ListItemAvatar,
	MenuItem,
	Menu,
	MenuList,
	Button,
} from '@material-ui/core';
import moment from 'moment';
import DatePicker from '../../../Common/DatePicker';
import { BooleanIcon, CurrencyIcon, NoUnitsIcon, NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { Enums } from '../../../../config/enums';
import { formatDate, getMonthDate, getUserDetails } from '../../../../config/utils';
import '../style.scss';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { getLocalStorageItem } from '../../../../services/StorageService';
import { NumberFormatComponent } from '../../../Common/NumberFormat';
import KeyboardBackspaceIcon from '@material-ui/icons/KeyboardBackspace';

export const AddContributorDetail: React.FC<any> = (props) => {
	const {
		keyData,
		durationCycleDetail,
		onHandleCancelClick,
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
		showBackButton,
		handleBack,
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
		if (type === 3) {
			fetchOkrForCurrentUser();
		}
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
					goal.assignmentTypeId !== 1
			);
			setGoalList(filteredGoal);
		} else {
			setGoalList([]);
		}
	};

	useEffect(() => {
		const { startDate, dueDate, metricId, keyDescription } = keyAttribute;
		const contributorDefaultData = selectedContributorDetails ? selectedContributorDetails : krContributorDetail;

		let myObj = {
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
		if (keyDescription) {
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
				assignmentTypeId: Enums.ONE,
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
						assignmentTypeId: Enums.ONE,
						metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
						currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
					});
					setAssignmentTypeId(Enums.ONE);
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
				assignmentTypeId: Enums.ONE,
				metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
				currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
			});
		}

		type === 1 &&
			setKRContributorDetailDashboard({
				...contributorDefaultData,
				...myObj,
				metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
				currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
			});

		// if (type === 2 || type === 1) {
		// 	contributorDefaultData.assignmentTypeId === Enums.TWO
		// 		? setIsWithParentObjective(true)
		// 		: setIsWithParentObjective(false);
		// }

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
		if (selectedContributorDetails.goalTypeId == 1) {
			setKRContributorDetail({
				...krContributorDetail,
				assignmentTypeId: selectedContributorDetails.assignmentTypeId,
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
				assignmentTypeId: Enums.ONE,
			});
			if (type === 3) {
				setKRContributorDetail({
					...krContributorDetail,
					objectiveName: '',
					goalObjectiveId: Enums.ZERO,
					assignmentTypeId: Enums.ONE,
				});
			}
		} else {
			setContributorDetail({
				...contributorDetail,
				objectiveName: selectedGoal?.objectiveName || '',
				goalObjectiveId: selectedGoal?.goalObjectiveId || Enums.ZERO,
				assignmentTypeId: selectedGoal.assignmentTypeId || Enums.ONE,
			});
			setSelectedGoalData(selectedGoal);
			if (type === 3) {
				setKRContributorDetail({
					...krContributorDetail,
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

	const onHandleAssignmentTypeClick = (event: any, item: any) => {
		if (item.name === 'StandAlone') {
			setIsWithParentObjective(false);
		} else if (item.name === 'WithParentObjective') {
			setIsWithParentObjective(true);
		} else {
			setIsWithParentObjective(false);
		}

		if (type === 3) {
			if (item.name === 'WithParentObjective') {
				setKRContributorDetail({
					...krContributorDetail,
					goalObjectiveId: selectedContributorDetails.goalObjectiveId,
					assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
				});
			} else {
				setKRContributorDetail({
					...krContributorDetail,
					goalObjectiveId: Enums.ZERO,
					assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
				});
			}
		} else {
			setKRContributorDetail({
				...krContributorDetail,
				assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
			});
		}

		type === 1 &&
			setKRContributorDetailDashboard({
				...krContributorDetailDashboard,
				assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
			});

		type === 1 && setAssignmentTypeId(item?.assignmentTypeId ? item?.assignmentTypeId : null);

		if (okrMasterData) {
			const { assignmentTypes } = okrMasterData;
			const updatedData =
				assignmentTypes && assignmentTypes.length
					? assignmentTypes.map((assignmentType: any) => {
							assignmentType.activeButton = '';
							if (item.assignmentTypeId === assignmentType.assignmentTypeId) {
								assignmentType.activeButton = Enums.ACTIVE;
							}
							return assignmentType;
					  })
					: [];
			setKRAssignmentTypes([...updatedData]);
		}
	};

	const isAssignmentObjectiveDisabled = (item: any) => {
		if (krContributorDetail?.goalTypeId == 1 && item?.assignmentTypeId == 1) {
			return true;
		}
		if (krContributorDetail?.isAddedNew && krContributorDetail.objectiveName) {
			return false;
		} else if (!krContributorDetail.objectiveName) {
			return true;
		} else if (
			!krContributorDetail?.isAddedNew &&
			krContributorDetail.objectiveName &&
			krContributorDetail.goalStatusId === Enums.GOAL_STATUS_DRAFT
		) {
			return false;
		} else if (!krContributorDetail?.isAddedNew && krContributorDetail.goalStatusId !== Enums.GOAL_STATUS_DRAFT) {
			return true;
		}

		return false;
	};
	const getBecomeAContributor = () => {
		return (
			<Box className='kr-assign-contributor-attr'>
				<form className='okr-attributes-form' noValidate autoComplete='off'>
					{type === 2 && (
						<Box className='kr-contributor-people'>
							<UserAvatarGroup
								contributorDetails={contributorDetail}
								avatarClassName='contributor-people-img'
								isButtonVisible={false}
								isButtonDisable={true}
								avatarGroupClassName='contributor-user-avatar'
							/>
							{contributorDetail && contributorDetail.length ? (
								<Box className='contributor-people-info'>
									<Typography variant='h4'>{`${contributorDetail[0]?.firstName} ${contributorDetail[0]?.lastName}`}</Typography>
									<Typography variant='body2'>{contributorDetail[0]?.designation}</Typography>
								</Box>
							) : (
								<> </>
							)}
						</Box>
					)}
					<Box className='kr-field-row kr-assign-type'>
						<FormLabel component='legend'>{t('KRAssignmentType')}</FormLabel>
						{krAssignmentTypes && krAssignmentTypes.length ? (
							<ButtonGroup
								className='kr-btn-group assignment-btns'
								disableElevation
								variant='contained'
								color='primary'
							>
								{krAssignmentTypes.map((item: any) => (
									<OKRButton
										key={`assignmentType-${item.assignmentTypeId}`}
										className={
											item.activeButton
												? item.activeButton
												: krContributorDetail.assignmentTypeId === item.assignmentTypeId
												? 'active'
												: ''
										}
										disabled={isAssignmentObjectiveDisabled(item)}
										text={item.description}
										handleClick={(event: any) => onHandleAssignmentTypeClick(event, item)}
									/>
								))}
							</ButtonGroup>
						) : (
							<></>
						)}
					</Box>
					{isWithParentObjective && (
						<Box className='kr-field-row kr-no-edit-field'>
							<TextField
								className='kr-text-field'
								value={krContributorDetail?.objectiveName || ''}
								onChange={(event: any) => {
									const { value } = event.target;
									setKRContributorDetail({ ...krContributorDetail, objectiveName: value });
									type === 1 &&
										setKRContributorDetailDashboard({
											...krContributorDetailDashboard,
											objectiveName: value,
										});
									setKRAttrDateError(defaultKRDateError);
								}}
								multiline
								error={
									type === 2 || type === 3
										? krAttrDateError.type === 'objectiveName' && krAttrDateError?.error
										: (defaultKRDashboardDateError.type === 'objectiveName' && defaultKRDashboardDateError?.error) || ''
								}
								helperText={
									type === 2 || type === 3
										? krAttrDateError.type === 'objectiveName' && krAttrDateError?.helperText
										: (defaultKRDashboardDateError.type === 'objectiveName' &&
												defaultKRDashboardDateError?.helperText) ||
										  ''
								}
								rows={2}
								label={t('objective')}
								InputProps={{ 'aria-label': 'Objective', disableUnderline: true }}
								fullWidth
							/>
						</Box>
					)}
					<Box className='kr-field-row kr-no-edit-field'>
						<TextField
							className='kr-text-field'
							value={krContributorDetail.keyResult}
							onChange={(event: any) => {
								const { value } = event.target;
								setKRContributorDetail({ ...krContributorDetail, keyResult: value });
								setKRAttrDateError(defaultKRDateError);
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										keyResult: value,
									});
							}}
							multiline
							error={
								type === 2 || type === 3
									? krAttrDateError.type === 'keyResult' && krAttrDateError?.error
									: (defaultKRDashboardDateError.type === 'keyResult' && defaultKRDashboardDateError?.error) || ''
							}
							helperText={
								type === 2 || type === 3
									? krAttrDateError.type === 'keyResult' && krAttrDateError?.helperText
									: (defaultKRDashboardDateError.type === 'keyResult' && defaultKRDashboardDateError?.helperText) || ''
							}
							rows={2}
							label={t('keyResult')}
							InputProps={{ 'aria-label': 'key result', disableUnderline: true }}
							fullWidth
						/>
					</Box>
					<Box className='kr-field-row date-settings'>
						<DatePicker
							id={'kr-contributor-start-date'}
							value={krContributorDetail.startDate}
							handleDateChange={(date: any) => {
								setOpenCalender(false);
								setKRContributorDetail({ ...krContributorDetail, startDate: formatDate(new Date(date)) });
								setKRAttrDateError(defaultKRDateError);
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										startDate: formatDate(new Date(date)),
									});
							}}
							name={''}
							showLabel={false}
							minDate={new Date(keyAttribute?.startDate || keyData?.startDate || new Date())}
							maxDate={new Date(keyAttribute?.dueDate || keyData?.dueDate || new Date())}
							error={
								type === 2 || type === 3
									? krAttrDateError.type === 'Date' && krAttrDateError?.error
									: (defaultKRDashboardDateError.type === 'Date' && defaultKRDashboardDateError?.error) || ''
							}
							helperText={
								type === 2 || type === 3
									? krAttrDateError.type === 'Date' && krAttrDateError?.helperText
									: (defaultKRDashboardDateError.type === 'Date' && defaultKRDashboardDateError?.helperText) || ''
							}
							format='MMM d, yyyy'
							open={openCalender}
							disableToolbar={false}
							durationCycleDetail={durationCycleDetail}
							handleEndOfMonthDateSelection={(details: any) => {
								setOpenCalender(false);
								setKRContributorDetail({
									...krContributorDetail,
									startDate: formatDate(new Date(details.endOfMonthDate)),
								});
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										startDate: formatDate(new Date(details.endOfMonthDate)),
									});
								setKRAttrDateError(defaultKRDateError);
							}}
							module='key-attribute'
						/>
						<DatePicker
							id={'kr-contributor-due-date'}
							value={krContributorDetail.dueDate}
							handleDateChange={(date: any) => {
								setKRContributorDetail({ ...krContributorDetail, dueDate: formatDate(new Date(date)) });
								setOpenCalender(false);
								setKRAttrDateError(defaultKRDateError);
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										dueDate: formatDate(new Date(date)),
									});
							}}
							name={''}
							showLabel={true}
							minDate={new Date(keyAttribute?.startDate || keyData?.startDate || new Date())}
							maxDate={new Date(keyAttribute?.dueDate || keyData?.dueDate || new Date())}
							error={''}
							helperText={''}
							format='MMM d, yyyy'
							open={openCalender}
							disableToolbar={false}
							durationCycleDetail={durationCycleDetail}
							handleEndOfMonthDateSelection={(details: any) => {
								setKRContributorDetail({
									...krContributorDetail,
									dueDate: formatDate(new Date(details.endOfMonthDate)),
								});
								setOpenCalender(false);
								setKRAttrDateError(defaultKRDateError);
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										dueDate: formatDate(new Date(details.endOfMonthDate)),
									});
							}}
							module='key-attribute'
						/>
					</Box>
					<Box className='kr-field-row kr-measure-unit'>
						<FormLabel component='legend'>{t('manageProgress')}</FormLabel>
						<Box display='flex'>
							<OKRButton
								className={`measure-btn active`}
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
								text={selectedMetric.description}
								disabled={true}
							/>
							{selectedMetric.name === 'NoUnits' || selectedMetric.name === 'Boolean' ? (
								<></>
							) : (
								<Box className='kr-metrics-fileds'>
									<Box display='flex'>
										<TextField
											//disabled={krContributorDetail?.isAddedNew ? false : true}
											value={krContributorDetail.startValue || ''}
											className='current-value'
											label={t('current')}
											placeholder={keyData.currencyId === 1 ? '0' : '0'}
											fullWidth
											error={
												type === 2 || type === 3
													? krAttrDateError.type === 'startValue' && krAttrDateError?.error
													: (defaultKRDashboardDateError.type === 'startValue' && defaultKRDashboardDateError?.error) ||
													  ''
											}
											helperText={
												type === 2 || type === 3
													? krAttrDateError.type === 'startValue' && krAttrDateError?.helperText
													: (defaultKRDashboardDateError.type === 'startValue' &&
															defaultKRDashboardDateError?.helperText) ||
													  ''
											}
											onChange={(event: any) => {
												// event.preventDefault();
												// event.stopPropagation();

												const { value } = event?.target;
												setKRContributorDetail({ ...krContributorDetail, startValue: value });
												type === 1 &&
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
											//disabled={krContributorDetail?.isAddedNew ? false : true}
											value={krContributorDetail.targetValue || ''}
											className='target-value'
											label={t('target')}
											placeholder={keyData.currencyId === 1 ? '0' : '0'}
											fullWidth
											error={
												type === 2 || type === 3
													? krAttrDateError.type === 'targetValue' && krAttrDateError?.error
													: (defaultKRDashboardDateError.type === 'targetValue' &&
															defaultKRDashboardDateError?.error) ||
													  ''
											}
											helperText={
												type === 2 || type === 3
													? krAttrDateError.type === 'targetValue' && krAttrDateError?.helperText
													: (defaultKRDashboardDateError.type === 'targetValue' &&
															defaultKRDashboardDateError?.helperText) ||
													  ''
											}
											onChange={(event: any) => {
												// event.preventDefault();
												// event.stopPropagation();
												const { value } = event?.target;
												setKRContributorDetail({ ...krContributorDetail, targetValue: value });
												setKRAttrDateError(defaultKRDateError);
												type === 1 &&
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
					<Box className='kr-field-row' display='flex' alignItems='center' justifyContent='space-between'>
						<TextField
							className='kr-text-field'
							value={krContributorDetail?.krAssignerMessage}
							onChange={(event: any) => {
								const { value } = event.target;
								setKRContributorDetail({ ...krContributorDetail, krAssignerMessage: value });
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										krAssignerMessage: value,
									});
							}}
							multiline
							rows={2}
							label={t('addMessage')}
							InputProps={{ 'aria-label': t('addMessage'), disableUnderline: true }}
						/>
					</Box>

					{type === 3 && !isWithParentObjective && (
						<Box className='kr-field-row add-objective-dropdown'>
							<FormLabel component='legend'>{t('exitingObjective')}</FormLabel>
							<List
								component='ul'
								aria-label='Device settings'
								className='add-objective-select'
								onClick={handleClickListItem}
							>
								{selectedGoalData === null ? (
									<ListItem className='choose-txt'>
										<Typography variant='body1'>{'Choose an Objective to add this Key Result...'}</Typography>
									</ListItem>
								) : (
									<ListItem aria-haspopup='true' className='add-objective-select-list'>
										<Box className='kr-add-objective-left'>
											<Box className='obj-head-title'>
												<Typography variant='h4'>{selectedGoalData?.objectiveName || ''}</Typography>
											</Box>
											<Box className='kr-short-info'>
												<OKRButton
													className='btn-grey-border'
													text={`${
														selectedGoalData.myGoalsDetails ? selectedGoalData.myGoalsDetails.length : ''
													} Key Result`}
												/>
												<Typography variant='body2'>
													{getMonthDate(selectedGoalData.dueDate)}, Cycle: {selectedGoalData.dueCycle}
												</Typography>
											</Box>
										</Box>
										<Box className='kr-add-objective-right'>
											<ListItemAvatar>
												<UserAvatarGroup
													contributorDetails={
														selectedGoalData.contributors && selectedGoalData.contributors.length
															? selectedGoalData.contributors.filter(
																	(item: any) => item.krStatusId === Enums.KR_STATUS_ACCEPTED
															  )
															: []
													}
													avatarClassName='contributor-people-img'
													isButtonVisible={false}
													isButtonDisable={true}
													avatarGroupClassName='contributor-user-avatar'
													loginUserAvatar={selectedGoalData}
													max={3}
												/>
											</ListItemAvatar>
										</Box>
									</ListItem>
								)}
							</List>
							<Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
								<MenuItem className='kr-add-objective kr-add-existing-objective'>
									<MenuList className='kr-add-objective-wrap-list'>
										{goalList && goalList.length > 0 ? (
											goalList.map((item: any, index: any) => (
												<MenuItem
													className=''
													key={item}
													selected={item?.goalObjectiveId === selectedGoalData?.goalObjectiveId}
													onClick={(event: any) => handleMenuItemClick(event, item)}
												>
													<Box className='kr-add-objective-left'>
														<Box className='obj-head-title'>
															<Typography variant='h4'>{item.objectiveName}</Typography>
														</Box>
														<Box className='kr-short-info'>
															<OKRButton
																className='btn-grey-border'
																text={`${item.myGoalsDetails ? item.myGoalsDetails.length : ''} ${t('keyResult')}`}
															/>
															<Typography variant='body2'>
																{getMonthDate(item.dueDate)}, Cycle: {item.dueCycle}
															</Typography>
														</Box>
													</Box>
													<Box className='kr-add-objective-right'>
														<ListItemAvatar>
															<UserAvatarGroup
																contributorDetails={item.contributors}
																avatarClassName='contributor-people-img'
																isButtonVisible={false}
																isButtonDisable={true}
																avatarGroupClassName='contributor-user-avatar'
																loginUserAvatar={item}
																max={3}
															/>
														</ListItemAvatar>
													</Box>
												</MenuItem>
											))
										) : (
											<MenuItem className='' onClick={(event: any) => setAnchorEl(null)}>
												{t('NoObjCreated')}
											</MenuItem>
										)}
									</MenuList>
								</MenuItem>
							</Menu>
							<Typography variant='body1' className='add-objective-short-des'>
								{t('leaveItAsIs')}
							</Typography>
						</Box>
					)}
				</form>
				{type === 2 && (
					<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
						{showBackButton === true && (
							<Button
								className='backBtn'
								onClick={() => {
									handleBack(0);
								}}
							>
								{<KeyboardBackspaceIcon />}
								{t('back')}
							</Button>
						)}
						<OKRButton className='button-blue-text' text={t('cancelBtn')} handleClick={onHandleCancelClick} />
						<OKRButton
							disabled={false}
							className='button-blue-filled'
							text={t('saveBtn')}
							handleClick={onHandleSaveClick}
						/>
					</Box>
				)}
			</Box>
		);
	};
	return (
		<Fragment>
			{type === 1 || type === 3 ? (
				<Fragment>
					<Box className='okr-drawer-content'>
						<Box className='okr-drawer-content-inner'>{getBecomeAContributor()}</Box>
					</Box>
					{type === 3 && (
						<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
							<OKRButton className='button-blue-text' text={t('cancelBtn')} handleClick={onHandleCancelClick} />
							<OKRButton
								disabled={false}
								className='button-blue-filled'
								text={t('saveBtn')}
								handleClick={onHandleSaveClick}
							/>
						</Box>
					)}
				</Fragment>
			) : (
				<Box className='okr-drawer-content'>{getBecomeAContributor()}</Box>
			)}
		</Fragment>
	);
};
