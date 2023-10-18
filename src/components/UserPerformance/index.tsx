import React, { useState, useEffect } from 'react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';

import LinearLoader from '../Common/Loader';
import Header from '../../containers/Header';
import { UserPerformTabPanel, UserPerformTabs } from './UserPerformTabs';
import { UserSelfAssessment } from './UserSelfAssessment';
import '../../styles/pages/user-performance/userAssessmentHeaderBox.scss';
import '../../styles/pages/user-performance/userAssessmentQuesList.scss';
import { TeamsAssessment } from './TeamAssessment';
import { useSelector } from 'react-redux';

export const UserPerformance = (props: any) => {
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState(0);
	const [loader, setLoader] = useState<boolean>(false);
	const [reloadRequired, setReloadRequired] = useState<boolean>(false);
	const [openNominateDrawer, setOpenNominateDrawer] = useState<boolean>(false);

	const { performanceCycle } = useSelector((state: any) => state.performReducer);
	const handleTabChange = (event: any, newValue: any) => {
		setTabSelected(newValue);
	};
	const handleOneOnOneClick = (e: any, clickType: string, empId: any) => {};
	const handleNominateDrawerOpen = (event: React.ChangeEvent<HTMLInputElement>, user: any, isManaged: boolean) => {
		setOpenNominateDrawer(true);
	};
	const showThreeSixtyForUser = (user: any) => {};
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
						{/* <CycleTab {...props} /> */}
						<Header {...props} fromTab={true} isPerform={true} />
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<UserPerformTabPanel value={tabSelected} index={0}>
					<UserSelfAssessment {...props} />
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
					ThreeSixtyList
				</UserPerformTabPanel>
			</Box>
		</>
	);
};
