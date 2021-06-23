import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
// import DirectReportsMap from '../DirectReportsMap';
import DirectReportsMap from '../DirectReportsMap/index2';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import AlignmentImage from '../../../images/alignment-bg.svg';

export const DirectReportsTabs: React.FC<any> = (props) => {
	const { tabValue, userDetail, directReportResultStatus, directReportResult, tabFilter, t } = props;
	return (
		<Box className='alignment-direct-reports-tab'>
			{directReportResultStatus === 'success' && directReportResult && directReportResult.length > 0 ? (
				<DirectReportsMap {...props} userDetail={userDetail} tabValue={tabValue} tabFilter={tabFilter} />
			) : directReportResultStatus === 'pending' ? (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography>Loading...</Typography>
					</Box>
				</Box>
			) : directReportResultStatus === 'success' ? (
				<Fragment>
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<AnimatedIcon
								className=''
								width='519'
								type='image/svg+xml'
								alt='WelcomeImage'
								imagePath={AlignmentImage}
							/>
							<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
							<Typography>{t('myGoalNoDataMsg2')}</Typography>
						</Box>
					</Box>
				</Fragment>
			) : (
				<></>
			)}
		</Box>
	);
};
