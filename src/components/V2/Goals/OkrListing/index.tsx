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
		fetchDashboardList,
	} = props;
	const [openCard, setOpenCard] = useState<boolean>(false);
	const [openCalender, setOpenCalender] = useState<boolean>(false);
	const showCard = (_event: any) => {
		_event.preventDefault();
		_event.stopPropagation();
		setOpenCard(!openCard);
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
							fetchDashboardList={fetchDashboardList}
						/>
					)}
				</Fragment>
			)}
			<OkrListingHead />
			<Box className='my-obj-listing'>
				<Box className='my-obj-listing-content'>
					<Box className='my-obj-listing-inner' onClick={showCard}>
						<Box className='okr-head'>
							<List component='ul'>
								<ListItem className='okr-col1 okr-drag-wrap'>
									<Box className='okr-objective'>
										<DragIndicator />
										<Box>
											<Tooltip title='test data' arrow>
												<Typography variant='h4'>test data</Typography>
											</Tooltip>
										</Box>
									</Box>
									<Box className='okr-keys card-toggle'>
										<OKRButton className='btn3 btn-collapsed' icon={<RightArrowIcon />} text={'03 Key Results'} />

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
										<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
									</Box>
								</ListItem>
								<ListItem className='okr-col4'>
									<OkrProgressBar />
								</ListItem>
							</List>
						</Box>
						<Collapse className='okr-keys-listing' in={openCard}>
							<Box className='my-obj-listing-content kr-listing-content'>
								<Box className='my-obj-listing-inner'>
									<List component='ul'>
										<ListItem className='okr-col1 okr-drag-wrap'>
											<Box className='okr-objective'>
												<DragIndicator />
												<Box>
													<Tooltip title='test data' arrow>
														<Typography variant='h4'>test data</Typography>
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
												<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
											</Box>
										</ListItem>
										<ListItem className='okr-col4'>
											<OkrProgressBar />
										</ListItem>
									</List>
								</Box>
							</Box>

							<Box className='my-obj-listing-content kr-listing-content orphen-kr'>
								<Box className='my-obj-listing-inner'>
									<List component='ul'>
										<ListItem className='okr-col1 okr-drag-wrap'>
											<Box className='okr-objective'>
												<DragIndicator />
												<Box>
													<Tooltip title='test data' arrow>
														<Typography variant='h4'>test data</Typography>
													</Tooltip>
												</Box>
											</Box>
											<Box className='okr-keys card-toggle'>
												<OKRButton className='btn3  btn3-gray btn-collapsed' icon={<LinkIcon />} text={'Key Result'} />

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
												<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
											</Box>
										</ListItem>
										<ListItem className='okr-col4'>
											<OkrProgressBar />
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
				<Box className='my-obj-listing-content kr-listing-content orphen-kr'>
					<Box className='my-obj-listing-inner'>
						<List component='ul'>
							<ListItem className='okr-col1 okr-drag-wrap'>
								<Box className='okr-objective'>
									<DragIndicator />
									<Box>
										<Tooltip title='test data' arrow>
											<Typography variant='h4'>test data</Typography>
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
									<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
								</Box>
							</ListItem>
							<ListItem className='okr-col4'>
								<OkrProgressBar />
							</ListItem>
						</List>

						<Collapse className='okr-keys-listing'>test</Collapse>
					</Box>
				</Box>
				<Box className='my-obj-listing-content save-as-draft'>
					<Box className='my-obj-listing-inner' onClick={showCard}>
						<Box className='okr-head'>
							<List component='ul'>
								<ListItem className='okr-col1 okr-drag-wrap'>
									<Box className='okr-objective'>
										<DragIndicator />
										<Box>
											<Tooltip title='test data' arrow>
												<Typography variant='h4'>test data</Typography>
											</Tooltip>
										</Box>
									</Box>
									<Box className='okr-keys card-toggle'>
										<OKRButton className='btn3 btn-collapsed' icon={<RightArrowIcon />} text={'03 Key Results'} />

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
										<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
									</Box>
								</ListItem>
								<ListItem className='okr-col4'>
									<OkrProgressBar />
								</ListItem>
							</List>
						</Box>
						<Collapse className='okr-keys-listing' in={openCard}>
							<Box className='my-obj-listing-content kr-listing-content'>
								<Box className='my-obj-listing-inner'>
									<List component='ul'>
										<ListItem className='okr-col1 okr-drag-wrap'>
											<Box className='okr-objective'>
												<DragIndicator />
												<Box>
													<Tooltip title='test data' arrow>
														<Typography variant='h4'>test data</Typography>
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
												<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
											</Box>
										</ListItem>
										<ListItem className='okr-col4'>
											<OkrProgressBar />
										</ListItem>
									</List>
								</Box>
							</Box>

							<Box className='my-obj-listing-content kr-listing-content orphen-kr'>
								<Box className='my-obj-listing-inner'>
									<List component='ul'>
										<ListItem className='okr-col1 okr-drag-wrap'>
											<Box className='okr-objective'>
												<DragIndicator />
												<Box>
													<Tooltip title='test data' arrow>
														<Typography variant='h4'>test data</Typography>
													</Tooltip>
												</Box>
											</Box>
											<Box className='okr-keys card-toggle'>
												<OKRButton className='btn3  btn3-gray btn-collapsed' icon={<LinkIcon />} text={'Key Result'} />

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
												<Typography variant='body2'>{`Cycle Q1, 2021`}</Typography>
											</Box>
										</ListItem>
										<ListItem className='okr-col4'>
											<OkrProgressBar />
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
							<Box className='save-draft-actions' display='flex' justifyContent='space-between' alignItems='center'>
								<Box className=''></Box>
								<Box className=''></Box>
							</Box>
						</Collapse>
					</Box>
				</Box>
				<NoListFound />
			</Box>
		</Fragment>
	);
};
