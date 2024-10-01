import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tab, Tabs } from '@material-ui/core';
import { GiveFeedbackIcon, RequestOneOnOneIcon } from '../../../../config/svg/PersonalFeedbackSvg';
import { PerformanceAssessmentIcon, PipIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/additionalPermissions.scss';
import LinearLoader from '../../../Common/Loader';
import { RolesAndPermissionsTabPanel } from '..';
import { GoalCycleIcon } from '../../../../config/svg/MyGoalSvg';
import { GoalSettingsPermissions } from './GoalSettingsPermissions';
import { FeedbackPermissions } from './FeedbackPermissions';
import { useDispatch } from 'react-redux';
import { getSystemPermissionAdminData } from '../../../../action/adminSettings';
import { PipPermissions } from './PipPermissions';

export const AdditionalPermissions: React.FC<any> = (props: any) => {
	const { tabSelected, a11yProps, handleTabChange } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const tabToModuleMapping: any = {
		0: 1,
		1: 2,
		2: 3,
		3: 4,
		4: 5,
	};
	const [loader, setLoader] = useState<any>(false);
	const [formPermissionData, setFormPermissionData] = useState<any>([]);
	useEffect(() => {
		getData(tabSelected);
	}, [tabSelected]);

	const getData = async (moduleId: number) => {
		setLoader(true);
		setFormPermissionData([]);
		const response: any = await dispatch(getSystemPermissionAdminData('moduleId=' + tabToModuleMapping[moduleId]));
		if (response?.data?.status === 200) {
			setFormPermissionData(response.data.entityList);
			setLoader(false);
		} else {
			setLoader(false);
		}
	};
	const resetTabDetailsAndChange = (event: any, newValue: Number) => {
		handleTabChange(event, newValue);
	};

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}

			<Box className='performance-development-area'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='admin-tabpanel-head-left'>
							<Tabs
								className='okr-tab-button'
								value={tabSelected}
								onChange={resetTabDetailsAndChange}
								aria-label='Admin Tabs'
							>
								<Tab icon={<GoalCycleIcon />} label={t('alignGoalsLabel')} value={0} {...a11yProps(0)}></Tab>
								<Tab icon={<GiveFeedbackIcon />} label={t('feedbackLabel')} value={1} {...a11yProps(1)}></Tab>
								<Tab icon={<PipIcon />} label={t('prsImprovementPlan')} value={2} {...a11yProps(2)}></Tab>
								<Tab icon={<RequestOneOnOneIcon />} label={t('requestOnetoOne')} value={3} {...a11yProps(3)}></Tab>
								<Tab
									icon={<PerformanceAssessmentIcon />}
									label={t('goalReviewsLevel')}
									value={4}
									{...a11yProps(4)}
								></Tab>
							</Tabs>
						</Box>
						<Box className='admin-tabpanel-head-right'></Box>
					</Box>
					<RolesAndPermissionsTabPanel value={tabSelected} index={0}>
						<GoalSettingsPermissions
							formPermissionData={formPermissionData}
							setFormPermissionData={setFormPermissionData}
							getData={getData}
							loader={loader}
							setLoader={setLoader}
						/>
					</RolesAndPermissionsTabPanel>
					<RolesAndPermissionsTabPanel value={tabSelected} index={1}>
						<FeedbackPermissions
							formPermissionData={formPermissionData}
							setFormPermissionData={setFormPermissionData}
							getData={getData}
							loader={loader}
							setLoader={setLoader}
						/>
					</RolesAndPermissionsTabPanel>
					<RolesAndPermissionsTabPanel value={tabSelected} index={2}>
						<PipPermissions
							formPermissionData={formPermissionData}
							setFormPermissionData={setFormPermissionData}
							getData={getData}
							loader={loader}
							setLoader={setLoader}
						/>
					</RolesAndPermissionsTabPanel>
					<RolesAndPermissionsTabPanel value={tabSelected} index={3}>
						Test 4
					</RolesAndPermissionsTabPanel>
					<RolesAndPermissionsTabPanel value={tabSelected} index={4}>
						Test 5
					</RolesAndPermissionsTabPanel>
				</Box>
			</Box>
		</>
	);
};
