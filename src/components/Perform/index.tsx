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
import { currentDashboardTab, currentDashboardTabForSO, currentEngageTabs, updateRoute } from '../../action/common';
import { TeamsAssessment } from './TeamAssessment';
import { getEmployeeAssesmentPending, resetTeamAssessmentList } from '../../action/perform';
import { EmployeeAssessment } from './EmployeeAssessment';
import { CycleTab } from './CycleTab';
import { getUserDetails } from '../../config/utils';
import { setLocalStorageItem } from '../../services/StorageService';
import { ENGAGE } from '../../config/app-url';
import { globalSearchAPIWithTeam } from '../../action/search';
import { CreateOneOnOne } from '../Engagement/Request1on1/CreateOneOnOne';
import LinearLoader from '../Common/Loader';
import Header from '../../containers/Header';
import { MainDrawer } from '../Admin/CommonComponent/MainDrawer';
import { NominateDrawer } from './NominateDrawer';
import { ThreeSixtyList } from './ThreeSixtyAssessment';
import { NominateMainDrawer } from './NominateMainDrawer';
import { TeamNomineeeAssessment } from './ThreeSixtyAssessment/TeamNomineeeAssessment';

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
	const [loader, setLoader] = useState<boolean>(false);
	const [requestOneOnOneDrawer, setRequestOneOnOneDrawer] = useState<any>({ open: false, type: '' });
	const [openNominateDrawer, setOpenNominateDrawer] = useState<boolean>(false);
	const [reloadRequired, setReloadRequired] = useState<boolean>(false);
	const [nominatedUser, setNominatedUser] = React.useState<any>({});

	const { performanceCycle, performanceAlert, employeeAssessmentCycleListStatus } = useSelector(
		(state: any) => state.performReducer
	);

	const handleTabChange = (event: any, newValue: any) => {
		dispatch(currentDashboardTabForSO(false));
		dispatch(currentDashboardTab(newValue));
		setTabSelected(newValue);
		dispatch(resetTeamAssessmentList());
	};

	useEffect(() => {
		dispatch(getEmployeeAssesmentPending());
	}, []);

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
		const objElement = document.getElementById('page-perform-subheader');
		if (window.pageYOffset >= 88) {
			objElement && objElement.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement && objElement.classList.remove('sticky-header');
		}
	};

	const handleOneOnOneClick = (e: any, clickType: string, empId: any) => {
		// clickType ===  MyAssessmentList || MyAssessMentTab
		const { reportingTo } = userDetail || {};
		let employeeId = reportingTo || 0;
		if (clickType === 'MyAssessmentList') {
			employeeId = empId || 0;
		}
		if (clickType && employeeId) {
			const redirectInfo = { employeeId: employeeId, employeeInfo: null, redirectFrom: 'Assessment' };

			getRedirectedEmployeeData(redirectInfo);

			// setLocalStorageItem('requestOneOnOneRedirect', JSON.stringify(redirectInfo));
			// dispatch(currentEngageTabs(3));
			// dispatch(updateRoute(ENGAGE));
			// props.switchUser(e, 'user', ENGAGE);
		}
	};
	const getRedirectedEmployeeData = async (details: any) => {
		setLoader(true);
		const { employeeId } = details || {};
		const resp: any = await dispatch(globalSearchAPIWithTeam(employeeId, 1, 999999, 1));
		setLoader(false);
		if (resp && resp?.data && resp?.data?.status === 200) {
			let list = resp?.data?.entityList;
			list = list && list.filter((item: any) => item.employeeId !== userDetail.employeeId);
			const employeeInfo = list && list.length ? list.find((rec: any) => rec?.employeeId === employeeId) : null;
			if (employeeInfo) {
				handleRequestOneOnOneCall({}, employeeInfo);
			} else {
				handleClickRequestOneOnOneCreate({});
			}
		} else {
			handleClickRequestOneOnOneCreate({});
		}
	};
	const handleRequestOneOnOneCall = (event: any, empRecord: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Direct', details: '', empInfo: empRecord });
	};
	const handleClickRequestOneOnOneCreate = (event: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Add' });
	};
	/**
	 * Handle Nominate drawer actions
	 */

	const handleNominateDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		event.preventDefault();
		setOpenNominateDrawer(false);
	};

	const handleNominateDrawerOpen = (event: React.ChangeEvent<HTMLInputElement>, user: any, isManaged: boolean) => {
		setOpenNominateDrawer(true);
		setNominatedUser({ ...user, isManaged });
	};
	const showThreeSixtyForUser = (user: any) => {
		//setThreeSixtyNominee(user);
		//setShowNomineeThreeSixty(true);
	};
	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Box className='page-subheader' id='page-perform-subheader'>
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
						<Header {...props} fromTab={true} isPerform={true} />
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<PerformTabPanel value={tabSelected} index={0}>
					{employeeAssessmentCycleListStatus !== 'pending' && (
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
							setLoader={setLoader}
							reloadRequired={reloadRequired}
							setReloadRequired={setReloadRequired}
							setOpenNominateDrawer={handleNominateDrawerOpen}
							showThreeSixtyForUser={showThreeSixtyForUser}
						/>
					)}
				</PerformTabPanel>
				<PerformTabPanel value={tabSelected} index={2}>
					<ThreeSixtyList
						{...props}
						cycleData={performanceCycle}
						tabSelected={tabSelected}
						handleOneOnOneClick={handleOneOnOneClick}
						setLoader={setLoader}
						loader={loader}
					/>
				</PerformTabPanel>
			</Box>
			{requestOneOnOneDrawer && requestOneOnOneDrawer?.open ? (
				<CreateOneOnOne
					requestOneOnOneDrawer={requestOneOnOneDrawer}
					setRequestOneOnOneDrawer={setRequestOneOnOneDrawer}
				/>
			) : (
				<></>
			)}
		</>
	);
};
