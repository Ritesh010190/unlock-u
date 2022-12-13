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
import { useDispatch } from 'react-redux';
import { addPerformanceCycle } from '../../../../../action/adminSettings';
import { getLocalStorageItem } from '../../../../../services/StorageService';

export const AddPerformanceReview: React.FC<any> = (props: any) => {
	console.log('AddPerformanceReview ===> ', props);
	const { setSettingDropdownSelected, type } = props;
	console.log(type);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const currentCycleDetails = getLocalStorageItem('currentCycle');
	const curCycleData = currentCycleDetails ? JSON.parse(currentCycleDetails) : {};

	const handleBackButtonClick = () => {
		setSettingDropdownSelected(false);
	};
	/**
	 *
	 */
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [completeByDate, setCompleteBy] = useState<any>(null);
	const [performanceFormData, setPerformanceFormData] = useState<any>({});
	const [performanceReviewError, setPerformanceReviewError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});

	console.log(completeByDate, selectedDateRange);

	useEffect(() => {
		if (type === 'Add') {
			setPerformanceFormData({
				performanceReviewName: '',
				excludedUsersList: [],
				settingRequest1on1: false,
			});
		}
	}, [type]);

	const validateForm = () => {
		if (!performanceFormData?.performanceReviewName) {
			setPerformanceReviewError({
				error: 'Please enter Performance Review name',
				helperText: 'Please enter Performance Review name',
				type: 'performanceReviewName',
			});
			return false;
		} else {
			return true;
		}
	};

	const submitPerformanceReviewCreateRequest = async () => {
		if (validateForm()) {
			const startDate = selectedDateRange?.start?._d || new Date();
			const endDate = selectedDateRange?.end?._d || new Date();
			const reviewDate = completeByDate?._d || new Date();
			const requestPayload = {
				name: performanceFormData?.performanceReviewName || '',
				startDate: formatFeedbackDate(startDate),
				endDate: formatFeedbackDate(endDate),
				reviewDate: formatFeedbackDate(reviewDate),
				isOneToOneReview: false,
				isOkrProgressPercentage: true,
				okrProgressPercentage: 0,
				isSelfRatingPercentage: true,
				selfRatingPercentage: 0,
				managerRatingPercentage: 0,
				ratingFormType: 1,
				performanceRoleLinkedFormRequest: [
					{
						performanceRoleLinkedFormId: 0,
						performanceRoleId: 0,
						ratingFormId: 0,
						ratingFormName: 'string',
					},
				],
				excludedEmployeeId: [0],
			};
			console.log(requestPayload);
			// const response: any = await dispatch(addPerformanceCycle(requestPayload));
			// if(response) {}
		}
	};

	const handleNameChange = (event: any) => {
		const { value, name, checked } = event?.target;

		if (name === 'performanceReviewName' && value) {
			setPerformanceReviewError({
				error: '',
				helperText: '',
				type: '',
			});
		}

		if (name === 'settingRequest1on1') {
			setPerformanceFormData({ ...performanceFormData, [name]: checked });
		} else {
			setPerformanceFormData({ ...performanceFormData, [name]: value?.trim() });
		}
	};
	const savePerformanceAsDraft = (e: any) => {
		console.log('Draft ===> ', performanceFormData);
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
					handleNameChange={handleNameChange}
					selectedDateRange={selectedDateRange}
					setSelectedDateRange={setSelectedDateRange}
					completeByDate={completeByDate}
					setCompleteBy={setCompleteBy}
					currentCycleDetails={currentCycleDetails}
					curCycleData={curCycleData}
				/>
			</Box>
			<Box className='perform-card perform-input-stream'>
				<Box className='perform-card-head'>
					<Typography>{t('performanceInputsStream')}</Typography>
				</Box>
				<InformationMessage messageText={t('totalPerformance')} icon={true} />
				<PerformanceInputStream
					{...props}
					performanceFormData={performanceFormData}
					setPerformanceFormData={setPerformanceFormData}
				/>
			</Box>
			<Box className='perform-card perform-input-stream'>
				<Box className='perform-card-head'>
					<Box>
						<Typography>{t('competencySettings')}</Typography>
						<Typography variant='subtitle2'>{t('competencyDes')}</Typography>
					</Box>

					<OKRButton className={'btn-link'} icon={<TemplateIcon />} text={t('mngRatingForm')} />
				</Box>
				<CompetencyRatingSettings
					{...props}
					performanceFormData={performanceFormData}
					setPerformanceFormData={setPerformanceFormData}
				/>
			</Box>
			<Box className='add-perform-action'>
				<OKRButton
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
						text={'Save Draft'}
					/>
					<OKRButton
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
