import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { PipEmailSettings } from './PipEmailSettings';
import { PipRightsSettings } from './PipRightsSettings';
import { PipResolutionSettings } from './PipResolutionSettings';
import { useDispatch } from 'react-redux';
import { getPerformancePlanSetting, getPerformancePlanStatus } from '../../../../../action/adminPerformanceDevelopment';
import { Enums } from '../../../../../config/enums';

export const AdminPerformanceImprovementPlan: React.FC<any> = (props: any) => {
	const { loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [isCreateResolution, setIsCreateResolution] = useState<boolean>(false);
	const [performancePlanSettingDetails, setPerformancePlanSettingDetails] = useState<any>(null);
	const [performancePlanStatusDetails, setPerformancePlanStatusDetails] = useState<any>(null);

	useEffect(() => {
		renderDefaultAdminPIPData();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const renderDefaultAdminPIPData = async () => {
		try {
			setLoader(true);
			Promise.allSettled([dispatch(getPerformancePlanSetting()), dispatch(getPerformancePlanStatus())])
				.then((response: any) => {
					if (response) {
						console.log(response);
						let performancePlanSetting =
							Boolean(response) && response.length && response[0] && response[0].value ? response[0].value : null;
						let performancePlanStatus =
							Boolean(response) && response.length && response[1] && response[1].value ? response[1].value : null;

						if (Boolean(performancePlanSetting) && performancePlanSetting?.data?.status === Enums.STATUS_SUCCESS) {
							const { entity } = performancePlanSetting?.data || {};
							// console.log(entity);
							setPerformancePlanSettingDetails(entity || null);
						}
						if (Boolean(performancePlanStatus) && performancePlanStatus?.data?.status === Enums.STATUS_SUCCESS) {
							const { entityList } = performancePlanStatus?.data || {};
							// console.log(entityList);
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
	const createNewResolution = (e: any) => {
		setIsCreateResolution(true);
	};
	const cancelEditResolution = (e: any) => {
		e.preventDefault();

		setIsCreateResolution(false);
	};

	return (
		<Box className='performance-development-settings'>
			<PipEmailSettings {...props} t={t} />
			<PipRightsSettings
				t={t}
				loader={loader}
				performancePlanSettingDetails={performancePlanSettingDetails}
				setPerformancePlanSettingDetails={setPerformancePlanSettingDetails}
			/>
			<PipResolutionSettings
				t={t}
				loader={loader}
				performancePlanStatusDetails={performancePlanStatusDetails}
				isCreateResolution={isCreateResolution}
				createNewResolution={createNewResolution}
				cancelEditResolution={cancelEditResolution}
			/>
		</Box>
	);
};
