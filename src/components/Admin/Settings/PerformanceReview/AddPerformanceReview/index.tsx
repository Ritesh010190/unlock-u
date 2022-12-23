import React, { Fragment, useEffect, useState } from 'react';
import { Box, Link, Typography } from '@material-ui/core';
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
import {
	checkSupportPermissionType,
	formatDate,
	formatFeedbackDate,
	sortArrayOnDate,
} from '../../../../../config/utils';
import { useDispatch, useSelector } from 'react-redux';
import {
	cycleDateOverlap,
	performanceCycleCycle,
	performanceRoleAssigned,
	performanceRoleAssignedForCodeValue,
} from '../../../../../action/adminSettings';
import { getLocalStorageItem } from '../../../../../services/StorageService';
import { supportModuleAlign } from '../../../AdminConstant';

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
	} = props;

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
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};
	const [isDraftCreated, setIsDraftCreated] = useState<boolean>(false);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [completeByDate, setCompleteBy] = useState<any>(null);
	const [performanceFormData, setPerformanceFormData] = useState<any>({});
	const [performanceReviewError, setPerformanceReviewError] = useState<any>(staticErrorObj);
	const [cycleDurationError, setCycleDurationError] = useState<any>(staticErrorObj);
	const [completeByError, setCompleteByError] = useState<any>(staticErrorObj);
	const [totalValueCount, setTotalValueCount] = useState<number>(0);
	const [minDateValue, setMinDateValue] = useState<any>(null);

	useEffect(() => {
		dispatch(performanceRoleAssigned(`ratingFormType=1`));
		dispatch(performanceRoleAssignedForCodeValue(`ratingFormType=2`));
		getPerformanceReviewCycle();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		if (type === 'Add') {
			setPerformanceFormData({
				performanceReviewName: '',
				excludedUsersList: [],
				excludedEmployeeId: [],
				isOneToOneReview: true,
				isOkrProgressPercentage: true,
				okrProgressPercentage: 0,
				isSelfRatingPercentage: true,
				selfRatingPercentage: 0,
				isManagerRatingPercentage: true,
				managerRatingPercentage: 0,
			});
			setIsDraftCreated(false);
		} else if (type === 'Clone') {
			performanceCycleExcludeEmployeeListDetails(editableDetails);
			setIsDraftCreated(false);
		} else if (type === 'Edit') {
			performanceCycleExcludeEmployeeListDetails(editableDetails);
			setIsDraftCreated(true);
		} else if (type === 'View') {
			performanceCycleExcludeEmployeeListDetails(editableDetails);
			setIsDraftCreated(true);
		}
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

	const getPerformanceReviewCycle = async () => {
		const minDefaultDateValue = new Date();
		minDefaultDateValue.setMonth(minDefaultDateValue.getMonth() - 12);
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
	};

	const performanceCycleExcludeEmployeeListDetails = async (cycleDetails: any) => {
		// console.log('performanceCycleExcludeEmployeeListDetails ===> ', cycleDetails);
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
		setSelectedDateRange(
			cycleDetails?.startDate && cycleDetails?.endDate
				? moment().range(new Date(cycleDetails?.startDate), new Date(cycleDetails?.endDate))
				: null
		);
		setCompleteBy(cycleDetails?.reviewDate ? moment(new Date(cycleDetails?.reviewDate)) : null);
	};
	const handleDateOverlapCheck = async (range: any, start: any, end: any) => {
		if (range && start && end) {
			setLoader(true);
			const queryParams = `startDate=${formatDate(start)}&endDate=${formatDate(end)}`; // 12-02-2222 12-02-2222
			const response: any = await dispatch(cycleDateOverlap(queryParams));
			if (response) {
				if (response?.data && response?.data?.status === 200) {
					const { entity, isSuccess } = response?.data || {};
					if (entity && isSuccess) {
						range && setSelectedDateRange(range);
						setCompleteBy(null);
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
	const validateForm = () => {
		if (!performanceFormData?.performanceReviewName) {
			setPerformanceReviewError({
				error: 'Please enter Performance Review name',
				helperText: 'Please enter Performance Review name',
				type: 'performanceReviewName',
			});

			return false;
		}
		if (!selectedDateRange) {
			setCycleDurationError({
				error: 'Please enter Cycle Duration Date',
				helperText: 'Please enter Cycle Duration Date',
				type: 'startDate',
			});

			return false;
		}
		if (!completeByDate) {
			setCompleteByError({
				error: 'Please enter Complete By Date',
				helperText: 'Please enter Complete By Date',
				type: 'reviewDate',
			});

			return false;
		} else {
			return true;
		}
	};
	const submitPerformanceReviewCreateRequest = async (statusType: number) => {
		if (validateForm() && totalValueCount === 100) {
			setLoader(true);
			setCycleDurationError({
				error: '',
				helperText: '',
				type: '',
			});
			setCompleteByError({
				error: '',
				helperText: '',
				type: '',
			});
			const startDate = selectedDateRange?.start?._d || new Date();
			const endDate = selectedDateRange?.end?._d || new Date();
			const reviewDate = completeByDate?._d || new Date();
			const requestPayload: any = {
				name: performanceFormData?.performanceReviewName ? performanceFormData.performanceReviewName.trim() : '',
				startDate: formatFeedbackDate(startDate),
				endDate: formatFeedbackDate(endDate),
				reviewDate: formatFeedbackDate(reviewDate),
				isOneToOneReview: performanceFormData?.isOneToOneReview || false,
				isOkrProgressPercentage: performanceFormData?.isOkrProgressPercentage || false,
				okrProgressPercentage: parseFloat(performanceFormData?.okrProgressPercentage) || 0,
				isSelfRatingPercentage: performanceFormData?.isSelfRatingPercentage || false,
				selfRatingPercentage: parseFloat(performanceFormData?.selfRatingPercentage) || 0,
				managerRatingPercentage: parseFloat(performanceFormData?.managerRatingPercentage) || 0,
				ratingFormType: 1,
				performanceRoleLinkedFormRequest: [],
				excludedEmployeeId: performanceFormData?.excludedEmployeeId,
			};
			if (type === 'Edit' && editableDetails) {
				requestPayload.status = statusType;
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
			setPerformanceFormData({ ...performanceFormData, [name]: checked });
		} else if (name === 'isOkrProgressPercentage') {
			setPerformanceFormData({
				...performanceFormData,
				[name]: checked,
				okrProgressPercentage: checked ? performanceFormData?.okrProgressPercentage : 0,
			});
		} else if (name === 'isSelfRatingPercentage') {
			setPerformanceFormData({
				...performanceFormData,
				[name]: checked,
				selfRatingPercentage: checked ? performanceFormData?.selfRatingPercentage : 0,
			});
		} else if (
			name === 'okrProgressPercentage' ||
			name === 'selfRatingPercentage' ||
			name === 'managerRatingPercentage'
		) {
			if (value === '' || regexp.test(value)) {
				setPerformanceFormData({ ...performanceFormData, [name]: value });
			}
		}
		// else if (name === 'isManagerRatingPercentage') {
		// 	setPerformanceFormData({ ...performanceFormData, [name]: checked });
		// }
		else {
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

	return (
		<Box className='add-perform-review'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn' onClick={handleBackButtonClick}>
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
				<CompetencyRatingSettings
					{...props}
					performanceFormData={performanceFormData}
					setPerformanceFormData={setPerformanceFormData}
					handlePerformanceReviewValueChange={handlePerformanceReviewValueChange}
					performanceReviewRoleList={performanceReviewRoleList}
					performanceReviewRoleError={performanceReviewRoleError}
					performanceReviewCoreValueList={performanceReviewCoreValueList}
					performanceReviewCoreValueError={performanceReviewCoreValueError}
				/>
			</Box>
			<Box className='add-perform-action'>
				<OKRButton
					disabled={!isDraftCreated || loader}
					icon={<DeleteIcon />}
					handleClick={deletePerformance}
					className={'btn-link'}
					id={'btn-delete'}
					text={t('delete')}
				/>
				<Box>
					<OKRButton
						icon={<DraftIcon />}
						disabled={type === 'View' || loader ? true : false}
						handleClick={savePerformanceAsDraft}
						className={'btn-link'}
						id={'btn-save-draft'}
						text={t('saveDraft')}
					/>
					<OKRButton
						disabled={!isDraftCreated || type === 'View' || loader ? true : false}
						handleClick={savePerformanceAsPublish}
						className={'btn-primary'}
						id={'btn-publish'}
						text={t('publishLabel')}
					/>
				</Box>
			</Box>
		</Box>
	);
};
