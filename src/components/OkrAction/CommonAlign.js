import React, { Fragment, useEffect, useState } from 'react';
import { AlignObjective } from '../MyGoal_old/AlignObjective';
import { ImportObjective } from '../MyGoal_old/ImportObjective';
import { getLocalStorageItem } from '../../services/StorageService';
import { formatDate } from '../../config/utils';
import { Enums } from '../../config/enums';

export default function CommonAlign(props) {
	const { isAlign, open } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const selectedYear = getLocalStorageItem('currentYear');
	const cycleId = getLocalStorageItem('currentCycleId') || 0;
	const cycleEndDate = getLocalStorageItem('cycleEndDate');
	const [goalList, setGoalList] = useState([]);
	/**
	 * find checked values
	 */
	const findAllCheckedValues = (data, type) => {
		const checkedObjective = [
			...data
				.filter((item) => item.checked === true)
				.map((obj) => {
					obj.importedId = obj.goalObjectiveId;
					obj.source = obj.source && obj.source > 0 ? obj.source : obj.goalObjectiveId;
					obj.importedType = 1;
					obj.goalObjectiveId = 0;
					obj.objectiveCycleId = cycleId;
					obj.employeeId = userDetail.employeeId;
					obj.contributors = [];
					obj.year = selectedYear;
					obj.score = 0;
					obj.sequence = Enums.ZERO;
					obj.goalStatusId = Enums.TWO;
					obj.goalTypeId = Enums.TWO;
					obj.assignmentTypeId = Enums.TWO;
					obj.startDate = formatDate(new Date());
					if (type === 2) {
						obj.startDate = formatDate(new Date());
						obj.endDate = formatDate(cycleEndDate);
						obj.dueDate = formatDate(cycleEndDate);
					}
					obj.myGoalsDetails = obj.myGoalsDetails
						.filter((goal) => goal.checked === true)
						.map((item) => {
							item.importedId = item.goalKeyId;
							item.source = item.source && item.source > 0 ? item.source : item.goalKeyId;
							item.importedType = 2;
							item.goalKeyId = 0;
							item.score = 0;
							item.metricId = 5;
							item.currencyId = Enums.ZERO;
							item.currentValue = Enums.ZERO;
							item.targetValue = Enums.ZERO;
							item.assignmentTypeId = Enums.TWO;
							item.krStatusId = Enums.TWO;
							item.goalStatusId = Enums.TWO;
							item.contributors = [];
							item.startDate = formatDate(new Date());
							if (type === 2) {
								item.startDate = formatDate(new Date());
								item.dueDate = formatDate(cycleEndDate);
							}
							return item;
						});
					return obj;
				}),
		];

		return checkedObjective;
	};

	const alignToObjective = (e, type, id, objective, isCheck) => {
		const updatedList = goalList.map((obj) => {
			if (type === 'okr') {
				if (obj.goalObjectiveId === id) {
					obj.checked = isCheck;
					obj.myGoalsDetails = [
						...obj.myGoalsDetails.map((keys) => {
							keys.checked = isCheck;
							return keys;
						}),
					];
				}
			} else if (type === 'kr') {
				if (objective.goalObjectiveId === obj.goalObjectiveId) {
					obj.myGoalsDetails = [
						...obj.myGoalsDetails.map((keys) => {
							if (keys.goalKeyId === id) {
								keys.checked = isCheck;
							}
							return keys;
						}),
					];
					const checkedLength = obj.myGoalsDetails.filter((keys) => keys.checked === true);
					if (checkedLength.length === 0) {
						obj.checked = false;
					} else {
						obj.checked = true;
					}
				}
			}
			return obj;
		});
		return updatedList;
	};

	const handleChange = (e, goal) => {
		e.preventDefault();
		const updatedList = goalList.map((item) => {
			if (item.goalObjectiveId === goal.goalObjectiveId) {
				if (item.expand) {
					item.expand = false;
				} else {
					item.expand = true;
				}
			}
			return item;
		});
		setGoalList(updatedList);
	};

	const updateExpandOption = (isExpand) => {
		return (
			props.listAlignOkrResult &&
			props.listAlignOkrResult.myGoalOkrResponses &&
			props.listAlignOkrResult.myGoalOkrResponses.map((item) => {
				item.expand = isExpand;
				return item;
			})
		);
	};
	return (
		<Fragment>
			{isAlign ? (
				<AlignObjective
					updateExpandOption={updateExpandOption}
					handleChange={handleChange}
					alignToObjective={alignToObjective}
					selectedYear={selectedYear}
					cycleId={cycleId}
					findAllCheckedValues={findAllCheckedValues}
					setGoalList={setGoalList}
					goalList={goalList}
					open={open}
					{...props}
				/>
			) : (
				<ImportObjective
					updateExpandOption={updateExpandOption}
					handleChange={handleChange}
					alignToObjective={alignToObjective}
					selectedYear={selectedYear}
					cycleId={cycleId}
					findAllCheckedValues={findAllCheckedValues}
					setGoalList={setGoalList}
					goalList={goalList}
					open={open}
					{...props}
				/>
			)}
		</Fragment>
	);
}
