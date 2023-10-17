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

export const UserPerformance = (props: any) => {
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState(0);
	const [loader, setLoader] = useState<boolean>(false);

	const handleTabChange = (event: any, newValue: any) => {
		setTabSelected(newValue);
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
					TeamsAssessment
				</UserPerformTabPanel>
				<UserPerformTabPanel value={tabSelected} index={2}>
					ThreeSixtyList
				</UserPerformTabPanel>
			</Box>
		</>
	);
};
