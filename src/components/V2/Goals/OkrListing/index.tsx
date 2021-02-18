import React, { Fragment, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import clone from 'clone';
import { OkrListingHead } from './OkrListHead';
import { DurationCycleDetailProps } from '../dataTypes';
import { GoalOkrFilter } from '../OkrFilter';
import { CreateObjective } from '../CreateObjective';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { NoListFound } from '../NoListFound';
import { ReactComponent as WelcomeImage } from '../../../../images/my-goal-bg.svg';
import { ObjectiveList } from './ObjectiveList';
import { StandaloneKrList } from './StandaloneKrList';
import { Enums } from '../../../../config/enums';
import { KrAcceptAttributes } from './KrAcceptAttributes';
import { KrAddObjective } from './KrAddObjective';
import './style.scss';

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
		filterCondition,
	} = props;
	const [openCalender, setOpenCalender] = useState<boolean>(false);
	const [openDrawer, setOpenDrawer] = useState<any>({});
	const [openObjDrawer, setOpenObjDrawer] = useState<Boolean>(false);
	const [dataBeforeEdit, setDataBeforeEdit] = useState<any>();
	const [goalDetail, setGoalDetail] = useState<any>({ actionType: '', goalDetail: {} });
	const [showEditLoader, setShowEditLoader] = useState<any>({ status: '', id: 0 });

	const showActionButton = (e: any, goal: any, key: any) => {
		const updatedList = myGoalList.map((item: any) => {
			if (item.goalObjectiveId === goal.goalObjectiveId) {
				if (item[key]) {
					item[key] = false;
				} else {
					item[key] = true;
				}
			}
			return item;
		});
		setMyGoalList(updatedList);
	};

	const handleListAction = (e: any, goal: any, keyData: any, type: String) => {
		if (type === 'okr') {
			const updatedList = myGoalList.map((item: any) => {
				item.edit = false;
				item.expand = false;
				if (item.goalObjectiveId === goal.goalObjectiveId) {
					setDataBeforeEdit(clone(goal));
					item.edit = true;
					item.expand = true;
				}
				return item;
			});
			setMyGoalList(updatedList);
		} else {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === goal.goalObjectiveId) {
					item.edit = false;
					item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
						keys.edit = false;
						keys.expand = false;
						if (keys.goalKeyId === keyData.goalKeyId) {
							setDataBeforeEdit(keys);
							keys.edit = true;
							keys.expand = true;
						}
						return keys;
					});
				}
				return item;
			});
			setMyGoalList(updatedList);
		}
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

	const handleDrawerOpen = (event: any) => {
		setOpenDrawer(true);
	};
	const handleDrawerClose = (event: any) => {
		setOpenDrawer({ open: false });
	};
	const handleDrawerObjOpen = (event: any) => {
		setOpenObjDrawer(true);
	};
	const handleDrawerObjClose = (event: any) => {
		setOpenObjDrawer(false);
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
					item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
						if (keys.goalKeyId === keyData.goalKeyId) {
							keys.keyDescription = value;
						}
						return keys;
					});
				}
				return item;
			});
		} else if (type === 1) {
			// data.objectiveName = value;
			updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === data.goalObjectiveId) {
					item.objectiveName = value;
				}
				return item;
			});
		}

		setMyGoalList(updatedList);
	};

	const updateName = async (e: any, okr: any, type: number, kr: any) => {
		if (type === 1) {
			setShowEditLoader({ status: 'pending', id: okr.goalObjectiveId });
			const data = { goalId: okr.goalObjectiveId, goalType: 1, description: okr.objectiveName };
			const resp = await props.updateGoalAndKrName(data);
			if (resp && resp.status === Enums.STATUS_SUCCESS) {
				const updatedList = myGoalList.map((item: any) => {
					if (item.goalObjectiveId === okr.goalObjectiveId) {
						item.edit = false;
					}
					return item;
				});

				setMyGoalList(updatedList);
				setShowEditLoader({ status: '', id: 0 });
			}
		} else if (type === 2) {
			setShowEditLoader({ status: 'pending', id: kr.goalKeyId });
			const data = { goalId: kr.goalKeyId, goalType: 2, description: kr.keyDescription };
			const resp = await props.updateGoalAndKrName(data);
			if (resp && resp.status === Enums.STATUS_SUCCESS) {
				const updatedList = myGoalList.map((item: any) => {
					if (item.goalObjectiveId === okr.goalObjectiveId) {
						item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
							if (keys.goalKeyId === kr.goalKeyId) {
								keys.edit = false;
							}
							return keys;
						});
					}
					return item;
				});
				setMyGoalList(updatedList);
				setShowEditLoader({ status: '', id: 0 });
			}
		}
	};

	const handleClickInputAway = (e: any, okr: any, type: number, kr: any) => {
		if (type === 1) {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === dataBeforeEdit.goalObjectiveId) {
					item.objectiveName = dataBeforeEdit.objectiveName;
					item.edit = false;
				}
				return item;
			});
			setMyGoalList(updatedList);
		} else if (type === 2) {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === okr.goalObjectiveId) {
					item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
						if (keys.goalKeyId === kr.goalKeyId) {
							keys.edit = false;
						}
						return keys;
					});
				}
				return item;
			});

			setMyGoalList(updatedList);
		}
	};

	const showGoalAndKrAttribute = (e: any, okr: any, kr: any, type: any) => {
		if (type === 'okr') {
			setGoalDetail({ actionType: 'editGoal', okr, showAttributeDrawer: true });
		} else {
			setGoalDetail({ actionType: 'editKR', okr, kr, showAttributeDrawer: true });
		}
	};
	const handleAddUserClick = (event: any) => {
		console.log(event);
	};

	return (
		<Fragment>
			<Box className='my-obj-title'>
				{myGoalList && myGoalList.length > 0 && (
					<Fragment>
						<Typography variant='h3' className='home-title'>
							{t('myGoals')}
						</Typography>

						<Box className='goal-okr-filter'>
							<GoalOkrFilter
								{...props}
								t={t}
								filterCondition={filterCondition}
								clearAllFilter={props.clearAllFilter}
								uncheckFilterCondition={props.uncheckFilterCondition}
								filterList={props.filterList}
							/>
						</Box>
					</Fragment>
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
							setGoalDetail={setGoalDetail}
						/>
					)}
				</Fragment>
			)}

			{goalDetail.showAttributeDrawer && props.listOkrSuccess !== 'pending' && (
				<Fragment>
					{props.okrMasterData && (
						<CreateObjective
							{...props}
							durationCycleDetail={durationCycleDetail}
							currentCycleEndDate={currentCycleEndDate}
							currentCycleId={currentCycleId}
							year={year}
							t={t}
							fetchOkr={fetchOkr}
							goalDetail={goalDetail}
							setGoalDetail={setGoalDetail}
						/>
					)}
				</Fragment>
			)}

			{props.listOkrResult &&
			props.listOkrResult.myGoalOkrResponses &&
			props.listOkrResult.myGoalOkrResponses.length > 0 ? (
				<Fragment>
					<OkrListingHead
						sortGoalList={props.sortGoalList}
						sortingColumn={props.sortingColumn}
						sortOrder={props.sortOrder}
					/>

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
																	openDrawer={openDrawer}
																	setOpenDrawer={setOpenDrawer}
																	showEditLoader={showEditLoader}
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
																	handleClickInputAway={handleClickInputAway}
																	handleListAction={handleListAction}
																	updateName={updateName}
																	showGoalAndKrAttribute={showGoalAndKrAttribute}
																	showEditLoader={showEditLoader}
																	t={t}
																	handleAddUserClick={handleAddUserClick}
																/>
															)}
														</Fragment>
													)}
												</Draggable>
											))
										) : (
											<Fragment>
												<OkrListingHead />
												<NoListFound t={t} showSkeleton={false} />
											</Fragment>
										)}
									</Box>
								</div>
							)}
						</Droppable>
					</DragDropContext>
				</Fragment>
			) : props.listOkrSuccess === 'success' ? (
				<Box className='welcome-content'>
					{showAddGoal ? (
						<Fragment>
							<OkrListingHead />
							<NoListFound t={t} showSkeleton={true} />
						</Fragment>
					) : currentUser ? (
						<Box textAlign='center'>
							<WelcomeImage />
							<Typography variant='h2'>{t('usersGoalNoDataMsg1')}</Typography>
							<Typography>{t('usersGoalNoDataMsg2')}</Typography>
						</Box>
					) : (
						<Box textAlign='center'>
							<WelcomeImage />
							<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
							<Typography>{t('myGoalNoDataMsg2')}</Typography>
						</Box>
					)}
				</Box>
			) : (
				<></>
			)}
			{openDrawer.open && (
				<KrAcceptAttributes
					goalList={myGoalList}
					open={openDrawer.open}
					okr={openDrawer.okr}
					handleDrawerClose={handleDrawerClose}
				/>
			)}
			{openObjDrawer && <KrAddObjective opend={openObjDrawer} handleDrawerObjClose={handleDrawerObjClose} />}
		</Fragment>
	);
};
