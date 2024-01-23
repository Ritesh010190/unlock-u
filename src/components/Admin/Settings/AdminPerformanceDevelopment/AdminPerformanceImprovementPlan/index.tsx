import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { PipEmailSettings } from './PipEmailSettings';
import { PipRightsSettings } from './PipRightsSettings';
import { PipResolutionSettings } from './PipResolutionSettings';
import { useDispatch } from 'react-redux';
import {
	getPerformancePlanSetting,
	getPerformancePlanStatus,
	updatePerformancePlanSetting,
} from '../../../../../action/adminPerformanceDevelopment';
import { Enums } from '../../../../../config/enums';
import { useSnackbar } from 'notistack';

export const AdminPerformanceImprovementPlan: React.FC<any> = (props: any) => {
	const { loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();

	const [isCreateResolution, setIsCreateResolution] = useState<boolean>(false);
	const [isEditResolution, setIsEditResolution] = useState<boolean>(false);
	const [performancePlanSettingDetails, setPerformancePlanSettingDetails] = useState<any>(null);
	const [performancePlanStatusDetails, setPerformancePlanStatusDetails] = useState<any>(null);
	const [isPerformancePlanStatusUpdated, setIsPerformancePlanStatusUpdated] = useState<boolean>(false);

	useEffect(() => {
		renderDefaultAdminPIPData();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const showMsg = (variant: any, messages: any) => {
		enqueueSnackbar(messages || `Error occurred while fetching comments`, {
			variant: variant || 'success',
			autoHideDuration: 3000,
		});
	};
	const renderDefaultAdminPIPData = async () => {
		try {
			setLoader(true);
			Promise.allSettled([dispatch(getPerformancePlanSetting()), dispatch(getPerformancePlanStatus())])
				.then((response: any) => {
					if (response) {
						let performancePlanSetting =
							Boolean(response) && response.length && response[0] && response[0].value ? response[0].value : null;
						let performancePlanStatus =
							Boolean(response) && response.length && response[1] && response[1].value ? response[1].value : null;

						if (Boolean(performancePlanSetting) && performancePlanSetting?.data?.status === Enums.STATUS_SUCCESS) {
							const { entity } = performancePlanSetting?.data || {};
							const settingDetails = entity
								? {
										...entity,
										allowReviewersToEditPIPHistory: entity?.allowReviewersToEditPIP || false,
										isPIPVisibleToRMHistory: entity?.isPIPVisibleToRM || false,
								  }
								: null;
							setPerformancePlanSettingDetails(settingDetails);
						}
						if (Boolean(performancePlanStatus) && performancePlanStatus?.data?.status === Enums.STATUS_SUCCESS) {
							const { entityList } = performancePlanStatus?.data || {};
							setPerformancePlanStatusDetails(entityList || []);
						}
						setLoader(false);
					}
				})
				.catch((error) => {
					setPerformancePlanSettingDetails(null);
					setPerformancePlanStatusDetails([]);
					setLoader(false);
				});
		} catch (error) {
			console.error(error);
			setPerformancePlanSettingDetails(null);
			setPerformancePlanStatusDetails([]);
			setLoader(false);
		}
	};
	const updatePerformancePlanSettingAPICall = async () => {
		try {
			const requestParams = performancePlanSettingDetails ? { ...performancePlanSettingDetails } : null;
			if (requestParams) {
				setLoader(true);
				delete requestParams.allowReviewersToEditPIPHistory;
				delete requestParams.isPIPVisibleToRMHistory;
				const response: any = await dispatch(updatePerformancePlanSetting(requestParams));
				if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
					const { messageList } = response?.data || {};
					const keys = messageList ? Object.keys(messageList) : [];
					const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
					showMsg('success', messages || `Performance improvement plan rights settings updated successfully.`);
					const settingDetails = requestParams
						? {
								...requestParams,
								allowReviewersToEditPIPHistory: requestParams?.allowReviewersToEditPIP || false,
								isPIPVisibleToRMHistory: requestParams?.isPIPVisibleToRM || false,
						  }
						: null;
					setPerformancePlanSettingDetails(settingDetails);
					setIsPerformancePlanStatusUpdated(false);
					setLoader(false);
				} else {
					const { messageList } = response?.data || {};
					const keys = messageList ? Object.keys(messageList) : [];
					const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
					showMsg('error', messages || `Some error occurred`);
					setLoader(false);
				}
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const resetPerformanceDevelopmentSetting = () => {
		try {
			const settingDetails = performancePlanSettingDetails
				? {
						...performancePlanSettingDetails,
						allowReviewersToEditPIP: performancePlanSettingDetails?.allowReviewersToEditPIPHistory || false,
						isPIPVisibleToRM: performancePlanSettingDetails?.isPIPVisibleToRMHistory || false,
				  }
				: null;
			setPerformancePlanSettingDetails(settingDetails);
			setIsPerformancePlanStatusUpdated(false);
		} catch (error) {
			console.error(error);
		}
	};
	const createNewResolution = (e: any) => {
		setIsCreateResolution(true);
	};
	const cancelCreateResolution = (e: any) => {
		e.preventDefault();
		setIsCreateResolution(false);
	};
	const editResolution = (e: any) => {
		setIsEditResolution(true);
	};
	const cancelEditResolution = (e: any) => {
		e.preventDefault();

		setIsEditResolution(false);
	};

	return (
		<Box className='performance-development-settings'>
			<PipEmailSettings {...props} t={t} />
			<PipRightsSettings
				t={t}
				loader={loader}
				performancePlanSettingDetails={performancePlanSettingDetails}
				setPerformancePlanSettingDetails={setPerformancePlanSettingDetails}
				updatePerformancePlanSettingAPICall={updatePerformancePlanSettingAPICall}
				resetPerformanceDevelopmentSetting={resetPerformanceDevelopmentSetting}
				isPerformancePlanStatusUpdated={isPerformancePlanStatusUpdated}
				setIsPerformancePlanStatusUpdated={setIsPerformancePlanStatusUpdated}
			/>
			<PipResolutionSettings
				t={t}
				loader={loader}
				performancePlanStatusDetails={performancePlanStatusDetails}
				isCreateResolution={isCreateResolution}
				createNewResolution={createNewResolution}
				cancelCreateResolution={cancelCreateResolution}
				isEditResolution={isEditResolution}
				editResolution={editResolution}
				cancelEditResolution={cancelEditResolution}
			/>
		</Box>
	);
};
