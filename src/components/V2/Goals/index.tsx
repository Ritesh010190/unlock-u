import React, { useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { PageHeader } from '../PageHeader';
import { OkrListing } from '../Goals/OkrListing';
import './style.scss';
import { useTranslation } from 'react-i18next';
import { getLocalStorageItem, removeLocalStorageItem } from '../../../services/StorageService';
import {
	getEndDateForEveryMonthForQuarter,
	getUserDetails,
	getCurrentUserDetails,
	getOkrProgressDetails,
} from '../../../config/utils';
import { useSnackbar } from 'notistack';
import { Dashboard } from '../Dashboard';
import _ from 'lodash';

export const Goals: React.FC<any> = (props) => {
	const { isDashboard } = props;

	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const [showAddGoal, setShowAddGoal] = useState<Boolean>(false);
	const [durationCycleDetail, setDurationCycleDetail] = useState<any>(null);

	const [myGoalList, setMyGoalList] = useState<any>([]);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [originalGoalList, setOriginalGoalList] = useState<any>([]); //== for filter
	const [filterCondition, setFilterCondition] = useState<any>({
		score: [],
		type: [],
	});
	const [dashboardDetails, setDashboardDetails] = useState<any>();
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [isUnLockRequested, setIsUnLockRequested] = useState<Boolean>(false);
	const [clearDashboardFilter, setClearDashboardFilter] = useState<Boolean>(false);
	const [sortOrder, setSortOrder] = useState<string>('asc');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [maxObjectiveId, setMaxObjectiveId] = useState<Number>(0);

	const year = getLocalStorageItem('currentYear') || null;
	const cycleDuration = getLocalStorageItem('cycleDuration') || null;
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || null;
	const currentCycleEndDate = getLocalStorageItem('currentCycleEndDate') || null;
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const selectedYear = getLocalStorageItem('year') || year;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const userDetail: any = getUserDetails();
	const currentUser: any = getCurrentUserDetails();

	/** effect hooks */
	useEffect(() => {
		/** get master data for OKR */
		props.getOkrMasterData();
		props.getOkrStatusList(`organisationId=${userDetail?.organisationId}`);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		fetchOkr(true);
	}, [cycleId, selectedYear]);

	useEffect(() => {
		if (props.listOkrSuccess === 'success') {
			if (props.listOkrResult) {
				const goalListUpdated = updateExpandOption(false);
				setMyGoalList(goalListUpdated);

				updateCheckedOption(false);

				setDashboardDetails(props.listOkrResult);
				setIsUnLockRequested(props.listOkrResult.isUnLockRequested);

				const maxObjectiveIdLocal: any = getLocalStorageItem('maxGoalObjectiveId') || 0;
				if (maxObjectiveIdLocal) {
					setMaxObjectiveId(maxObjectiveIdLocal);
					setTimeout(() => {
						if (maxObjectiveId === 0 || maxObjectiveId === maxObjectiveIdLocal) {
							removeLocalStorageItem('maxGoalObjectiveId');
						}

						setMaxObjectiveId(0);
					}, 5000);
				}
			}
		} else if (props.listOkrSuccess === 'error') {
			enqueueSnackbar(t('internalServerError'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
		return () => clearTimeout();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.listOkrSuccess, props.listOkrResult]);

	useEffect(() => {
		const durationForQuarter = getEndDateForEveryMonthForQuarter(
			cycleStartDate,
			currentCycleEndDate,
			year,
			cycleDuration
		);
		setDurationCycleDetail(durationForQuarter);
	}, [cycleStartDate, currentCycleEndDate, year, cycleDuration]);

	/** fetch Okr */
	const fetchOkr = (isLoader: boolean) => {
		if (!currentUser && userDetail && userDetail.employeeId && !isDashboard && cycleId !== 0) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getObjectiveList(data);
		} else if (currentUser && currentUser.employeeId && cycleId !== 0) {
			const data = `empId=${currentUser.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getEmployeeViewGoals(data);
		} else if (isDashboard && cycleId !== 0 && !currentUser) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getDashboardDetail(data, isLoader);
		}
	};
	const showAddGoalForm = (show: Boolean) => {
		setShowAddGoal(show);
	};

	const updateExpandOption = (isExpand: boolean) => {
		const objective = getLocalStorageItem('currentKey');
		removeLocalStorageItem('currentKey');
		let goalList =
			props.listOkrResult.myGoalOkrResponses &&
			props.listOkrResult.myGoalOkrResponses.map((item: any) => {
				item.myGoalsDetails = item.myGoalsDetails
					? item.myGoalsDetails.map((subItem: any) => ({
							...subItem,
							noOfContributor: subItem.contributors.length + 1,
					  }))
					: [];

				if (objective && parseInt(objective) === item.goalObjectiveId) {
					item.expand = true;
				} else {
					item.expand = isExpand;
				}
				item.noOfContributor = item.contributors.length + 1;
				let { okrProgress } = getOkrProgressDetails({
					value: item.score,
					dueDate: item.dueDate,
				});
				item.okrProgress = okrProgress;
				return item;
			});
		setOriginalGoalList(goalList);

		return goalList;
	};

	const updateCheckedOption = (checked: boolean) => {
		let okrStatusDetails =
			props.listOkrStatusResult.okrStatusDetails &&
			props.listOkrStatusResult.okrStatusDetails.map((item: any) => {
				item.checked = checked;
				return item;
			});
		let objectiveDetails =
			props.listOkrStatusResult.objectiveDetails &&
			props.listOkrStatusResult.objectiveDetails.map((item: any) => {
				item.checked = checked;
				return item;
			});
		setFilterCondition({
			...filterCondition,
			score: okrStatusDetails,
			type: objectiveDetails,
		});
	};

	const scrollTo = (e: any) => {
		let element = document.getElementById('myObjective');
		let topPos = element?.offsetTop;
		topPos = topPos ? topPos - 90 : 0;
		if (element) {
			window.scrollTo({ top: topPos, left: 0, behavior: 'smooth' });
			// element.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
			//element.scrollIntoView({ behavior: 'smooth', block: 'end' });
		}
	};

	//======= Sorting in listing
	const sortGoalList = (e: any, column: any) => {
		let sortClass: any = 'desc';
		if (column === sortingColumn) {
			sortClass = sortOrder === 'asc' ? 'desc' : 'asc';
		}

		let list = myGoalList.map((subArray: any) => ({
			...subArray,
			myGoalsDetails: _.orderBy(subArray.myGoalsDetails, column, sortClass),
		}));
		list = _.orderBy(list, column, sortClass);
		setMyGoalList(list);
		setSortOrder(sortClass);
		setSortingColumn(column);
	};

	//========= Filter condistion
	const filterList = (event: any, type: any, obj: any) => {
		setClearDashboardFilter(true);
		event.stopPropagation();
		if (event.target.checked) {
			if (type === 'score') {
				const updatedFilterCond = filterCondition.score.map((item: any) => {
					if (item.id === obj.id) {
						item.checked = true;
					}
					return item;
				});
				setFilterCondition({ ...filterCondition, score: updatedFilterCond });
			} else if (type === 'type') {
				const updatedFilterCond = filterCondition.type.map((item: any) => {
					if (item.objectiveId === obj.objectiveId) {
						item.checked = true;
					}
					return item;
				});
				setFilterCondition({ ...filterCondition, type: updatedFilterCond });
			}

			filterGoalList();
		} else {
			uncheckFilterCondition(type, obj);
			filterGoalList();
		}
	};
	const uncheckFilterCondition = (type: any, obj: any) => {
		if (type === 'score') {
			const updatedFilterCond = filterCondition.score.map((item: any) => {
				if (item.id === obj.id) {
					item.checked = false;
				}
				return item;
			});
			setFilterCondition({ ...filterCondition, score: updatedFilterCond });
		} else if (type === 'type') {
			const updatedFilterCond = filterCondition.type.map((item: any) => {
				if (item.objectiveId === obj.objectiveId) {
					item.checked = false;
				}
				return item;
			});
			setFilterCondition({ ...filterCondition, type: updatedFilterCond });
		}

		filterGoalList();
	};

	const filterGoalList = () => {
		const filteredArray = originalGoalList.filter((item: any) => {
			const scoreArray = filterCondition.score;
			const checkedProgress = scoreArray.filter((it: any) => it.checked);
			if (checkedProgress.length > 0) {
				const scoreObject = checkedProgress.find((scoreItem: any) => item.okrProgress === scoreItem.code);
				if (typeof scoreObject === 'undefined') {
					return false;
				}
			}
			const privateArray = filterCondition.type;
			const checkedType = privateArray.filter((it: any) => it.checked);
			if (checkedType.length > 0) {
				const privateObject = checkedType.find((privateItem: any) => {
					if (privateItem.objectiveId === 1) {
						return item.isPrivate === false;
					} else if (privateItem.objectiveId === 2) {
						return item.isPrivate === true;
					}
					return false;
				});
				if (typeof privateObject === 'undefined') {
					return false;
				}
			}

			return true;
		});
		setMyGoalList(filteredArray);
	};

	const clearAllFilter = () => {
		setClearDashboardFilter(false);
		updateCheckedOption(false);
		filterGoalList();
	};

	return (
		<Box className='wrapper-container'>
			<PageHeader
				{...props}
				showAddGoalForm={showAddGoalForm}
				t={t}
				scrollTo={scrollTo}
				year={year}
				currentCycleId={currentCycleId}
			/>

			{props.listOkrResult &&
				props.listOkrResult.myGoalOkrResponses &&
				props.listOkrResult.myGoalOkrResponses.length > 0 && (
					<Dashboard
						{...props}
						// setClearDashboardFilter={setClearDashboardFilter}
						// clearDashboardFilter={clearDashboardFilter}
						listOkrResult={dashboardDetails}
						listOkrStatusResult={props.listOkrStatusResult}
						// filterMyGoalsHandler={filterMyGoalsHandler}
						updateCheckedOption={updateCheckedOption}
						// onSliceClick={(item) => {
						// 	setIsClicked(item.id);
						// }}
						// filterCleared={filterCleared}
						// isParentClicked={isClicked}
					/>
				)}

			<Box className='my-goals-area' id='myObjective'>
				<OkrListing
					{...props}
					showAddGoal={showAddGoal}
					showAddGoalForm={showAddGoalForm}
					currentCycleId={currentCycleId}
					currentCycleEndDate={currentCycleEndDate}
					fetchOkr={fetchOkr}
					setMyGoalList={setMyGoalList}
					myGoalList={myGoalList}
					t={t}
					currentUser={currentUser}
					durationCycleDetail={durationCycleDetail}
					year={year}
					filterCondition={filterCondition}
					clearAllFilter={clearAllFilter}
					uncheckFilterCondition={uncheckFilterCondition}
					filterList={filterList}
					sortGoalList={sortGoalList}
					sortingColumn={sortingColumn}
					sortOrder={sortOrder}
					maxObjectiveId={maxObjectiveId}
				/>
			</Box>
		</Box>
	);
};
