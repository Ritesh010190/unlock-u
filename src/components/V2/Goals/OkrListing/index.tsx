import React, { Fragment, useState } from 'react';
import { Box, Button, Collapse, List, ListItem, Slider, TextField, Tooltip, Typography } from '@material-ui/core';
import { AddIconSvg, DragIndicator, EditIcon, InfoIcon, DeleteIcon } from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { LinkIcon } from '../../../../config/svg/CommonSvg';
import { OkrListingHead } from './OkrListHead';
import { OkrProgressBar } from './OkrProgressBar';
import DatePicker from '../../../Common/DatePicker';
import { DurationCycleDetailProps } from '../dataTypes';
import './style.scss';
import { OkrFieldActions } from '../OkrFieldAction';
import { OKRButton } from '../../../Common/OKRButton';
import { GoalOkrFilter } from '../OkrFilter';
import { CreateObjective } from '../CreateObjective';
import { getMonthDate } from '../../../../config/utils';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { NoListFound } from '../NoListFound';
import { AddObjectivesIcon, SaveAsDraft, SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import { KrAcceptAttributes } from './KrAcceptAttributes';
import { KrAddObjective } from './KrAddObjective';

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
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	const [openObjDrawer, setOpenObjDrawer] = useState<Boolean>(false);
	const showCard = (e: any, goalId: number) => {
		const updatedList = myGoalList.map((item: any) => {
			if (item.goalObjectiveId === goalId) {
				if (item.expand) {
					item.expand = false;
				} else {
					item.expand = true;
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

	const handleAddContrbutor = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
	};

	const handleDrawerOpen = (event: any) => {
		setOpenDrawer(true);
	};
	const handleDrawerClose = (event: any) => {
		setOpenDrawer(false);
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

	return (
		<Fragment>
			<Box className='my-obj-title'>
				<Typography variant='h3' className='home-title'>
					{t('myGoals')}
				</Typography>
				<Box className='goal-okr-filter'>
					<GoalOkrFilter {...props} />
				</Box>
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
			<OkrListingHead />

			{props.listOkrResult && props.listOkrResult.standAloneKr && props.listOkrResult.standAloneKr.length > 0 && (
				<Box className='my-obj-listing'>
					{props.listOkrResult.standAloneKr &&
						props.listOkrResult.standAloneKr.length > 0 &&
						props.listOkrResult.standAloneKr.map((kr: any, index: number) => (
							<Box className='my-obj-listing-content kr-listing-content orphen-kr-content'>
								<Box className='my-obj-listing-inner'>
									<List component='ul'>
										<ListItem className='okr-col1 okr-drag-wrap'>
											<Box className='okr-objective'>
												{/* <DragIndicator /> */}
												<Box>
													<Tooltip title={kr.keyDescription} arrow>
														<Typography variant='h4'>{kr.keyDescription}</Typography>
													</Tooltip>
												</Box>
											</Box>
											<Box className='okr-keys card-toggle'>
												<OKRButton className='btn3 btn3-gray btn-collapsed' icon={<LinkIcon />} text={'Key Result'} />

												<Box className='action-message-wrap'>
													<Box className='action-message'>
														<InfoIcon />
														<Typography variant='body2'>Action Required</Typography>
													</Box>
													<Box className='orphen-action-btn'>
														<OKRButton className='btn6 accept-btn' text={'Accept'} />
														<OKRButton className='btn6 decline-btn' text={'Decline'} />
													</Box>
												</Box>
											</Box>
										</ListItem>
										<ListItem className='okr-col2'>
											<Button className='add-btn2'>
												<AddIconSvg />
											</Button>
										</ListItem>
										<ListItem className='okr-col3'>
											<Box className='date-settings'>
												<Box className='calender-date'>
													<DatePicker
														value={getMonthDate(kr.dueDate)}
														handleDateChange={handleDateChange}
														name={''}
														showLabel={false}
														minDate={new Date()}
														maxDate={new Date()}
														error={''}
														helperText={''}
														format='MMM d'
														open={openCalender}
														handleKeyboardButtonClick={handleKeyboardButtonClick}
														disableToolbar={false}
														durationCycleDetail={durationCycleDetail}
														handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
														module='goal'
													/>
												</Box>
												<Typography variant='body2'>{kr.dueCycle ? `Cycle ${kr.dueCycle}` : ''}</Typography>
											</Box>
										</ListItem>
										<ListItem className='okr-col4'>
											<OkrProgressBar okr={kr} type={'kr'} />
										</ListItem>
									</List>
								</Box>
							</Box>
						))}
				</Box>
			)}

			{props.listOkrResult &&
			props.listOkrResult.myGoalOkrResponses &&
			props.listOkrResult.myGoalOkrResponses.length > 0 ? (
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
													<Box
														ref={provided.innerRef}
														{...provided.draggableProps}
														{...provided.dragHandleProps}
														className='my-obj-listing-content'
														key={`okr${okr.goalObjectiveId}`}
														id={`myGoal${okr.goalObjectiveId}`}
														onClick={(e) => showCard(e, okr.goalObjectiveId)}
														style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
													>
														<Box className='my-obj-listing-inner'>
															<Box className='okr-head'>
																<List component='ul'>
																	<ListItem className='okr-col1 okr-drag-wrap'>
																		<Box className='okr-objective'>
																			<DragIndicator />
																			<Box>
																				<Tooltip title={okr.objectiveName} arrow>
																					<Typography variant='h4'>{okr.objectiveName}</Typography>
																				</Tooltip>
																			</Box>
																		</Box>
																		<Box className='okr-keys card-toggle'>
																			<OKRButton
																				className='btn3 btn-collapsed'
																				icon={<RightArrowIcon />}
																				text={`${okr.myGoalsDetails.length} ${t('keyResults')}`}
																			/>
																			<OkrFieldActions />
																		</Box>
																	</ListItem>
																	<ListItem className='okr-col2'>
																		<Button className='add-btn2' onClick={handleAddContrbutor}>
																			<AddIconSvg />
																		</Button>
																	</ListItem>
																	<ListItem className='okr-col3'>
																		<Box className='date-settings'>
																			<Box className='calender-date'>
																				<DatePicker
																					value={getMonthDate(okr.dueDate)}
																					handleDateChange={handleDateChange}
																					name={''}
																					showLabel={false}
																					minDate={new Date()}
																					maxDate={new Date()}
																					error={''}
																					helperText={''}
																					format='MMM d'
																					open={openCalender}
																					handleKeyboardButtonClick={handleKeyboardButtonClick}
																					disableToolbar={false}
																					durationCycleDetail={durationCycleDetail}
																					handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
																					module='goal'
																				/>
																			</Box>
																			<Typography variant='body2'>
																				{okr.dueCycle ? `Cycle ${okr.dueCycle}` : ''}
																			</Typography>
																		</Box>
																	</ListItem>
																	<ListItem className='okr-col4'>
																		<OkrProgressBar okr={okr} type={'okr'} />
																	</ListItem>
																</List>
															</Box>
															<Collapse className='okr-keys-listing' in={okr.expand}>
																{okr.myGoalsDetails.map((kr: any) => (
																	<Box className='my-obj-listing-content kr-listing-content'>
																		<Box className='my-obj-listing-inner'>
																			<List component='ul'>
																				<ListItem className='okr-col1 okr-drag-wrap'>
																					<Box className='okr-objective'>
																						<Box>
																							<Tooltip title={kr.keyDescription} arrow>
																								<Typography variant='h4'>{kr.keyDescription}</Typography>
																							</Tooltip>
																						</Box>
																					</Box>
																					<Box className='okr-keys card-toggle'>
																						<OKRButton className='btn3  btn3-gray btn-collapsed' text={'Key Result'} />
																						<OkrFieldActions />
																					</Box>
																				</ListItem>
																				<ListItem className='okr-col2'>
																					<Button className='add-btn2'>
																						<AddIconSvg />
																					</Button>
																				</ListItem>
																				<ListItem className='okr-col3'>
																					<Box className='date-settings'>
																						<Box className='calender-date'>
																							<DatePicker
																								value={getMonthDate(kr.dueDate)}
																								handleDateChange={handleDateChange}
																								name={''}
																								showLabel={false}
																								minDate={new Date()}
																								maxDate={new Date()}
																								error={''}
																								helperText={''}
																								format='MMM d'
																								open={openCalender}
																								handleKeyboardButtonClick={handleKeyboardButtonClick}
																								disableToolbar={false}
																								durationCycleDetail={durationCycleDetail}
																								handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
																								module='goal'
																							/>
																						</Box>
																						<Typography variant='body2'>
																							{okr.dueCycle ? `Cycle ${okr.dueCycle}` : ''}
																						</Typography>
																					</Box>
																				</ListItem>
																				<ListItem className='okr-col4'>
																					<OkrProgressBar okr={kr} type={'kr'} />
																				</ListItem>
																			</List>
																		</Box>
																	</Box>
																))}
																<Box className='add-kr-textfield'>
																	<Box
																		className='kr-field'
																		display='flex'
																		alignItems='center'
																		justifyContent='space-between'
																	>
																		<TextField
																			className='add-kr'
																			multiline
																			rows={1}
																			placeholder='Add Key Result'
																			InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
																		/>
																		<OKRButton className='delete-btn' icon={<DeleteIcon />} />
																	</Box>
																</Box>
																<Box className='key-result-action'>
																	<OKRButton className='add-key-btn' icon={<AddIconSvg />} text={'Add Key Result'} />
																</Box>
															</Collapse>
														</Box>
													</Box>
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
			) : props.listOkrSuccess === 'success' ? (
				<NoListFound t={t} />
			) : (
				<></>
			)}
			<Box className='my-obj-listing'>
				<Box className='my-obj-listing-content drafted-okr-content'>
					<Box className='my-obj-listing-inner'>
						<List component='ul'>
							<ListItem className='okr-col1 okr-drag-wrap'>
								<Box className='okr-objective'>
									{/* <DragIndicator /> */}
									<Box>
										<Tooltip title='Lorem ipsum dolor sit amet' arrow>
											<Typography variant='h4'>Lorem ipsum dolor sit amet</Typography>
										</Tooltip>
									</Box>
								</Box>
								<Box className='okr-keys card-toggle'>
									<OKRButton className='btn3 btn3-gray btn-collapsed' text={'Key Result'} />
									<Box className='action-message-wrap'>
										<Box className='action-message'>
											<InfoIcon />
											<Typography variant='body2'>Action Required</Typography>
										</Box>
										<Box className='draft-action-message'>
											<InfoIcon />
											<Typography variant='body2' className='drafted-alert'>
												{t('saveAsDraft')}
											</Typography>
										</Box>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='okr-col2'>
								<Button className='add-btn2'>
									<AddIconSvg />
								</Button>
							</ListItem>
							<ListItem className='okr-col3'>
								<Box className='date-settings'>
									<Box className='calender-date'>
										<DatePicker
											value={'Mar 31'}
											handleDateChange={handleDateChange}
											name={''}
											showLabel={false}
											minDate={new Date()}
											maxDate={new Date()}
											error={''}
											helperText={''}
											format='MMM d'
											open={openCalender}
											handleKeyboardButtonClick={handleKeyboardButtonClick}
											disableToolbar={false}
											durationCycleDetail={durationCycleDetail}
											handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
											module='goal'
										/>
									</Box>
									<Typography variant='body2'>Cycle Q1, 2021</Typography>
								</Box>
							</ListItem>
							<ListItem className='okr-col4'>{/* <OkrProgressBar /> */}</ListItem>
						</List>
						<Box className='drafted-okr-actions'>
							<Box>
								<OKRButton className='button-blue-text draft-btn' icon={<SaveAsDraft />} text={t('saveAsDraft')} />
								<OKRButton className='button-gray-text draft-delete-btn' icon={<DeleteIcon />} text={'Delete Draft'} />
							</Box>
							<Box>
								<OKRButton className='button-blue-text' text={'Cancel'} />
								<OKRButton className='button-blue-filled' text={t('saveAndExitBtn')} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='my-obj-listing-content kr-listing-content orphen-kr-content'>
					<Box className='my-obj-listing-inner'>
						<List component='ul'>
							<ListItem className='okr-col1 okr-drag-wrap'>
								<Box className='okr-objective'>
									{/* <DragIndicator /> */}
									<Box>
										<Tooltip title='key Description' arrow>
											<Typography variant='h4'>key Description</Typography>
										</Tooltip>
									</Box>
								</Box>
								<Box className='okr-keys card-toggle'>
									<OKRButton className='btn3 btn3-gray btn-collapsed' icon={<LinkIcon />} text={'Key Result'} />

									<Box className='action-message-wrap'>
										<Box className='action-message'>
											<InfoIcon />
											<Typography variant='body2'>Action Required</Typography>
										</Box>
										<Box className='orphen-action-btn'>
											<OKRButton className='btn6 accept-btn' text={'Accept'} handleClick={handleDrawerOpen} />
											<OKRButton className='btn6 decline-btn' text={'Decline'} handleClick={handleDrawerObjOpen} />
										</Box>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='okr-col2'>
								<Button className='add-btn2'>
									<AddIconSvg />
								</Button>
							</ListItem>
							<ListItem className='okr-col3'>
								<Box className='date-settings'>
									<Box className='calender-date'>
										<DatePicker
											value=''
											handleDateChange={handleDateChange}
											name={''}
											showLabel={false}
											minDate={new Date()}
											maxDate={new Date()}
											error={''}
											helperText={''}
											format='MMM d'
											open={openCalender}
											handleKeyboardButtonClick={handleKeyboardButtonClick}
											disableToolbar={false}
											durationCycleDetail={durationCycleDetail}
											handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
											module='goal'
										/>
									</Box>
									<Typography variant='body2'>Cycle Q1, 2021</Typography>
								</Box>
							</ListItem>
							<ListItem className='okr-col4'></ListItem>
						</List>
					</Box>
				</Box>
				<Box className='my-obj-listing-content'>
					<Box className='my-obj-listing-inner'>
						<Box className='okr-head'>
							<List component='ul'>
								<ListItem className='okr-col1 okr-drag-wrap'>
									<Box className='okr-objective'>
										<DragIndicator />
										<Box>
											<Tooltip title='title 1' arrow>
												<Typography variant='h4'>test objective name</Typography>
											</Tooltip>
										</Box>
									</Box>
									<Box className='okr-keys card-toggle'>
										<OKRButton className='btn3 btn-collapsed' icon={<RightArrowIcon />} text={'O 3 key Results'} />
										<Box className='okr-field-actions'>
											<OKRButton className='edit-btn' icon={<EditIcon />} title={'Edit'} />
											<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
											<OKRButton
												className='add-objective-btn'
												icon={<AddObjectivesIcon />}
												title={'Add to Objective'}
												handleClick={handleDrawerObjOpen}
											/>
										</Box>
									</Box>
								</ListItem>
								<ListItem className='okr-col2'>
									<Button className='add-btn2' onClick={handleAddContrbutor}>
										<AddIconSvg />
									</Button>
								</ListItem>
								<ListItem className='okr-col3'>
									<Box className='date-settings'>
										<Box className='calender-date'>
											<DatePicker
												value='Mar 31'
												handleDateChange={handleDateChange}
												name={''}
												showLabel={false}
												minDate={new Date()}
												maxDate={new Date()}
												error={''}
												helperText={''}
												format='MMM d'
												open={openCalender}
												handleKeyboardButtonClick={handleKeyboardButtonClick}
												disableToolbar={false}
												durationCycleDetail={durationCycleDetail}
												handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
												module='goal'
											/>
										</Box>
										<Typography variant='body2'>Cycle</Typography>
									</Box>
								</ListItem>
								<ListItem className='okr-col4'></ListItem>
							</List>
						</Box>
					</Box>
				</Box>
			</Box>
			{openDrawer && <KrAcceptAttributes open={openDrawer} handleDrawerClose={handleDrawerClose} />}
			{openObjDrawer && <KrAddObjective opend={openObjDrawer} handleDrawerObjClose={handleDrawerObjClose} />}
		</Fragment>
	);
};
