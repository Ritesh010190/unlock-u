// UserSnapshotDetails.tsx
import { Avatar, Box, Tab, Tabs, Typography } from '@material-ui/core';
import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { OkrSnapshotProgressChart } from './OkrSnapshotProgressChart';
import { StatusChart } from './StatusChart';
import { PerformanceChart } from './PerformanceChart';
import { TaskProgressChart } from './TaskProgressChart';
import { CheckInCoverageChart } from './CheckInCoverageChart';
import '../../../styles/pages/userPerformanceSnapshot.scss';
import { getUserName } from '../../../config/utils';

export const UserSnapshotDetails = (props: any) => {
	const { selectedUser, performanceCycle, isTeamAssessment, setLoader } = props;
	const { t } = useTranslation();
	console.log(selectedUser, performanceCycle, isTeamAssessment);

	return (
		<>
			<Tabs className='okr-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={t('performanceTextLabel')} value={0} />
			</Tabs>
			<Box className='drawer-tabs-panel user-snapshot-content-panel'>
				<Box className='user-snapshot-drawer-content'>
					<Box className='snapshot-user-info drawer-horizontal-space'>
						<Box className='snapshot-user-details'>
							<Box className='user-img'>
								{Boolean(selectedUser?.imagePath) ? (
									<Avatar alt={`${selectedUser?.firstName} ${selectedUser?.lastName}`} src={selectedUser?.imagePath} />
								) : (
									<Avatar>{getUserName(selectedUser)}</Avatar>
								)}
							</Box>
							<Typography variant='h4'>
								{selectedUser?.firstName || ''} {selectedUser?.lastName || ''}
							</Typography>
						</Box>
					</Box>
					<Box>
						<OkrSnapshotProgressChart />
						<StatusChart />
					</Box>
					<Box>
						<PerformanceChart />
						<CheckInCoverageChart />
						<TaskProgressChart />
					</Box>
				</Box>
			</Box>
		</>
	);
};
