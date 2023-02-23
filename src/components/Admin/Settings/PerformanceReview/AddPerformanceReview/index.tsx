import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormControlLabel, Link, Switch, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import { useSnackbar } from 'notistack';
import { BackArrow } from '../../../../../config/svg/GlobalSvg';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { GeneralSettings } from './GeneralSettings';
import { PerformanceInputStream } from './PerformanceInputsStream';
import { OKRButton } from '../../../../Common/OKRButton';
import { TemplateIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CompetencyRatingSettings } from './CompetencyRatingSettings';
import { DeleteIcon, DraftIcon } from '../../../../../config/svg/CommonSvg';
import { InformationMessage } from '../../../CommonComponent/InformationMessage';
import { checkSupportPermissionType, formatDate, formatFeedbackDate } from '../../../../../config/utils';
import { useDispatch, useSelector } from 'react-redux';
import {
	cycleDateOverlap,
	performanceCycleExcludeEmployeeList,
	performanceRoleAssigned,
	performanceRoleAssignedForCodeValue,
} from '../../../../../action/adminSettings';
import { getLocalStorageItem } from '../../../../../services/StorageService';
import { supportModuleAlign } from '../../../AdminConstant';
import { Enums } from '../../../../../config/enums';
import AlertDialog from '../../../../Common/Dialog';
import { CancelIcon } from '../../../../../config/svg/Action';

