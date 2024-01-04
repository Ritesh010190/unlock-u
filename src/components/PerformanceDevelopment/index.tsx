import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';

import LinearLoader from '../Common/Loader';
import { PerformanceDevTabPanel, PerformanceDevTabs } from './PerformanceDevTabs';
import Header from '../../containers/Header';
import { currentDashboardTab } from '../../action/common';
import { useDispatch, useSelector } from 'react-redux';
import { PerformanceImprovementPlan } from './PerformanceImprovementPlan';
import { PerformanceFeedback } from './PerformanceFeedback';
import { Enums } from '../../config/enums';
import '../../styles/pages/performance-development/pipCreateForm.scss';
import '../../styles/pages/performance-development/pipList.scss';
import '../../styles/pages/performance-development/pip-view-mode.scss';
import '../../styles/pages/performance-development/performanceFeedback.scss';
import '../../styles/pages/performance-development/upload-documents.scss';

export const PerformanceDevelopment = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [tabSelected, setTabSelected] = useState(Enums.ZERO);
	const [loader, setLoader] = useState<boolean>(false);

	const handleTabChange = (event: any, newValue: any) => {
		setTabSelected(newValue);
		dispatch(currentDashboardTab(newValue));
	};
	const { dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	useEffect(() => {
		if (dashboardCurrentTab !== tabSelected) {
			setTabSelected(dashboardCurrentTab);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [dashboardCurrentTab]);

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}

			<Box className='page-subheader' id='page-perform-dev-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('prsDevelopment')}</Typography>
						</Box>
						<PerformanceDevTabs tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
					<Box className='page-subheader-right'>
						<Header {...props} fromTab={true} isPerformDevelopment={true} />
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<PerformanceDevTabPanel value={tabSelected} index={0}>
					<PerformanceFeedback loader={loader} setLoader={setLoader} />
				</PerformanceDevTabPanel>
				<PerformanceDevTabPanel value={tabSelected} index={1}>
					<PerformanceImprovementPlan loader={loader} setLoader={setLoader} />
				</PerformanceDevTabPanel>
			</Box>
		</>
	);
};
