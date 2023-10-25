// UserSnapshotDetails.tsx
import { Box } from '@material-ui/core';
import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { OkrSnapshotProgressChart } from './OkrSnapshotProgressChart';
import { StatusChart } from './StatusChart';
import { PerformanceChart } from './PerformanceChart';
import { TaskProgressChart } from './TaskProgressChart';
import { CheckInCoverageChart } from './CheckInCoverageChart';

export const UserSnapshotDetails = (props: any) => {
	const { openSnapshot, selectedUser, performanceCycle, handleDrawerClose, isTeamAssessment, setLoader } = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='drawer-content-panel snapshot-content-panel'>
				<Box className='snapshot-drawer-content'>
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