export const AddPerformanceReview: React.FC<any> = (props: any) => {
	const {
		type,
		editableDetails,
		handleManageReviewForm,
		handlePerformanceReviewForm,
		handleBackButtonClick,
		handleDeletePerformanceReviewForm,
		setLoader,
		loader,
		selectedTemplateDetails,
		selectedCoreValueTemplateDetails,
		performanceReviewList,
		setIsPerformanceFormEdited,
		isPerformanceFormEdited,
		refObject,
	} = props;

	const { competencyRatingSettingTabValue } = useSelector((state: any) => state?.adminSettingReducer);
	const moment = extendMoment(Moment);
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const {
		performanceReviewRoleList,
		performanceReviewRoleError,
		performanceReviewCoreValueList,
		performanceReviewCoreValueError,
	} = useSelector((state: any) => state?.adminSettingReducer);

	const staticErrorObj = {
		error: '',
		helperText: '',
		type: '',
	};
	const staticPerformDataObj = {
		performanceReviewName: '',
		excludedUsersList: [],
		excludedEmployeeId: [],
		isOneToOneReview: true,
		isOkrProgressPercentage: true,
		okrProgressPercentage: 33.33,
		isSelfRatingPercentage: true,
		selfRatingPercentage: 33.33,
		isManagerRatingPercentage: true,
		managerRatingPercentage: 33.33,
	};
	const staticData = {
		selectedUser: [],
		raisedForId: [],
	};

	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};
	const [isDraftCreated, setIsDraftCreated] = useState<boolean>(false);
	const [isFormFilled, setIsFormFilled] = useState<boolean>(false);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [completeByDate, setCompleteBy] = useState<any>(null);
	const [performanceFormData, setPerformanceFormData] = useState<any>(null);
	const [performanceReviewError, setPerformanceReviewError] = useState<any>(staticErrorObj);
	const [cycleDurationError, setCycleDurationError] = useState<any>(staticErrorObj);
	const [completeByError, setCompleteByError] = useState<any>(staticErrorObj);
	const [totalValueCount, setTotalValueCount] = useState<number>(0);
	const [minDateValue, setMinDateValue] = useState<any>(null);
	const [completeByMinDateValue, setCompleteByMinDateValue] = useState<any>(new Date());
	const [competencyRatingFormError, setCompetencyRatingFormError] = useState<any>(staticErrorObj);
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '', details: '' });
	const [excludedUseList, setExcludedUseList] = useState<any>(staticData);

	useEffect(() => {
		dispatch(performanceRoleAssigned(`ratingFormType=1`));
		dispatch(performanceRoleAssignedForCodeValue(`ratingFormType=2`));
		getPerformanceReviewCycle();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		if (type === 'Add') {
			setSelectedDateRange(null);
			setCompleteBy(null);
			performanceCycleExcludeEmployeeListDetailsForAdd(type);
		} else if (type === 'Clone') {
			performanceCycleExcludeEmployeeListDetails(editableDetails);
			setIsDraftCreated(false);
			// setIsFormFilled(true);
		} else if (type === 'Edit') {
			performanceCycleExcludeEmployeeListDetails(editableDetails);
			// setIsFormFilled(true);
			setIsDraftCreated(true);
		} else if (type === 'View') {
			performanceCycleExcludeEmployeeListDetails(editableDetails);
			setIsDraftCreated(true);
		}
		// console.log('useEffect ==> setIsPerformanceFormEdited ===> ');
		setIsPerformanceFormEdited(false);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [type]);

	useEffect(() => {
		let totalValue = 0;
		if (checkSupportPermissionType(supportModuleAlign)) {
			if (performanceFormData?.isOkrProgressPercentage) {
				totalValue = totalValue + parseFloat(performanceFormData?.okrProgressPercentage);
			}
		}
		if (performanceFormData?.isSelfRatingPercentage) {
			totalValue = totalValue + parseFloat(performanceFormData?.selfRatingPercentage);
		}
		if (performanceFormData?.isManagerRatingPercentage) {
			totalValue = totalValue + parseFloat(performanceFormData?.managerRatingPercentage);
		}
		totalValue = Math.round(totalValue);
		setTotalValueCount(totalValue);
	}, [performanceFormData]);

	useEffect(() => {
		const isPublish = checkIsPublishEnableOrNot();
		const onGoingRec =
			performanceReviewList && performanceReviewList.length > 0
				? performanceReviewList.find((item: any) => item.status === Enums.TWO)
				: null;
		const reviewDate = onGoingRec?.reviewDate || new Date(); // '2022-12-26T00:00:00';
		const diff = onGoingRec?.reviewDate
			? moment(new Date(formatDate(reviewDate))).diff(new Date(formatDate(new Date()))) >= 0
			: false;
		if (type === 'Edit' && editableDetails?.status === Enums.TWO) {
			setIsFormFilled(true);
		} else {
			setIsFormFilled(isPublish && diff === false ? true : false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [
		performanceFormData,
		selectedDateRange,
		completeByDate,
		selectedTemplateDetails,
		selectedCoreValueTemplateDetails,
		competencyRatingSettingTabValue,
		performanceReviewRoleList,
		performanceReviewCoreValueList,
	]);

	const performanceCycleExcludeEmployeeListDetailsForAdd = async (type: string) => {
		try {
			setLoader(true);
			// const onGoingRec =
			// 	performanceReviewList && performanceReviewList.length > 0
			// 		? performanceReviewList.find((item: any) => item.status === Enums.TWO)
			// 		: null;
			const requestPayload = {
				performanceCycleId: 0,
				isExcludedFromCycle: true,
				pageIndex: 1,
				pageSize: 9999999,
				sortingText: '',
				order: 'asc',
				finder: '',
			};
			const response: any = await dispatch(performanceCycleExcludeEmployeeList(requestPayload));
			if (response) {
				if (response?.data && response?.data?.status === 200) {
					const { records } = response?.data?.entity || {};

					setLoader(false);
					setPerformanceFormData({
						...staticPerformDataObj,
						excludedUsersList: records || [],
						excludedEmployeeId: records && records.length > 0 ? records.map((item: any) => item.employeeId) : [],
					});
					setExcludedUseList({
						selectedUser: records || [],
						raisedForId: records && records.length > 0 ? records.map((item: any) => item.employeeId) : [],
					});
					setIsDraftCreated(false);
				} else {
					setLoader(false);
					setPerformanceFormData({ ...staticPerformDataObj, excludedUsersList: [], excludedEmployeeId: [] });
					setExcludedUseList(staticData);
					setIsDraftCreated(false);
				}
			} else {
				setLoader(false);
				setPerformanceFormData({ ...staticPerformDataObj, excludedUsersList: [], excludedEmployeeId: [] });
				setExcludedUseList(staticData);
				setIsDraftCreated(false);
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};

	const handleRatingInputStreamsCheckClick = (e: any, name: any, checked: any) => {
		e.preventDefault();
		if (type === 'Add' || type === 'Clone' || (type === 'Edit' && editableDetails?.status === Enums.ONE)) {
			const totalValue = 100;
			let count = 0;
			let updatedData = { ...performanceFormData, [name]: checked };
			if (checkSupportPermissionType(supportModuleAlign)) {
				if (updatedData?.isOkrProgressPercentage) {
					count = count + 1;
				}
			}
			if (updatedData?.isSelfRatingPercentage) {
				count = count + 1;
			}
			if (updatedData?.isManagerRatingPercentage) {
				count = count + 1;
			}
			if (count !== 0) {
				if (count === 3) {
					updatedData.okrProgressPercentage = 33.33;
					updatedData.selfRatingPercentage = 33.33;
					updatedData.managerRatingPercentage = 33.33;
				} else {
					const values = totalValue / count;
					if (updatedData?.isOkrProgressPercentage) {
						updatedData.okrProgressPercentage = values;
					} else {
						updatedData.okrProgressPercentage = 0;
					}
					if (updatedData?.isSelfRatingPercentage) {
						updatedData.selfRatingPercentage = values;
					} else {
						updatedData.selfRatingPercentage = 0;
					}

					updatedData.managerRatingPercentage = values;
				}
			}

			setPerformanceFormData({ ...updatedData });
		}
	};

	const checkIsPublishEnableOrNot = () => {
		let isPublish = false;
		if (performanceFormData?.performanceReviewName && performanceFormData?.managerRatingPercentage) {
			if (performanceFormData?.isOkrProgressPercentage) {
				if (performanceFormData?.okrProgressPercentage) {
					isPublish = true;
				} else {
					isPublish = false;
				}
			} else {
				isPublish = true;
			}

			if (performanceFormData?.isSelfRatingPercentage) {
				if (performanceFormData?.selfRatingPercentage) {
					isPublish = true;
				} else {
					isPublish = false;
				}
			} else {
				isPublish = true;
			}
		} else {
			isPublish = false;
		}
		// ====================================
		if (selectedDateRange) {
			isPublish = true;
		} else {
			isPublish = false;
		}
		// ====================================
		if (completeByDate) {
			isPublish = true;
		} else {
			isPublish = false;
		}
		// ====================================
		if (
			competencyRatingSettingTabValue === 0 &&
			selectedTemplateDetails?.map((item: any) => item?.ratingFormDetails).filter((item: any) => item).length ===
				performanceReviewRoleList?.entityList?.length
		) {
			isPublish = true;
		} else if (
			competencyRatingSettingTabValue === 1 &&
			selectedCoreValueTemplateDetails?.map((item: any) => item?.ratingFormDetails).filter((item: any) => item)
				.length === performanceReviewCoreValueList?.entityList?.length
		) {
			isPublish = true;
		} else {
			isPublish = false;
		}
		return isPublish;
	};

	const getPerformanceReviewCycle = async () => {
		const minDefaultDateValue = new Date();
		minDefaultDateValue.setMonth(minDefaultDateValue.getMonth() - 18);
		setMinDateValue(minDefaultDateValue);
		/*
		try {
			const response: any = await dispatch(performanceCycleCycle());
			if (response && response?.data && response?.data?.status === 200) {
				const { entityList } = response?.data;
				if (entityList && entityList.length) {
					const sortedList = sortArrayOnDate(entityList, 'startDate');
					if (sortedList && sortedList.length > 0) {
						const nextDay = sortedList[0].startDate ? new Date(sortedList[0].startDate) : new Date(minDefaultDateValue);
						nextDay.setDate(nextDay.getDate() + 1);
						setMinDateValue(nextDay);
					} else {
						setMinDateValue(minDefaultDateValue);
					}
				} else {
					setMinDateValue(minDefaultDateValue);
				}
			} else {
				setMinDateValue(minDefaultDateValue);
			}
		} catch (error) {
			setMinDateValue(minDefaultDateValue);
		}
		*/
	};

	const performanceCycleExcludeEmployeeListDetails = async (cycleDetails: any) => {
		setPerformanceFormData({
			performanceReviewName: cycleDetails?.name || '',
			excludedUsersList: cycleDetails?.excludedUsersList || [],
			excludedEmployeeId: cycleDetails?.excludedEmployeeId || [],
			isOneToOneReview: cycleDetails?.isOneToOneReview || false,
			isOkrProgressPercentage: checkSupportPermissionType(supportModuleAlign)
				? cycleDetails?.isOkrProgressPercentage || false
				: false,
			okrProgressPercentage: checkSupportPermissionType(supportModuleAlign)
				? cycleDetails?.okrProgressPercentage || 0
				: 0,
			isSelfRatingPercentage: cycleDetails?.isSelfRatingPercentage || false,
			selfRatingPercentage: cycleDetails?.selfRatingPercentage || 0,
			isManagerRatingPercentage: true,
			managerRatingPercentage: cycleDetails?.managerRatingPercentage || 100,
		});
		setExcludedUseList({
			selectedUser: cycleDetails?.excludedUsersList || [],
			raisedForId: cycleDetails?.excludedEmployeeId || [],
		});
		setSelectedDateRange(
			cycleDetails?.startDate && cycleDetails?.endDate
				? moment().range(new Date(cycleDetails?.startDate), new Date(cycleDetails?.endDate))
				: null
		);
		setCompleteBy(cycleDetails?.reviewDate ? moment(new Date(cycleDetails?.reviewDate)) : null);
		const diff = moment(new Date(formatDate(cycleDetails?.endDate))).diff(new Date(formatDate(new Date()))) >= 0;
		if (diff) {
			setCompleteByMinDateValue(new Date(cycleDetails?.endDate));
		} else {
			setCompleteByMinDateValue(new Date());
		}
	};
	const handleDateOverlapCheck = async (range: any, start: any, end: any) => {
		if (range && start && end) {
			setLoader(true);
			setCycleDurationError(staticErrorObj);
			const diff = moment(new Date(formatDate(end))).diff(new Date(formatDate(new Date()))) >= 0;

			const queryParams = `startDate=${formatDate(start)}&endDate=${formatDate(end)}&performanceCycleId=${
				editableDetails?.performanceCycleId || 0
			}`;
			const response: any = await dispatch(cycleDateOverlap(queryParams));
			if (response) {
				if (response?.data && response?.data?.status === 200) {
					const { entity, isSuccess } = response?.data || {};
					if (entity && isSuccess) {
						range && setSelectedDateRange(range);
						setCompleteBy(null);
						if (diff) {
							setCompleteByMinDateValue(new Date(end));
						} else {
							setCompleteByMinDateValue(new Date());
						}
						setIsPerformanceFormEdited(true);
					} else {
						const { messageList } = response.data;
						const keys = Object.keys(messageList);
						const messages = keys.map((item) => messageList[item]);
						enqueueSnackbar(messages || 'Error occurred while fetching detail', {
							variant: 'error',
							autoHideDuration: 3000,
						});
					}
				} else {
					const { messageList } = response.data;
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages || 'Error occurred while fetching detail', {
						variant: 'error',
						autoHideDuration: 3000,
					});
					// setCycleDurationError({
					// 	error: 'Please enter Cycle Duration Date',
					// 	helperText: 'Please enter Cycle Duration Date',
					// 	type: 'startDate',
					// });
				}
			} else {
				enqueueSnackbar('Error occurred while fetching detail', {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
			setLoader(false);
		}
	};
	const validateForm = (statusType: number) => {
		if (!performanceFormData?.performanceReviewName) {
			setPerformanceReviewError({
				error: 'Please enter Performance Review name',
				helperText: 'Please enter Performance Review name',
				type: 'performanceReviewName',
			});

			return false;
		}
		// statusType !== 1 &&
		if (!selectedDateRange) {
			setCycleDurationError({
				error: 'Please enter Cycle Duration Date',
				helperText: 'Please enter Cycle Duration Date',
				type: 'startDate',
			});

			return false;
		}
		// statusType !== 1 &&
		if (!completeByDate) {
			setCompleteByError({
				error: 'Please enter Complete By Date',
				helperText: 'Please enter Complete By Date',
				type: 'reviewDate',
			});

			return false;
		}

		// if (statusType !== 1 && totalValueCount !== 100) {
		// 	return false;
		// }

		if (
			statusType !== 1 &&
			competencyRatingSettingTabValue === 0 &&
			selectedTemplateDetails.length !== performanceReviewRoleList?.entityList?.length
		) {
			setCompetencyRatingFormError({
				error: 'Please select rating form for all the roles listed',
				helperText: 'Please select rating form for all the roles listed',
				type: 'ratingForm',
			});
			return false;
		}

		if (
			statusType !== 1 &&
			competencyRatingSettingTabValue === 1 &&
			selectedCoreValueTemplateDetails.length !== performanceReviewCoreValueList?.entityList?.length
		) {
			setCompetencyRatingFormError({
				error: 'Please select rating form for all the roles listed',
				helperText: 'Please select rating form for all the roles listed',
				type: 'ratingForm',
			});
			return false;
		} else {
			return true;
		}
	};
	const submitPerformanceReviewCreateRequest = async (statusType: number) => {
		if (validateForm(statusType) && totalValueCount === 100) {
			setLoader(true);
			setCycleDurationError(staticErrorObj);
			setCompleteByError(staticErrorObj);
			setCompetencyRatingFormError(staticErrorObj);

			const startDate = selectedDateRange?.start?._d || '';
			const endDate = selectedDateRange?.end?._d || '';
			const reviewDate = completeByDate?._d || '';
			const requestPayload: any = {
				name: performanceFormData?.performanceReviewName ? performanceFormData.performanceReviewName.trim() : '',
				startDate: startDate ? formatFeedbackDate(startDate) : '',
				endDate: endDate ? formatFeedbackDate(endDate) : '',
				reviewDate: reviewDate ? formatFeedbackDate(reviewDate) : '',
				isOneToOneReview: performanceFormData?.isOneToOneReview || false,
				isOkrProgressPercentage: performanceFormData?.isOkrProgressPercentage || false,
				okrProgressPercentage: parseFloat(performanceFormData?.okrProgressPercentage) || 0,
				isSelfRatingPercentage: performanceFormData?.isSelfRatingPercentage || false,
				selfRatingPercentage: parseFloat(performanceFormData?.selfRatingPercentage) || 0,
				managerRatingPercentage: parseFloat(performanceFormData?.managerRatingPercentage) || 0,
				ratingFormType: 1,
				performanceRoleLinkedFormRequest: [],
				excludedEmployeeId: performanceFormData?.excludedEmployeeId,
				status: statusType,
			};
			if (type === 'Edit' && editableDetails) {
				requestPayload.performanceCycleId = editableDetails?.performanceCycleId || 0;
			}

			handlePerformanceReviewForm(requestPayload, type);
		}
	};
	const handlePerformanceReviewValueChange = (event: any) => {
		const { value, name, checked } = event?.target;
		const regexp = /^[0-9\\.b]+$/;

		if (name === 'performanceReviewName' && value) {
			setPerformanceReviewError({
				error: '',
				helperText: '',
				type: '',
			});
		}

		if (name === 'isOneToOneReview') {
			setIsPerformanceFormEdited(true);
			setPerformanceFormData({ ...performanceFormData, [name]: checked });
		} else if (name === 'isOkrProgressPercentage') {
			// setPerformanceFormData({
			// 	...performanceFormData,
			// 	[name]: checked,
			// 	// okrProgressPercentage: checked ? performanceFormData?.okrProgressPercentage : 0,
			// });
			setIsPerformanceFormEdited(true);
			handleRatingInputStreamsCheckClick(event, name, checked);
		} else if (name === 'isSelfRatingPercentage') {
			// setPerformanceFormData({
			// 	...performanceFormData,
			// 	[name]: checked,
			// 	// selfRatingPercentage: checked ? performanceFormData?.selfRatingPercentage : 0,
			// });
			setIsPerformanceFormEdited(true);
			handleRatingInputStreamsCheckClick(event, name, checked);
		} else if (
			name === 'okrProgressPercentage' ||
			name === 'selfRatingPercentage' ||
			name === 'managerRatingPercentage'
		) {
			if (value === '' || regexp.test(value)) {
				setIsPerformanceFormEdited(true);
				setPerformanceFormData({ ...performanceFormData, [name]: value });
			}
		}
		// else if (name === 'isManagerRatingPercentage') {
		// 	setPerformanceFormData({ ...performanceFormData, [name]: checked });
		// }
		else {
			setIsPerformanceFormEdited(true);
			setPerformanceFormData({ ...performanceFormData, [name]: value });
		}
	};
	const savePerformanceAsDraft = (e: any) => {
		!loader && submitPerformanceReviewCreateRequest(1);
	};
	const savePerformanceAsPublish = (e: any) => {
		!loader && submitPerformanceReviewCreateRequest(2);
	};
	const deletePerformance = (e: any) => {
		!loader && handleDeletePerformanceReviewForm(performanceFormData, editableDetails, type);
	};
	const handleBackButtonOnClick = () => {
		// console.log('handleBackButtonOnClick ===>', isPerformanceFormEdited);
		if (isPerformanceFormEdited) {
			setModalProps({ open: true, message: t('taskUnsavedChanges'), details: '' });
		} else {
			setCycleDurationError(staticErrorObj);
			setCompleteByError(staticErrorObj);
			setCompetencyRatingFormError(staticErrorObj);
			setIsPerformanceFormEdited(false);
			handleBackButtonClick();
		}
	};
	const handleCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			setCycleDurationError(staticErrorObj);
			setCompleteByError(staticErrorObj);
			setCompetencyRatingFormError(staticErrorObj);
			setIsPerformanceFormEdited(false);
			handleBackButtonClick();
			setModalProps({ open: false, message: '', details: '' });
		} else {
			setModalProps({ open: false, message: '', details: '' });
		}
	};

	return (
		<>
			<div ref={refObject}>
				{performanceFormData ? (
					<Box className='add-perform-review'>
						<Box className='admin-tabpanel-inner'>
							<Box className='admin-tabpanel-head'>
								<Box className='back-to-main'>
									<Typography variant='body2'>
										<Link id='back-btn' onClick={handleBackButtonOnClick}>
											<BackArrow /> {t('back')}
										</Link>
									</Typography>
								</Box>
								<Typography variant='h2'>
									{type === 'Add'
										? t('addPerformReview')
										: type === 'Edit'
										? t('editPerformReview')
										: type === 'Clone'
										? t('clonePerformReview')
										: t('viewPerformReview')}
								</Typography>
							</Box>
						</Box>
						<Box className='perform-card'>
							<Box className='perform-card-head'>
								<Typography>{t('generalSettings')}</Typography>
							</Box>
							<GeneralSettings
								{...props}
								performanceFormData={performanceFormData}
								setPerformanceFormData={setPerformanceFormData}
								performanceReviewError={performanceReviewError}
								cycleDurationError={cycleDurationError}
								completeByError={completeByError}
								setCompleteByError={setCompleteByError}
								handlePerformanceReviewValueChange={handlePerformanceReviewValueChange}
								selectedDateRange={selectedDateRange}
								setSelectedDateRange={setSelectedDateRange}
								handleDateOverlapCheck={handleDateOverlapCheck}
								completeByDate={completeByDate}
								setCompleteBy={setCompleteBy}
								currentCycleDetails={currentCycleDetails}
								curCycleData={curCycleData}
								minDateValue={minDateValue}
								maxDateValue={maxDateValue}
								completeByMinDateValue={completeByMinDateValue}
								setIsPerformanceFormEdited={setIsPerformanceFormEdited}
								excludedUseList={excludedUseList}
								setExcludedUseList={setExcludedUseList}
							/>
						</Box>
						<Box className={`perform-card perform-input-stream ${totalValueCount === 100 ? '' : 'iserror'}`}>
							<Box className='perform-card-head'>
								<Typography>{t('performanceInputsStream')}</Typography>
							</Box>
							{totalValueCount === 100 ? <></> : <InformationMessage messageText={t('totalPerformance')} icon={true} />}

							<PerformanceInputStream
								{...props}
								performanceFormData={performanceFormData}
								setPerformanceFormData={setPerformanceFormData}
								handlePerformanceReviewValueChange={handlePerformanceReviewValueChange}
							/>
						</Box>
						<Box className={`perform-card perform-input-stream `}>
							<Box className='perform-card-head'>
								<Box>
									<Typography>{t('performVisibilitySettings')}</Typography>
									<Typography variant='subtitle2'>{t('performVisibilitySettingsSubHead')}</Typography>
								</Box>
							</Box>
							<Box className='perform-visibility-settings'>
								<FormControlLabel
									control={<Switch name='isPerformVisibility' />}
									label={t('visibilitySettingsOptionFirst')}
								/>
								<FormControlLabel
									control={<Switch name='isPerformVisibility' />}
									label={t('visibilitySettingsOptionScd')}
								/>
								<FormControlLabel
									control={<Switch name='isPerformVisibility' />}
									label={t('visibilitySettingsOptionThird')}
								/>
								<FormControlLabel
									control={<Switch name='isPerformVisibility' />}
									label={t('visibilitySettingsOptionFourth')}
								/>
							</Box>
						</Box>
						<Box className='perform-card perform-input-stream'>
							<Box className='perform-card-head'>
								<Box>
									<Typography>{t('competencySettings')}</Typography>
									<Typography variant='subtitle2'>{t('competencyDes')}</Typography>
								</Box>

								<OKRButton
									disabled={type === 'View' ? true : false}
									handleClick={handleManageReviewForm}
									className={'btn-link'}
									icon={<TemplateIcon />}
									text={t('mngRatingForm')}
								/>
							</Box>
							{competencyRatingFormError &&
							competencyRatingFormError?.type === 'ratingForm' &&
							competencyRatingFormError?.helperText ? (
								<InformationMessage messageText={competencyRatingFormError?.helperText} icon={true} />
							) : (
								<></>
							)}
							<CompetencyRatingSettings
								{...props}
								performanceFormData={performanceFormData}
								setPerformanceFormData={setPerformanceFormData}
								handlePerformanceReviewValueChange={handlePerformanceReviewValueChange}
								performanceReviewRoleList={performanceReviewRoleList}
								performanceReviewRoleError={performanceReviewRoleError}
								performanceReviewCoreValueList={performanceReviewCoreValueList}
								performanceReviewCoreValueError={performanceReviewCoreValueError}
								competencyRatingFormError={competencyRatingFormError}
							/>
						</Box>
						<Box className='add-perform-action'>
							{type !== 'Edit' ? (
								<OKRButton
									disabled={loader}
									icon={<CancelIcon />}
									handleClick={handleBackButtonOnClick}
									className={'btn-link'}
									id={'btn-delete'}
									text={t('cancelBtn')}
								/>
							) : (
								<OKRButton
									disabled={!isDraftCreated || loader}
									icon={<DeleteIcon />}
									handleClick={deletePerformance}
									className={'btn-link'}
									id={'btn-delete'}
									text={t('delete')}
								/>
							)}
							{type !== 'View' ? (
								type === 'Edit' && editableDetails?.status === Enums.TWO ? (
									<>
										{isFormFilled ? (
											<OKRButton
												disabled={!isFormFilled || loader ? true : false}
												handleClick={savePerformanceAsPublish}
												className={'btn-primary'}
												id={'btn-publish'}
												text={t('saveBtn')}
											/>
										) : (
											<></>
										)}
									</>
								) : (
									<Box>
										<OKRButton
											icon={<DraftIcon />}
											disabled={loader ? true : false}
											handleClick={savePerformanceAsDraft}
											className={'btn-link'}
											id={'btn-save-draft'}
											text={t('saveDraft')}
										/>

										{isFormFilled ? (
											<OKRButton
												disabled={!isFormFilled || loader ? true : false}
												handleClick={savePerformanceAsPublish}
												className={'btn-primary'}
												id={'btn-publish'}
												text={t('publishLabel')}
											/>
										) : (
											<></>
										)}
									</Box>
								)
							) : (
								<></>
							)}
						</Box>
					</Box>
				) : (
					<></>
				)}
			</div>

			{modalProps && modalProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
