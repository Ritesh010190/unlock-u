import React, { useState, useEffect } from 'react';
import moment from 'moment';
// import Feedback from './Feedback';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { Enums } from '../../config/enums';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { ResetIcon } from '../../config/svg/CommonSvgIcon';
import { PerformTabPanel, PerformTabs } from './PerformTabs';
import { currentDashboardTab, currentEngageTabs, updateRoute } from '../../action/common';
import { TeamsAssessment } from './TeamAssessment';
import { resetTeamAssessmentList } from '../../action/perform';
import { EmployeeAssessment } from './EmployeeAssessment';
import { CycleTab } from './CycleTab';
import { getUserDetails } from '../../config/utils';
import { setLocalStorageItem } from '../../services/StorageService';
import { ENGAGE } from '../../config/app-url';

export const Perform = (props: any) => {
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { checkInData } = useSelector((state: any) => state.okrReducer);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const currentDate = new Date();
	const startDateValue = new Date();
	let userDetail = getUserDetails();
	startDateValue.setMonth(startDateValue.getMonth() - 3);

	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const [tabSelected, setTabSelected] = useState(0);

	const { performanceCycle, performanceAlert } = useSelector((state: any) => state.performReducer);

	const handleTabChange = (event: any, newValue: any) => {
		dispatch(currentDashboardTab(newValue));
		setTabSelected(newValue);
		dispatch(resetTeamAssessmentList());
	};

	useEffect(() => {
		setTabSelected(dashboardCurrentTab);
	}, [dashboardCurrentTab]);

	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});

	const scrollPageHeader = (e: any) => {
		const objElement = document.getElementById('page-engagement-subheader');
		if (window.pageYOffset >= 88) {
			objElement && objElement.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement && objElement.classList.remove('sticky-header');
		}
	};

	const handleOneOnOneClick = async (e: any, clickType: string, empId: any) => {
		// clickType ===  MyAssessmentList || MyAssessMentTab
		const { reportingTo } = userDetail || {};
		let employeeId = reportingTo || 0;
		if (clickType === 'MyAssessmentList') {
			employeeId = empId || 0;
		}
		if (clickType && employeeId) {
			const redirectInfo = { employeeId: employeeId, employeeInfo: null, redirectFrom: 'Assessment' };
			setLocalStorageItem('requestOneOnOneRedirect', JSON.stringify(redirectInfo));
			dispatch(currentEngageTabs(3));
			dispatch(updateRoute(ENGAGE));
			props.switchUser(e, 'user', ENGAGE);
		}
	};

	return (
		<>
			<Box className='page-subheader' id='page-engagement-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('performLabel')}</Typography>
						</Box>
						<PerformTabs
							performanceAlert={performanceAlert}
							tabSelected={tabSelected}
							handleTabChange={handleTabChange}
							userDetail={userDetail}
							{...props}
						/>
					</Box>
					<Box className='page-subheader-right'>
						<CycleTab {...props} />
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<PerformTabPanel value={tabSelected} index={0}>
					{performanceCycle && (
						<EmployeeAssessment
							{...props}
							employeeId={userDetail.employeeId}
							handleOneOnOneClick={handleOneOnOneClick}
						/>
					)}
				</PerformTabPanel>
				<PerformTabPanel value={tabSelected} index={1}>
					{userDetail?.directReports && (
						<TeamsAssessment
							{...props}
							key={performanceCycle?.performanceCycleId}
							cycleData={performanceCycle}
							tabSelected={tabSelected}
							handleOneOnOneClick={handleOneOnOneClick}
						/>
					)}
				</PerformTabPanel>
			</Box>
		</>
	);
};
