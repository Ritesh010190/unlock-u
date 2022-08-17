import React, { Fragment, useState, useEffect } from 'react';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';
import { getDateRange } from '../../../config/utils';

export const KrDateSelectorComponent: React.FC<any> = (props) => {
	const {
		currentCycleEndDate,
		kr,
		okr,
		setModalPropsOKR,
		updateDashboardDueDate,
		t,
		selectedCycleDetails,
		updateDueDaysKr,
		allCycleDetails,
		durationCycleDetail,
		currentCycleId,
	} = props;

	const [selectedDateRangeKR, setSelectedDateRangeKr] = useState<any>();
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);

	useEffect(() => {
		setSelectedDateRangeKr(getDateRange(kr?.startDate, kr.dueDate));
	}, [kr]);

	return (
		<ReactDateRangePicker
			type={'CreateObjectiveAttribute'}
			currentCycleEndDate={currentCycleEndDate}
			durationCycleDetail={durationCycleDetail}
			startDateValue={kr?.startDate}
			endDateValue={kr.dueDate}
			minimumDate={
				new Date(okr.startDate || new Date()) > new Date() ? new Date(okr.startDate || new Date()) : new Date()
			}
			maximumDate={new Date(okr.dueDate || new Date())}
			handleDateSelection={(range: any, start: any, end: any, selectionType: String, isCycleChanged: Boolean) => {
				if (!isCycleChanged) {
					if (kr.contributors.length > 1) {
						setModalPropsOKR({
							open: true,
							type: 'updateDateForKR',
							message: t('updateKRAttribute'),
							module: 'user',
							data: { date: end, okr: kr, startDate: start, dateRange: range },
						});
					} else {
						// setSelectedDateRangeKr(range);
						updateDashboardDueDate(end, kr, 2, start);
					}
				}
			}}
			bottomChildComponent={
				parseInt(selectedCycleDetails?.organisationCycleId) > parseInt(isCurrentCycle?.organisationCycleId) ? (
					<>{`${updateDueDaysKr(kr?.startDate, kr.dueDate, 'range')} days term`}</>
				) : parseInt(selectedCycleDetails?.organisationCycleId) > parseInt(currentCycleId) ? (
					<>{`${updateDueDaysKr(kr?.startDate, kr.dueDate, 'range')} days term`}</>
				) : (
					<>{`Due in ${updateDueDaysKr(kr?.startDate, kr.dueDate, 'range')} days`}</>
				)
			}
			allCycleDetails={allCycleDetails}
			selectedCycleDetails={selectedCycleDetails}
			// isCurrentCycle={isCurrentCycle}
			isCycleVisible={false}
			numberOfCalendars={Enums.TWO}
			selectionType={'range'}
			selectedDateRange={selectedDateRangeKR}
			setSelectedDateRange={setSelectedDateRangeKr}
			isDateRangeTextFieldVisible={false}
			isOnlyDueDateVisible={true}
			isCycleDisable={false}
			// resToUseInCalendar={resToUseInCalendar}
			// editModee={editModee}
			// setEditModee={setEditModee}
			dateLabel={props.dateLabel}
		/>
	);
};
