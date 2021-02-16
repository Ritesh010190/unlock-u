import React, { Fragment } from 'react';
import {
	Box,
	Button,
	ClickAwayListener,
	Collapse,
	List,
	ListItem,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { AddIconSvg, DragIndicator, DeleteIcon } from '../../../../config/svg/CommonSvg';
import DatePicker from '../../../Common/DatePicker';
import { DownArrowIcon, RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { OkrFieldActions } from '../OkrFieldAction';
import { getMonthDate } from '../../../../config/utils';
import { OkrProgressBar } from './OkrProgressBar';
import { CancelIcon, TickIcon } from '../../../../config/svg/Action';

export const ObjectiveList: React.FC<any> = (props) => {
	const {
		provided,
		showActionButton,
		getItemStyle,
		snapshot,
		okr,
		handleAddContributor,
		t,
		handleDateChange,
		openCalender,
		handleKeyboardButtonClick,
		durationCycleDetail,
		handleKREndOfMonthDateSelection,
		updateTextValue,
		updateName,
		handleClickInputAway,
		handleListAction,
		showGoalAndKrAttribute,
	} = props;

	return (
		<Box
			ref={provided.innerRef}
			{...provided.draggableProps}
			{...provided.dragHandleProps}
			className='my-obj-listing-content'
			key={`okr${okr.goalObjectiveId}`}
			id={`myGoal${okr.goalObjectiveId}`}
			style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
		>
			<Box className='my-obj-listing-inner'>
				<Box className='okr-head'>
					<List component='ul'>
						<ListItem className='okr-col1 okr-drag-wrap'>
							<Box className='okr-objective'>
								<DragIndicator />
								{!okr.edit ? (
									<Box className='okr-after-edit'>
										<Tooltip title={okr.objectiveName} arrow>
											<Typography variant='h4'>{okr.objectiveName}</Typography>
										</Tooltip>
									</Box>
								) : (
									<Fragment>
										<ClickAwayListener onClickAway={handleClickInputAway}>
											<Box className='edit-okr-field'>
												<TextField
													rows={2}
													multiline
													value={okr.objectiveName}
													fullWidth
													onChange={(e) => updateTextValue(e, okr, 1)}
												/>
												<Box className='edit-okr-actions'>
													<OKRButton
														className='edit-okr-cancel'
														icon={<CancelIcon />}
														handleClick={(e) => updateName(e, okr, 'okr')}
													/>
													<OKRButton
														className='edit-okr-save'
														icon={<TickIcon />}
														handleClick={(e) => handleClickInputAway(e, okr, 'okr')}
													/>
												</Box>
											</Box>
										</ClickAwayListener>
									</Fragment>
								)}
							</Box>
							<Box className='okr-keys card-toggle'>
								<OKRButton
									className='btn3 btn-collapsed'
									icon={!okr.expand ? <RightArrowIcon /> : <DownArrowIcon />}
									text={`${okr.myGoalsDetails.length} ${t('keyResults')}`}
									handleClick={(e) => showActionButton(e, okr, 'expand')}
								/>
								<OkrFieldActions
									handleListAction={handleListAction}
									showGoalAndKrAttribute={showGoalAndKrAttribute}
									okr={okr}
									type={'okr'}
								/>
							</Box>
						</ListItem>
						<ListItem className='okr-col2'>
							{/**<Button className='add-btn2' onClick={handleAddContributor}>
								<AddIconSvg />
							</Button>**/}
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
								<Typography variant='body2'>{okr.dueCycle ? `Cycle ${okr.dueCycle}` : ''}</Typography>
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
												{!kr.edit ? (
													<Tooltip title={kr.keyDescription} arrow>
														<Typography variant='h4'>{kr.keyDescription}</Typography>
													</Tooltip>
												) : (
													<TextField value={okr.objectiveName} onChange={(e) => updateTextValue(e, okr, 2, kr)} />
												)}
											</Box>
										</Box>
										<Box className='okr-keys card-toggle'>
											<OKRButton className='btn3  btn3-gray btn-collapsed' text={'Key Result'} />
											<OkrFieldActions
												handleListAction={handleListAction}
												showGoalAndKrAttribute={showGoalAndKrAttribute}
												okr={okr}
												kr={kr}
												type={'kr'}
											/>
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
											<Typography variant='body2'>{okr.dueCycle ? `Cycle ${okr.dueCycle}` : ''}</Typography>
										</Box>
									</ListItem>
									<ListItem className='okr-col4'>
										<OkrProgressBar okr={kr} type={'kr'} />
									</ListItem>
								</List>
							</Box>
						</Box>
					))}
					{okr.isNewKey && (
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
					)}
					<Box className='key-result-action'>
						<OKRButton className='add-key-btn' icon={<AddIconSvg />} text={'Add Key Result'} />
					</Box>
				</Collapse>
			</Box>
		</Box>
	);
};
