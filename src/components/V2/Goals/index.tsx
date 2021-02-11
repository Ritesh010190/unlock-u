import React, { useEffect, useState } from 'react';
import { Box } from '@material-ui/core';
import { Dashboard } from '../Dashboard';
import { PageHeader } from '../PageHeader';
import { OkrListing } from '../Goals/OkrListing';
import './style.scss';
import { useTranslation } from 'react-i18next';
import { getLocalStorageItem } from '../../../services/StorageService';
import { getEndDateForEveryMonthForQuarter, getUserDetails } from '../../../config/utils';

export const Goals: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [showAddGoal, setShowAddGoal] = useState<Boolean>(false);
	const [durationCycleDetail, setDurationCycleDetail] = useState<any>(null);

	const year = getLocalStorageItem('currentYear') || null;
	const cycleDuration = getLocalStorageItem('cycleDuration') || null;
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || null;
	const currentCycleEndDate = getLocalStorageItem('currentCycleEndDate') || null;
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	// const userDetail = getLocalStorageItem('userDetail') ? JSON.parse(getLocalStorageItem('userDetail') || '') : null;
	// const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser') || '') : null;

	/** effect hooks */
	useEffect(() => {
		/** get master data for OKR */
		props.getOkrMasterData();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		const durationForQuarter = getEndDateForEveryMonthForQuarter(
			cycleStartDate,
			currentCycleEndDate,
			year,
			cycleDuration
		);
		setDurationCycleDetail(durationForQuarter);
	}, [cycleStartDate, currentCycleEndDate, year, cycleDuration]);

	const showAddGoalForm = (show: Boolean) => {
		setShowAddGoal(show);
	};

	const fetchDashboardList = () => {
		const userDetail = getUserDetails();
		const data = `empId=${userDetail.employeeId}&cycle=${currentCycleId}&year=${year}`;
		props.getDashboardDetail(data, true);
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
			<Dashboard {...props} />

			<Box className='my-goals-area' id='myObjective'>
				<OkrListing
					{...props}
					showAddGoal={showAddGoal}
					showAddGoalForm={showAddGoalForm}
					currentCycleId={currentCycleId}
					currentCycleEndDate={currentCycleEndDate}
					fetchDashboardList={fetchDashboardList}
					t={t}
				/>
			</Box>
		</Box>
	);
};
