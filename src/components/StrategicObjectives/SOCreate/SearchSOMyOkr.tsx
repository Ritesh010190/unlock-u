import React, { useState, useEffect } from 'react';
import { SOObjectiveList } from './SOObjectiveList';

export const SearchSOMyOkr: React.FC<any> = (props) => {
	const {
		objectiveListMyTab,
		cycleId,
		cycleDetail,
		currentCycleYear,
		cycleDuration,
		getObjectiveListBasedOnCycleChange,
		okrMasterData,
	} = props;
	const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);
	const [currentCycleId, setCurrentCycleId] = useState(cycleId);
	const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
	const [searchText, setSearchText] = useState('');
	const [currentCycleSelection, setCurrentCycleSelection] = useState<any[]>([]);
	const [myGoalList, setMyGoalList] = useState<any>();

	useEffect(() => {
		if (cycleDetail && cycleDetail.cycleDetails && cycleDetail.cycleDetails.length) {
			cycleDetail.cycleDetails.forEach((cycleDetails: any) => {
				const currentQuarterDetails = cycleDetails.quarterDetails.find(
					(item: any) => item.organisationCycleId === cycleId
				);
				if (currentQuarterDetails) {
					setSelectedCycleDetails({ ...currentQuarterDetails, year: cycleDetails?.year });
					setIsCurrentCycle({ ...currentQuarterDetails, year: cycleDetails?.year });
				}
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		if (objectiveListMyTab && objectiveListMyTab.length) {
			const filterData =
				objectiveListMyTab && objectiveListMyTab.length
					? objectiveListMyTab.filter(
							(item: any) => item?.customDetails?.cycleId === selectedCycleDetails?.organisationCycleId
					  )
					: [];
			setMyGoalList(filterData);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [objectiveListMyTab, selectedCycleDetails]);

	const handleCycleChange = (id: any, quarterData: any, year: any) => {
		updateCycleDetails(quarterData, year);
	};
	const updateCycleDetails = (quarterData: any, year: any) => {
		quarterData?.organisationCycleId && setCurrentCycleId(quarterData?.organisationCycleId);
		year && setCurrentSelectedCycleYear(year);
		setSelectedCycleDetails({ ...quarterData, year });
		const selectedCycleDetail = {
			...quarterData,
			year,
		};
		getObjectiveListBasedOnCycleChange(selectedCycleDetail, 'MyTab');
	};
	return (
		<>
			<SOObjectiveList
				cycleId={cycleId}
				cycleDetail={cycleDetail}
				currentCycleYear={currentCycleYear}
				cycleDuration={cycleDuration}
				getObjectiveListBasedOnCycleChange={getObjectiveListBasedOnCycleChange}
				okrMasterData={okrMasterData}
				selectedCycleDetails={selectedCycleDetails}
				currentCycleSelection={currentCycleSelection}
				currentCycleId={currentCycleId}
				currentSelectedCycleYear={currentSelectedCycleYear}
				handleCycleChange={handleCycleChange}
				isCurrentCycle={isCurrentCycle}
				searchText={searchText}
				setSearchText={setSearchText}
				myGoalList={myGoalList}
				setMyGoalList={setMyGoalList}
			/>
		</>
	);
};
