import React, { Fragment, useState } from 'react';
import moment from 'moment';
import Feedback from './Feedback';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { Enums } from '../../config/enums';
import { useSelector } from 'react-redux';
import { Box } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { ResetIcon } from '../../config/svg/CommonSvgIcon';
import { EngagementHeader } from './EnagagementHeader';
import { EngagementTabPanel } from './EngagementTabs';

export const Engagement = (props) => {
	const { userSelectedCycle } = useSelector((state) => state.commonReducer);
	const currentDate = new Date();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 3);

	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const [tabSelected, setTabSelected] = useState(0);


	const resetCalendarDate = () => {
		setSelectedDateRange(moment().range(new Date(startDateValue), new Date(currentDate)));
	};
	const handleTabChange = (event, newValue) => {
		setTabSelected(newValue);
	};

	return (
		<>
			<EngagementHeader tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
			<Box className='pad-container'>
				<EngagementTabPanel value={tabSelected} index={0}>
					{userSelectedCycle ? (
						<Box display='flex'>
							<ReactDateRangePicker
								type={'ContributorList'}
								selectedCycleDetails={userSelectedCycle || {}}
								startDateValue={startDateValue || new Date()}
								endDateValue={currentDate || new Date()}
								minimumDate={startDateValue ? new Date(startDateValue) : new Date()}
								maximumDate={currentDate ? new Date(currentDate) : new Date()}
								handleDateSelection={(range, start, end, selectionType, isCycleChanged) => {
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
							<Box>
								<OKRButton
									className='btn-circle-blue'
									icon={<ResetIcon />}
									title={'Reset Dates'}
									handleClick={resetCalendarDate}
								/>
							</Box>
						</Box>
					) : (
						<></>
					)}

					{selectedDateRange && <Feedback {...props} selectedDateRange={selectedDateRange} />}
				</EngagementTabPanel>
			</Box>
		</>
	);
};
