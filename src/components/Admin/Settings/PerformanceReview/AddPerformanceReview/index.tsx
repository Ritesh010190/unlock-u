import React, { Fragment, useEffect, useState } from 'react';
import { Box, Link, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../config/svg/GlobalSvg';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { GeneralSettings } from './GeneralSettings';
import { PerformanceInputStream } from './PerformanceInputsStream';
import { OKRButton } from '../../../../Common/OKRButton';
import { InformationIcon, TemplateIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CompetencyRatingSettings } from './CompetencyRatingSettings';
import { DeleteIcon, DraftIcon } from '../../../../../config/svg/CommonSvg';
import { InformationMessage } from '../../../CommonComponent/InformationMessage';
import { formatFeedbackDate } from '../../../../../config/utils';
import { useDispatch, useSelector } from 'react-redux';
import {
	addPerformanceCycle,
	performanceRoleAssigned,
	performanceRoleAssignedForCodeValue,
} from '../../../../../action/adminSettings';
import { getLocalStorageItem } from '../../../../../services/StorageService';

export const AddPerformanceReview: React.FC<any> = (props: any) => {
	const { setSettingDropdownSelected, type, handleManageReviewForm } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const {
		performanceReviewRoleList,
		performanceReviewRoleError,
		performanceReviewCoreValueList,
		performanceReviewCoreValueError,
	} = useSelector((state: any) => state?.adminSettingReducer);
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};
	const [isDraftCreated, setIsDraftCreated] = useState<boolean>(false);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [completeByDate, setCompleteBy] = useState<any>(null);
	const [performanceFormData, setPerformanceFormData] = useState<any>({});
	const [performanceReviewError, setPerformanceReviewError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	const [cycleDurationError, setCycleDurationError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	const [completeByError, setCompleteByError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	const [totalValueCount, setTotalValueCount] = useState<number>(0);

	useEffect(() => {
		dispatch(performanceRoleAssigned(`ratingFormType=1`));
		dispatch(performanceRoleAssignedForCodeValue(`ratingFormType=2`));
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
				okrProgressPercentage: 33.33,
				isSelfRatingPercentage: true,
				selfRatingPercentage: 33.33,
				isManagerRatingPercentage: true,
				managerRatingPercentage: 33.33,
			});
			setIsDraftCreated(false);
		} else if (type === 'edit') {
			setIsDraftCreated(true);
		}
	}, [type]);

	useEffect(() => {
		let totalValue = 0;
		if (performanceFormData?.isOkrProgressPercentage) {
			totalValue = totalValue + parseFloat(performanceFormData?.okrProgressPercentage);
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

	const handleBackButtonClick = () => {
		setSettingDropdownSelected(false);
	};

	const submitPerformanceReviewCreateRequest = async () => {
		if (validateForm() && totalValueCount === 100) {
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
			const requestPayload = {
				name: performanceFormData?.performanceReviewName ? performanceFormData.performanceReviewName.trim() : '',
				startDate: formatFeedbackDate(startDate),
				endDate: formatFeedbackDate(endDate),
				reviewDate: formatFeedbackDate(reviewDate),
				isOneToOneReview: performanceFormData?.isOneToOneReview || false,
				isOkrProgressPercentage: performanceFormData?.isOkrProgressPercentage || false,
				okrProgressPercentage: performanceFormData?.okrProgressPercentage || 0,
				isSelfRatingPercentage: performanceFormData?.isSelfRatingPercentage || true,
				selfRatingPercentage: performanceFormData?.selfRatingPercentage || 0,
				managerRatingPercentage: performanceFormData?.managerRatingPercentage || 0,
				ratingFormType: 1,
				performanceRoleLinkedFormRequest: [
					{
						performanceRoleLinkedFormId: 0,
						performanceRoleId: 0,
						ratingFormId: 0,
						ratingFormName: '',
					},
				],
				excludedEmployeeId: performanceFormData?.excludedEmployeeId,
			};

			console.log(requestPayload);
			// const response: any = await dispatch(addPerformanceCycle(requestPayload));
			// if(response) {}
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
		console.log('Draft ===> ', performanceFormData);
		submitPerformanceReviewCreateRequest();
	};
	const savePerformanceAsPublish = (e: any) => {
		console.log('Publish ===> ', performanceFormData);
	};
	const deletePerformance = (e: any) => {
		console.log('Delete ===> ', performanceFormData);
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
					<Typography variant='h2'>{t('addPerformReview')}</Typography>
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
					completeByDate={completeByDate}
					setCompleteBy={setCompleteBy}
					currentCycleDetails={currentCycleDetails}
					curCycleData={curCycleData}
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
					disabled={!isDraftCreated}
					icon={<DeleteIcon />}
					handleClick={deletePerformance}
					className={'btn-link'}
					id={'btn-delete'}
					text={t('delete')}
				/>
				<Box>
					<OKRButton
						icon={<DraftIcon />}
						handleClick={savePerformanceAsDraft}
						className={'btn-link'}
						id={'btn-save-draft'}
						text={t('saveDraft')}
					/>
					<OKRButton
						disabled={!isDraftCreated}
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
