import { Box } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { getEndDateForEveryMonthForQuarter } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import { DurationCycleDetailProps } from '../../V2/Goals/dataTypes';
import CompactObjectveCard from './CompactObjectiveCard';
import CompactStandaloneCard from './CompactStandaloneCard';
import ObjectiveCard from './ObjectiveCard';
import StandaloneCard from './StandaloneCard';

export const AlignmentListing: React.FC<any> = (props) => {
	const { alignResult, alignStatus, getAlignmentList, resetAlignment, tabFilter, tabView } = props;

	const [durationCycleDetail, setDurationCycleDetail] = useState<any>(null);
	const [openCalender, setOpenCalender] = useState<boolean>(false);
	const year = getLocalStorageItem('currentYear') || null;
	const cycleDuration = getLocalStorageItem('cycleDuration') || null;
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || null;
	const currentCycleEndDate = getLocalStorageItem('currentCycleEndDate') || null;
	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
	};
	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};
	const handleDateChange = (date: any, _name: any) => {
		setOpenCalender(false);
	};
	useEffect(() => {
		const durationForQuarter = getEndDateForEveryMonthForQuarter(
			cycleStartDate,
			currentCycleEndDate,
			year,
			cycleDuration
		);
		setDurationCycleDetail(durationForQuarter);
	}, [cycleStartDate, currentCycleEndDate, year, cycleDuration]);
	return (
		<Fragment>
			<Box className='tabpanel-inner'>
				{tabFilter === 'relaxed' ? (
					<Box className='relaxed-tab'>
						{alignResult && alignResult?.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0 ? (
							alignResult.myGoalOkrResponses.map((okr: any, index: number) => (
								<Fragment>
									{okr.assignmentTypeId === 1 ? (
										<StandaloneCard
											okr={okr}
											{...props}
											isLocked={props.alignResult && props.alignResult.isLocked}
											currentCycleEndDate={currentCycleEndDate}
											handleDateChange={handleDateChange}
											openCalender={openCalender}
											handleKeyboardButtonClick={handleKeyboardButtonClick}
											durationCycleDetail={durationCycleDetail}
											handleKREndOfMonthDateSelection={handleKREndOfMonthDateSelection}
										/>
									) : (
										<ObjectiveCard
											okr={okr}
											{...props}
											isLocked={props.alignResult && props.alignResult.isLocked}
											currentCycleEndDate={currentCycleEndDate}
											handleDateChange={handleDateChange}
											openCalender={openCalender}
											handleKeyboardButtonClick={handleKeyboardButtonClick}
											durationCycleDetail={durationCycleDetail}
											handleKREndOfMonthDateSelection={handleKREndOfMonthDateSelection}
										/>
									)}
								</Fragment>
							))
						) : (
							<></>
						)}
					</Box>
				) : tabFilter === 'compact' ? (
					<Box className='compact-tab'>compact</Box>
				) : tabFilter === 'ultracompact' ? (
					<Box className='ultraCompact-tab'>Ultra Compact</Box>
				) : (
					<></>
				)}
			</Box>
		</Fragment>
	);
};
