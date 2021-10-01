import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormLabel, ButtonGroup } from '@material-ui/core';
import { TeamSelection } from './TeamSelection';
import { ContributorSelection } from './ContributorSelection';

export const AssignmentSelection: React.FC<any> = (props) => {
	const {
		keyData,
		kr,
		okr,
		okrMasterData,
		durationCycleDetail,
		setGoalTypeId,
		setContributorList,
		setTeamList,
	} = props;
	const [currentGoalId, setCurrentGoalId] = useState<number>(0);
	const [contributors, setContributors] = useState<any[]>([]);
	const [selectedTeams, setSelectedTeams] = React.useState<any>([]);
	const [selectedMetric, setSelectedMetric] = React.useState<any>({});

	useEffect(() => {
		const { metricId } = keyData;
		if (metricId) {
			const { metricMasters } = okrMasterData;
			const selectedMetricId = metricId ? metricId : keyData?.metricId === 0 ? 5 : keyData?.metricId;
			const selectedMetricData =
				metricMasters && metricMasters.length
					? metricMasters.find((item: any) => item.metricId === selectedMetricId)
					: null;
			console.log('selectedMetricData', selectedMetricData);
			setSelectedMetric({ selectedMetric: selectedMetricData });
		}
	}, []);

	useEffect(() => {
		if (currentGoalId) {
			setGoalTypeId(currentGoalId);
		}
	}, [currentGoalId]);

	useEffect(() => {
		if (contributors) {
			setContributorList(contributors);
		}
	}, [contributors]);

	useEffect(() => {
		if (selectedTeams) {
			setTeamList(selectedTeams);
		}
	}, [selectedTeams]);

	return (
		<Box className='okr-assign-btn-grp kr-assign-contributor-attr'>
			<Box className='kr-field-row assigned-btn'>
				<TeamSelection
					{...props}
					keyData={keyData}
					kr={kr}
					okr={okr}
					currentGoalId={currentGoalId}
					setCurrentGoalId={setCurrentGoalId}
					contributors={contributors}
					setContributors={setContributors}
					selectedTeams={selectedTeams}
					setSelectedTeams={setSelectedTeams}
				/>
			</Box>
			<Box className='assign-contributor-label'>
				<Box display='flex' alignItems='center'>
					{(currentGoalId === 2 || (currentGoalId === 1 && selectedTeams.length > 0)) && (
						<ContributorSelection
							{...props}
							keyData={keyData}
							kr={kr}
							okr={okr}
							currentGoalId={currentGoalId}
							setCurrentGoalId={setCurrentGoalId}
							contributors={contributors}
							setContributors={setContributors}
							selectedTeams={selectedTeams}
							setSelectedTeams={setSelectedTeams}
							okrMasterData={okrMasterData}
							selectedMetric={selectedMetric}
							setSelectedMetric={setSelectedMetric}
							durationCycleDetail={durationCycleDetail}
						/>
					)}
				</Box>
			</Box>
		</Box>
	);
};
