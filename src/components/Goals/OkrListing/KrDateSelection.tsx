import React, { Fragment, useState, useCallback, useEffect } from 'react';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';
import { Box, Chip, Collapse, List, ListItem, Typography, Tooltip } from '@material-ui/core';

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
	} = props;

	const [selectedDateRangeKR, setSelectedDateRangeKr] = useState<any>();
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);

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
							data: { date: end, okr: kr, startDate: start },
						});
					} else {
						updateDashboardDueDate(end, kr, 2, start);
					}
				}
			}}
			bottomChildComponent={
				parseInt(selectedCycleDetails?.organisationCycleId) > parseInt(isCurrentCycle?.organisationCycleId) ? (
					<Typography variant='body2'>{`${updateDueDaysKr(kr?.startDate, kr.dueDate, 'range')} days term`}</Typography>
				) : (
					<Typography variant='body2'>{`Due in ${updateDueDaysKr(
						kr?.startDate,
						kr.dueDate,
						'range'
					)} days`}</Typography>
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
		/>
	);
};
