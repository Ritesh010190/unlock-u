import React, { useState, useEffect } from 'react';
import moment from 'moment';
// import Feedback from './Feedback';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { Enums } from '../../config/enums';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { ResetIcon } from '../../config/svg/CommonSvgIcon';
import { PerformTabPanel, PerformTabs } from './PerformTabs';
import { currentDashboardTab, currentEngageTabs } from '../../action/common';
import { TeamsAssessment } from './TeamAssessment';
import { resetTeamAssessmentList } from '../../action/perform';
import { EmployeeAssessment } from './EmployeeAssessment';
import { getEmployeeAssessmentList, getPerfomanceCycleList } from '../../action/perform';
import { CycleTab } from './CycleTab';

export const Perform = (props: any) => {
	const [cycleData, setCycleData] = useState<any>(null);
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { checkInData } = useSelector((state: any) => state.okrReducer);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const currentDate = new Date();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 3);

	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const [tabSelected, setTabSelected] = useState(0);

	const resetCalendarDate = () => {
		//setSelectedDateRange(moment().range(new Date(startDateValue), new Date(currentDate)));
	};
	const handleTabChange = (event: any, newValue: any) => {
		dispatch(currentDashboardTab(newValue));
		setTabSelected(newValue);
		dispatch(resetTeamAssessmentList());
	};

	useEffect(() => {
		setTabSelected(dashboardCurrentTab);
	}, [dashboardCurrentTab]);

	useEffect(() => {
		dispatch(getPerfomanceCycleList());
	}, []);

	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});
	const scrollPageHeader = (e: any) => {
		const objElement = document.getElementById('page-engagement-subheader');
		if (window.pageYOffset >= 88) {
			objElement && objElement.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement && objElement.classList.remove('sticky-header');
		}
	};

	return (
		<>
			<Box className='page-subheader' id='page-engagement-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('performLabel')}</Typography>
						</Box>
						<PerformTabs tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
					<Box className='page-subheader-right'>
						{userSelectedCycle && tabSelected === 1 ? (
							<>
								<Box className='engage-calender'>
									<ReactDateRangePicker
										type={'ContributorList'}
										selectedCycleDetails={userSelectedCycle || {}}
										startDateValue={startDateValue || new Date()}
										endDateValue={currentDate || new Date()}
										minimumDate={startDateValue ? new Date(startDateValue) : new Date()}
										maximumDate={currentDate ? new Date(currentDate) : new Date()}
										handleDateSelection={(
											range: any,
											start: any,
											end: any,
											selectionType: any,
											isCycleChanged: any
										) => {
											range && setSelectedDateRange(range);
										}}
										isDateRangeTextFieldVisible={true}
										isOnlyDueDateVisible={false}
										allCycleDetails={[]}
										isCycleVisible={false}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.TWO}
										selectionType={'range'}
										selectedDateRange={selectedDateRange}
										setSelectedDateRange={setSelectedDateRange}
									/>
								</Box>
								<OKRButton
									className='btn-circle-blue'
									icon={<ResetIcon />}
									title={'Reset Dates'}
									handleClick={resetCalendarDate}
								/>
							</>
						) : (
							<></>
						)}
						<CycleTab {...props} setCycleData={setCycleData} />
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<PerformTabPanel value={tabSelected} index={0}>
					{cycleData && <EmployeeAssessment {...props} cycleData={cycleData} />}
				</PerformTabPanel>
				<PerformTabPanel value={tabSelected} index={1}>
					<TeamsAssessment tabSelected={tabSelected} />
				</PerformTabPanel>
			</Box>
		</>
	);
};
