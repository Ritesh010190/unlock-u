import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SOObjectiveList } from './SOObjectiveList';
import { NoRecord } from '../../Admin/CommonComponent/NoRecord';
import { getUserDetails } from '../../../config/utils';

export const LinkSO: React.FC<any> = (props: any) => {
	const {
		objectiveListPeopleTab,
		setObjectiveListPeopleTab,
		objectiveListMyTab,
		setObjectiveListMyTab,
		cycleId,
		cycleDetail,
		currentCycleYear,
		cycleDuration,
		getObjectiveListBasedOnCycleChange,
		okrMasterData,
		soPermissionDetails,
	} = props;
	const { t } = useTranslation();
	const userDetail: any = getUserDetails();

	const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);
	const [currentCycleId, setCurrentCycleId] = useState(cycleId);
	const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
	const [searchText, setSearchText] = useState('');
	const [currentCycleSelection, setCurrentCycleSelection] = useState<any[]>([]);
	const [myGoalList, setMyGoalList] = useState<any>(null);
	const [myGoalKRList, setMyGoalKRList] = useState<any>(null);

	useEffect(() => {
		if (cycleDetail && cycleDetail.cycleDetails && cycleDetail.cycleDetails.length) {
			let currentQuarterDetails = {};
			cycleDetail.cycleDetails.forEach((cycleDetails: any) => {
				currentQuarterDetails = cycleDetails.quarterDetails.find((item: any) => item.organisationCycleId === cycleId);
				if (currentQuarterDetails) {
					currentQuarterDetails = { ...currentQuarterDetails, year: cycleDetails?.year };
				} else {
					const defaultCycle =
						cycleDetails?.quarterDetails && cycleDetails.quarterDetails.length > 0
							? cycleDetails.quarterDetails[0]
							: {};
					currentQuarterDetails = defaultCycle ? { ...defaultCycle, year: cycleDetails?.year } : {};
				}
			});
			if (currentQuarterDetails) {
				setSelectedCycleDetails({ ...currentQuarterDetails });
				setIsCurrentCycle({ ...currentQuarterDetails });
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		getLinkedObjectiveAndKeyResultList(objectiveListMyTab, objectiveListPeopleTab);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [objectiveListMyTab, objectiveListPeopleTab]);

	const getLinkedObjectiveAndKeyResultList = (myOkrList: any, peopleOkrList: any) => {
		try {
			let completeList: any = [];
			if (myOkrList && myOkrList.length) {
				completeList = [...completeList, ...myOkrList];
			}
			if (peopleOkrList && peopleOkrList.length) {
				completeList = [...completeList, ...peopleOkrList];
			}
			const selectedIndividualKRList = getSelectedIndividualKRList(
				completeList && completeList.length ? [...completeList] : []
			);
			const filterData =
				completeList && completeList.length ? [...completeList].filter((item: any) => item?.isSelected) : [];
			setMyGoalList(filterData);
			setMyGoalKRList(selectedIndividualKRList);
		} catch (error) {
			console.error(error);
		}
	};
	const getSelectedIndividualKRList = (list: any) => {
		let selectedKRList: any = [];
		list.forEach((item: any) => {
			if (!item?.isSelected) {
				const krItems =
					item?.linkedKrResponses && item?.linkedKrResponses.length
						? item?.linkedKrResponses
								.filter((kr: any) => kr?.isSelected)
								.map((record: any) => {
									return { ...record, okrDetails: item };
								})
						: [];
				selectedKRList = [...selectedKRList, ...krItems];
			}
		});

		return selectedKRList;
	};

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

	const getLinkedKeyResultCount = (list: any) => {
		return 0;
	};

	const handleObjectiveKRLinkingChange = (event: any, linkingType: string, okr: any, kr: any) => {
		try {
			const { checked } = event?.target || {};
			const item = linkingType === 'OKR' ? okr : kr;
			const empId = item?.customDetails?.employeeId || item?.employeeId || 0;
			const okrType = empId === userDetail?.employeeId ? 'my' : 'people';

			let updatedMainList = objectiveListPeopleTab && objectiveListPeopleTab.length ? [...objectiveListPeopleTab] : [];
			if (okrType === 'my') {
				updatedMainList = objectiveListMyTab && objectiveListMyTab.length ? [...objectiveListMyTab] : [];
			}
			// console.log('handleObjectiveKRLinkingChange', myGoalList, selectedCycleDetails, okr, kr);
			if (linkingType === 'OKR') {
				updatedMainList = [...updatedMainList].map((obj: any) => {
					const data = { ...obj };
					if (obj.goalObjectiveId === okr.goalObjectiveId) {
						data.linkedKrResponses =
							data.linkedKrResponses && data.linkedKrResponses.length
								? data.linkedKrResponses.map((krData: any) => {
										const krObj = { ...krData };
										krObj.isSelected = checked || false;

										return krObj;
								  })
								: [];

						data.isSelected = checked || false;
					}

					return { ...data };
				});
			} else if (linkingType === 'KR') {
				updatedMainList = [...updatedMainList].map((obj: any) => {
					const data = { ...obj };
					if (obj.goalObjectiveId === okr.goalObjectiveId) {
						data.linkedKrResponses =
							data.linkedKrResponses && data.linkedKrResponses.length
								? data.linkedKrResponses.map((krData: any) => {
										const krObj = { ...krData };
										if (krObj?.goalkeyId === kr?.goalkeyId) {
											krObj.isSelected = checked || false;
										}

										return krObj;
								  })
								: [];

						data.isSelected = checked ? validateAllKRCheck(data) : false;
					}

					return { ...data };
				});
			} else {
				updatedMainList =
					objectiveListPeopleTab && objectiveListPeopleTab.length
						? [...objectiveListPeopleTab]
						: objectiveListPeopleTab;
			}

			if (okrType === 'my') {
				setObjectiveListMyTab(updatedMainList);
				// getLinkedObjectiveAndKeyResultList(updatedMainList, objectiveListPeopleTab);
			} else {
				setObjectiveListPeopleTab(updatedMainList);
				// getLinkedObjectiveAndKeyResultList(objectiveListMyTab, updatedMainList);
			}
		} catch (error) {
			console.error(error);
		}
	};
	const validateAllKRCheck = (okr: any) => {
		const krList = okr.linkedKrResponses && okr.linkedKrResponses.length ? okr.linkedKrResponses : [];
		const selectedKR = krList.filter((item: any) => item?.isSelected);

		return krList.length === 0 ? false : selectedKR.length === krList.length ? true : false;
	};

	return (
		<Fragment>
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
				handleObjectiveKRLinkingChange={handleObjectiveKRLinkingChange}
				getLinkedKeyResultCount={getLinkedKeyResultCount}
				isLinkingTab={true}
				myGoalKRList={myGoalKRList}
				setMyGoalKRList={setMyGoalKRList}
				soPermissionDetails={soPermissionDetails}
			/>
			{/* <NoRecord noRecordMessage={t('linkSoHead')} subHead={t('linkSoSubHead')} /> */}
		</Fragment>
	);
};
