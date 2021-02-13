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

export const Goals: React.FC<any> = (props) => {
	const { isDashboard } = props;

	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const [showAddGoal, setShowAddGoal] = useState<Boolean>(false);
	const [durationCycleDetail, setDurationCycleDetail] = useState<any>(null);

	const [myGoalList, setMyGoalList] = useState([]);
	const [originalGoalList, setOriginalGoalList] = useState([]); //== for filter
	const [filterCondition, setFilterCondition] = useState({
		score: [],
		type: [],
	});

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
		fetchOkr(true);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		if (props.listOkrSuccess === 'success') {
			if (props.listOkrResult) {
				const goalListUpdated = updateExpandOption(false);
				setMyGoalList(goalListUpdated);

				updateCheckedOption(false);
			}
		} else if (props.listOkrSuccess === 'error') {
			enqueueSnackbar(t('internalServerError'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
		return () => clearTimeout();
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
		} else {
			console.log('currentUser', currentUser);
			console.log('userDetail', userDetail);
			console.log('cycleId', cycleId);
			console.log('isDashboard', isDashboard);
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
				item.myGoalsDetails = item.myGoalsDetails.map((subItem: any) => ({
					...subItem,
					noOfContributor: subItem.contributors.length + 1,
				}));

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
		if (element) {
			element.scrollIntoView({
				behavior: 'smooth',
				block: 'end',
			});
		}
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

			{/* <Dashboard
				{...props}
				setClearDashboardFilter={setClearDashboardFilter}
				clearDashboardFilter={clearDashboardFilter}
				listOkrResult={dashboardDetails}
				listOkrStatusResult={props.listOkrStatusResult}
				filterMyGoalsHandler={filterMyGoalsHandler}
				updateCheckedOption={updateCheckedOption}
				onSliceClick={(item) => {
					setIsClicked(item.id);
				}}
				filterCleared={filterCleared}
				isParentClicked={isClicked}
			/> */}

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
				/>
			</Box>
		</Box>
	);
};
