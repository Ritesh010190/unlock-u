import React, { Fragment, useState } from 'react';
import Feedback from './Feedback';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { Enums } from '../../config/enums';
import { useSelector } from 'react-redux';
// import '../../styles/pages/engagement/feedback.scss';

export const Engagement: React.FC<any> = (props) => {
	const { userSelectedCycle } = useSelector((state: any) => state.commonReducer);

	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);

	return (
		<Fragment>
			{userSelectedCycle && userSelectedCycle?.startDate ? (
				<ReactDateRangePicker
					type={'ContributorList'}
					selectedCycleDetails={userSelectedCycle || {}}
					startDateValue={userSelectedCycle?.startDate || new Date()}
					endDateValue={userSelectedCycle?.endDate || new Date()}
					minimumDate={userSelectedCycle?.startDate ? new Date(userSelectedCycle?.startDate) : new Date()}
					maximumDate={userSelectedCycle?.endDate ? new Date(userSelectedCycle?.endDate) : new Date()}
					handleDateSelection={(range: any, start: any, end: any, selectionType: String, isCycleChanged: Boolean) => {
						console.log(range, start, end, selectionType, isCycleChanged);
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
			) : (
				<></>
			)}

			{selectedDateRange && <Feedback {...props} selectedDateRange={selectedDateRange} />}
		</Fragment>
	);
};
