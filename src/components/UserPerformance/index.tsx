import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';

import LinearLoader from '../Common/Loader';
import Header from '../../containers/Header';
import { UserPerformTabPanel, UserPerformTabs } from './UserPerformTabs';
import { UserSelfAssessment } from './UserSelfAssessment';
import '../../styles/pages/user-performance/userAssessmentHeaderBox.scss';
import '../../styles/pages/user-performance/userAssessmentQuesList.scss';
import { TeamsAssessment } from './TeamAssessment';
import { CycleTab } from '../Perform/CycleTab';
import { useDispatch, useSelector } from 'react-redux';
import { getEmployeeAssessmentList, getSelfAssessmentList } from '../../action/UserPerformance';
import { UserThreeSixtyList } from './UserThreeSixtyAssessment';

export const UserPerformance = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { performanceCycle } = useSelector((state: any) => state.performReducer);

	const [tabSelected, setTabSelected] = useState(0);
	const [loader, setLoader] = useState<boolean>(false);
	const [reloadRequired, setReloadRequired] = useState<boolean>(false);
	const [openNominateDrawer, setOpenNominateDrawer] = useState<boolean>(false);

	const getSelfAssessmentDetails = async (empId: any, performanceCycleId: any, ratingAssessmentType: number) => {
		try {
			const requestParams = `empId=${empId}&performanceCycleId=${performanceCycleId}&ratingAssessmentType=${ratingAssessmentType}`;
			// const response = await dispatch(getSelfAssessment(requestParams)); // use to get direct API response
			dispatch(getSelfAssessmentList(requestParams)); // selfAssessmentResponse, selfAssessmentResponseStatus
		} catch (error) {
			console.error(error);
		}
	};
	const getEmployeeAssessmentDetails = async (empId: any, performanceCycleId: any, typeId: number) => {
		try {
			const requestParams = `empId=${empId}&performanceCycleId=${performanceCycleId}&typeId=${typeId}`;
			// const response = await dispatch(getEmployeeAssessment(requestParams)); // use to get direct API response
			dispatch(getEmployeeAssessmentList(requestParams)); // employeeAssessmentResponse, employeeAssessmentResponseStatus
		} catch (error) {
			console.error(error);
		}
	};

	const handleTabChange = (event: any, newValue: any) => {
		setTabSelected(newValue);
	};
	const handleOneOnOneClick = (e: any, clickType: string, empId: any) => {};
	const handleNominateDrawerOpen = (event: React.ChangeEvent<HTMLInputElement>, user: any, isManaged: boolean) => {
		setOpenNominateDrawer(true);
	};
	const showThreeSixtyForUser = (user: any) => {};

	// console.log('performanceCycle ==>', performanceCycle);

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
						<UserPerformTabs tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
					<Box className='page-subheader-right'>
						<CycleTab {...props} />
						<Header {...props} fromTab={true} isPerform={true} />
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<UserPerformTabPanel value={tabSelected} index={0}>
					<UserSelfAssessment
						performanceCycle={performanceCycle}
						getSelfAssessmentDetails={getSelfAssessmentDetails}
						getEmployeeAssessmentDetails={getEmployeeAssessmentDetails}
						loader={loader}
						setLoader={setLoader}
					/>
				</UserPerformTabPanel>
				<UserPerformTabPanel value={tabSelected} index={1}>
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
				</UserPerformTabPanel>
				<UserPerformTabPanel value={tabSelected} index={2}>
					<UserThreeSixtyList
						{...props}
						{...props}
						cycleData={performanceCycle}
						tabSelected={tabSelected}
						handleOneOnOneClick={handleOneOnOneClick}
						setLoader={setLoader}
						loader={loader}
					/>
				</UserPerformTabPanel>
			</Box>
		</>
	);
};
