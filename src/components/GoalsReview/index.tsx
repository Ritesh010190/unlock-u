import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';

import LinearLoader from '../Common/Loader';
import Header from '../../containers/Header';
import { UserPerformTabPanel, UserPerformTabs } from './UserPerformTabs';
import '../../styles/pages/user-performance/userAssessmentHeaderBox.scss';
import '../../styles/pages/user-performance/userAssessmentQuesList.scss';
import { CycleTab } from '../Perform/CycleTab';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../config/utils';
import { currentDashboardTab } from '../../action/common';

export const GoalsReview = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const userDetails = getUserDetails();
	const { dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);

	const [tabSelected, setTabSelected] = useState(0);
	const [loader, setLoader] = useState<boolean>(false);

	useEffect(() => {
		if (dashboardCurrentTab !== tabSelected) {
			setTabSelected(dashboardCurrentTab);
		}
	}, [dashboardCurrentTab]);

	const handleTabChange = (event: any, newValue: any) => {
		setTabSelected(newValue);
		dispatch(currentDashboardTab(newValue));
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
							<Typography variant='h2'>{t('performanceAssessment')}</Typography>
						</Box>
						<UserPerformTabs
							tabSelected={tabSelected}
							handleTabChange={handleTabChange}
							{...props}
							userDetails={userDetails}
						/>
					</Box>
					<Box className='page-subheader-right'>
						<CycleTab {...props} />
						<Header {...props} fromTab={true} isPerform={true} />
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'></Box>
		</>
	);
};
