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
import { SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import { OkrFieldActions } from '../OkrFieldAction';
import { OKRButton } from '../../../Common/OKRButton';
import { GoalOkrFilter } from '../OkrFilter';
import { CreateObjective } from '../CreateObjective';
import { getMonthDate } from '../../../../config/utils';
import { NoListFound } from '../NoListFound';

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
	} = props;
	const [openCard, setOpenCard] = useState<number>(0);
	const [openCalender, setOpenCalender] = useState<boolean>(false);
	const showCard = (goal: number) => {
		if (goal !== openCard) {
			setOpenCard(goal);
		} else {
			setOpenCard(0);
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

	const handleAddContrbutor = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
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
			<Box className='my-obj-listing'>
				{props.listOkrResult &&
				props.listOkrResult.myGoalOkrResponses &&
				props.listOkrResult.myGoalOkrResponses.length > 0 ? (
					<Fragment>
						{myGoalList && myGoalList.length > 0 ? (
							myGoalList.map((okr: any, index: number) => (
								<Box className='my-obj-listing-content'>
									<Box className='my-obj-listing-inner' onClick={() => showCard(okr.goalObjectiveId)}>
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
													<Box className='due-date'>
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
													<Typography variant='body2'>{okr.dueCycle ? `Cycle ${okr.dueCycle}` : ''}</Typography>
												</ListItem>
												<ListItem className='okr-col4'>
													<OkrProgressBar okr={okr} />
												</ListItem>
											</List>
										</Box>
										<Collapse className='okr-keys-listing' in={openCard === okr.goalObjectiveId}>
											<Box className='my-obj-listing-content kr-listing-content'>
												<Box className='my-obj-listing-inner'>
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
															<Box className='due-date'>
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
															</Box>
															<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
														</ListItem>
														<ListItem className='okr-col4'>
															<OkrProgressBar okr={okr} />
														</ListItem>
													</List>
												</Box>
											</Box>

											<Box className='add-kr-textfield'>
												<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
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
							))
						) : (
							<></>
						)}
					</Fragment>
				) : props.listOkrSuccess === 'success' ? (
					<NoListFound t={t} />
				) : (
					<></>
				)}
			</Box>
		</Fragment>
	);
};
