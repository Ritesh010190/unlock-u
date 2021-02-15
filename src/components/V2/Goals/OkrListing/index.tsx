import React, { Fragment, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { OkrListingHead } from './OkrListHead';
import { DurationCycleDetailProps } from '../dataTypes';
import './style.scss';
import { GoalOkrFilter } from '../OkrFilter';
import { CreateObjective } from '../CreateObjective';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { NoListFound } from '../NoListFound';
import { ObjectiveList } from './ObjectiveList';
import { StandaloneKrList } from './StandaloneKrList';

export const OkrListing: React.FC<any> = (props) => {
	const {
		durationCycleDetail,
		showAddGoal,
		showAddGoalForm,
		currentCycleEndDate,
		currentCycleId,
		year,
		t,
		fetchOkr,
		myGoalList,
		setMyGoalList,
		currentUser,
	} = props;
	const [openCalender, setOpenCalender] = useState<boolean>(false);

	const showActionButton = (e: any, goal: any, key: any) => {
		const updatedList = myGoalList.map((item: any) => {
			if (item.goalObjectiveId === goal.goalObjectiveId) {
				if (item[key] && key !== 'edit') {
					item[key] = false;
				} else {
					item[key] = true;
				}
			}
			return item;
		});
		setMyGoalList(updatedList);
	};

	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
	};
	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};

	const handleDateChange = (date: any, _name: any) => {
		setOpenCalender(false);
	};

	const handleAddContributor = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
	};

	const reorder = (list: any, startIndex: number, endIndex: number) => {
		const result = Array.from(list);
		const [removed] = result.splice(startIndex, 1);
		// setHighlightGoalId(removed.goalObjectiveId);

		// setTimeout(() => {
		// 	setHighlightGoalId(0);
		// }, 3000);
		result.splice(endIndex, 0, removed);
		return result;
	};

	const getItemStyle = (isDragging: any, draggableStyle: any) => ({
		// styles we need to apply on draggables
		...draggableStyle,

		...(isDragging && {
			background: 'rgb(235,235,235)',
		}),
	});

	const onDragEnd = (result: any) => {
		try {
			// dropped outside the list
			if (!result.destination) {
				return;
			} else if (result.source?.index === result.destination?.index) {
				return;
			}

			const items = reorder(myGoalList, result.source.index, result.destination.index);
			const data = items.map((ele: any, index: number) => {
				return { goalObjectiveId: ele.goalObjectiveId, sequence: index };
			});
			props.updateSequence(data);
			setMyGoalList(items);
		} catch (e) {}
	};

	const updateTextValue = (e: any, data: any, type: number, keyData: any) => {
		const { value } = e.target;
		let updatedList = [];

		if (type === 3) {
			updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === data.goalKeyId) {
					item.keyDescription = value;
				}
				return item;
			});
		} else if (type === 2) {
			updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === data.goalObjectiveId) {
					return item.myGoalsDetails.map((keys: any) => {
						if (keys.goalKeyId === keyData.goalKeyId) {
							keys.keyDescription = value;
						}
						return keys;
					});
				}
				return item;
			});
		} else if (type === 1) {
			updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === data.goalObjectiveId) {
					item.objectiveName = value;
				}
				return item;
			});
		}

		setMyGoalList(updatedList);
	};

	const updateName = (e: any, okr: any) => {
		console.log('hello');
	};

	return (
		<Fragment>
			<Box className='my-obj-title'>
				<Typography variant='h3' className='home-title'>
					{t('myGoals')}
				</Typography>
				{myGoalList && myGoalList.length > 0 && (
					<Box className='goal-okr-filter'>
						<GoalOkrFilter {...props} />
					</Box>
				)}
			</Box>
			{showAddGoal && props.listOkrSuccess !== 'pending' && (
				<Fragment>
					{props.okrMasterData && (
						<CreateObjective
							{...props}
							showAddGoalForm={showAddGoalForm}
							showAddGoal={showAddGoal}
							durationCycleDetail={durationCycleDetail}
							currentCycleEndDate={currentCycleEndDate}
							currentCycleId={currentCycleId}
							year={year}
							t={t}
							fetchOkr={fetchOkr}
						/>
					)}
				</Fragment>
			)}

			{props.listOkrResult &&
			props.listOkrResult.myGoalOkrResponses &&
			props.listOkrResult.myGoalOkrResponses.length > 0 ? (
				<Fragment>
					<OkrListingHead />
					<DragDropContext onDragEnd={onDragEnd}>
						<Droppable droppableId='list'>
							{(provided: any) => (
								<div ref={provided.innerRef} {...provided.droppableProps}>
									<Box className='my-obj-listing'>
										{myGoalList && myGoalList.length > 0 ? (
											myGoalList.map((okr: any, index: number) => (
												<Draggable
													key={okr.goalObjectiveId}
													draggableId={`draggable_${okr.goalObjectiveId}`}
													index={index}
													isDragDisabled={currentUser ? true : false}
												>
													{(provided: any, snapshot: any) => (
														<Fragment>
															{okr.assignmentTypeId === 1 ? (
																<StandaloneKrList
																	provided={provided}
																	showActionButton={showActionButton}
																	getItemStyle={getItemStyle}
																	snapshot={snapshot}
																	okr={okr}
																	handleAddContributor={handleAddContributor}
																	handleKREndOfMonthDateSelection={handleKREndOfMonthDateSelection}
																	handleDateChange={handleDateChange}
																	handleKeyboardButtonClick={handleKeyboardButtonClick}
																	openCalender={openCalender}
																	updateTextValue={updateTextValue}
																	t={t}
																/>
															) : (
																<ObjectiveList
																	provided={provided}
																	showActionButton={showActionButton}
																	getItemStyle={getItemStyle}
																	snapshot={snapshot}
																	okr={okr}
																	handleAddContributor={handleAddContributor}
																	handleKREndOfMonthDateSelection={handleKREndOfMonthDateSelection}
																	handleDateChange={handleDateChange}
																	handleKeyboardButtonClick={handleKeyboardButtonClick}
																	openCalender={openCalender}
																	updateTextValue={updateTextValue}
																	t={t}
																/>
															)}
														</Fragment>
													)}
												</Draggable>
											))
										) : (
											<></>
										)}
									</Box>
								</div>
							)}
						</Droppable>
					</DragDropContext>
				</Fragment>
			) : props.listOkrSuccess === 'success' ? (
				<NoListFound t={t} />
			) : (
				<></>
			)}
		</Fragment>
	);
};
