import React, { useEffect, useState } from 'react';
import {
	Box,
	Typography,
	FormControl,
	InputLabel,
	Avatar,
	TextField,
	Tabs,
	Tab,
	FormLabel,
	InputAdornment,
	Collapse,
	Checkbox,
	Tooltip,
	FormControlLabel,
	Switch,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DueDateIcon, SearchIcon } from '../../../config/svg/CommonSvg';
import ReactDateRangePicker from '../..//Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';
import { RightArrowIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { UpArrowIcon } from '../../../config/svg/ArrowSvg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import noRecordFound from '../../../images/search-placeholder.svg';

export const MomDrawer = (props: any) => {
	const { t } = useTranslation();
	const [select1on1Tab, setSelect1on1Tab] = useState<any>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setSelect1on1Tab(newValue);
	};
	const [collapse, setCollapse] = useState<boolean>(true);
	function a11yProps(index: number) {
		return {
			id: `1-on-1-tab-${index}`,
			'aria-controls': `1-on-1-tabpanel-${index}`,
		};
	}
	const handleToggle = () => {
		setCollapse(!collapse);
	};
	return (
		<>
			<Tabs className='okr-tabs drawer-tabs' value={select1on1Tab} onChange={handleTabChange} aria-label='Admin Tabs'>
				<Tab label={t('meetings')} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel drawer-mom-meeting-panel'>
				<OKRButton icon={<UpArrowIcon />} className={'scroll-to-top'} text={'Top'} />
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-input-field'>
						<Box className='mom-head'>
							<Box className='mom-head-right'>
								<Box className='range-selector-calender'>
									<ReactDateRangePicker
										type={'ContributorList'}
										selectedCycleDetails={'Feb 14, 2023 - Feb 28, 2023'}
										startDateValue={new Date()}
										endDateValue={new Date()}
										minimumDate={new Date()}
										maximumDate={new Date()}
										// handleDateSelection={(range, start, end, selectionType, isCycleChanged) => {
										// 	range && setIsDateRangeChanged(true);
										// 	range && setSelectedDateRange(range);
										// }}
										isDateRangeTextFieldVisible={true}
										isOnlyDueDateVisible={false}
										allCycleDetails={[]}
										isCycleVisible={false}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.ONE}
										selectionType={'range'}
										selectedDateRange={{}}
										setSelectedDateRange={(e: any) => {}}
									/>
								</Box>
								<Box className='user-search'>
									<TextField
										className='search-text-field'
										id='user-src-field'
										placeholder={t('searchPeople')}
										fullWidth
										value={''}
										InputProps={{
											startAdornment: (
												<InputAdornment position='start'>
													<SearchIcon />
												</InputAdornment>
											),
										}}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-input-field'>
							<Box className='search-no-record-global'>
								<Box className='no-record-message'>
									<Typography variant='h2' component='h2'>
										{t('NoRecord')}
									</Typography>
									<Typography variant='h6' className='no-sentence-case'>
										{t('searchHighlightNotFound')}
									</Typography>
									<AnimatedIcon
										className=''
										width='230'
										type='image/svg+xml'
										alt={t('globalSearchNoRecord')}
										imagePath={noRecordFound}
									/>
								</Box>
							</Box>
							<Box className='mom-meeting-list'>
								<Box className='mom-meeting-head'>
									<Typography variant='body2'>{t('momLastMonths')}</Typography>
									<Typography variant='body2'>{t('momDateSelected')}</Typography>
								</Box>
								{/* tile repeat start */}
								<Box className='mom-meeting-list-row'>
									<Box
										className={`mom-meeting-list-head ${collapse ? 'expand-head' : 'collapse-head'}`}
										onClick={() => handleToggle()}
									>
										<Box className='mom-meeting-list-head-inner'>
											<Box className={`rotating-arrow ${collapse ? 'expand' : 'collapse'}`}>
												<RightArrowIcon />
											</Box>
											<Box className='mom-meeting-title'>
												<Typography>This plan will give you all the tools</Typography>
												<Typography variant='h6'>Dec 15, 2022</Typography>
											</Box>
										</Box>
									</Box>
									<Collapse className='mom-meeting-list-content' in={collapse}>
										{/* self user start here*/}
										<Box className='meeting-participant-info'>
											<Box className='participants-user-head'>
												<Box className='user-info v-center'>
													<Box className='user-img'>
														<Avatar>SG</Avatar>
													</Box>
													<Box className='user-info-details'>
														<Typography variant='h4'>Smrita Gupta</Typography>
													</Box>
													<Typography className='owner-chip'>{t('mySelfTab')}</Typography>
												</Box>
												<OKRButton
													className={'btn-link-type1'}
													title={t('copyNotesClipboard')}
													text={t('copyClipboard')}
													icon={''}
												/>
											</Box>
											<Box className='participants-notes-section'>
												{/* user notes start here */}
												<Box className='participants-user-notes'>
													<Box className='long-text'>
														Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
														been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
														galley of type and scrambled it to make a type specimen book. It has survived not only five
														centuries, but also the leap into electronic typesetting, remaining essentially unchanged
													</Box>
												</Box>
												{/* user notes end here */}
												{/* private notes start here */}
												<Box className='participants-private-head'>
													<Typography variant='h6'>Private Notes</Typography>
													<OKRButton
														className={'btn-link-type1'}
														title={t('copyNotesClipboard')}
														text={t('copyClipboard')}
														icon={''}
													/>
												</Box>
												<Box className='participants-private-notes'>
													<Box className='long-text'>
														Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
														been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
														galley of type and scrambled it to make a type specimen book. It has survived not only five
														centuries, but also the leap into electronic typesetting, remaining essentially unchanged
														Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
														been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
														galley of type and scrambled it to make a type specimen book. It has survived not only five
														centuries, but also the leap into electronic typesetting, remaining essentially unchanged
													</Box>
												</Box>
												{/* private notes start here */}
											</Box>
											<Box className='participants-task-section'>
												<Box className='task-count-head'>
													<Typography variant='h6'>0 of 1 Task(s) Completed</Typography>
												</Box>
												<Box className='participants-task-list'>
													{/* task row repeat start here */}
													<Box className='task-row'>
														<Box className='col-1 task-info'>
															<Box className='task-title'>
																<Checkbox
																	className='task-checkbox'
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	aria-label='Task Checkbox'
																/>
																<Typography variant='subtitle1' component={'p'}>
																	{
																		'Conducting user research through interviews, surveys, and usability tests is a critical part of this process.'
																	}
																</Typography>
															</Box>
															<Box className='task-due-date'>
																<Typography variant='h6'>
																	<DueDateIcon />
																	Jun 7, 2023
																</Typography>
															</Box>
														</Box>
														<Box className='col-2 task-assigned-user'>
															<Tooltip arrow title={'user name'}>
																<Avatar>SE</Avatar>
															</Tooltip>
														</Box>
														<Box className='col-3 task-copy'>
															<Tooltip arrow title={t('copyCurrentMeeting')}>
																<FormControlLabel
																	control={
																		<Switch
																		//checked={okrToggle.indexOf(item.objectiveId) !== -1}
																		//onChange={(e) => handleOkrToggle(e, item)}
																		/>
																	}
																	label={''}
																/>
															</Tooltip>
														</Box>
													</Box>
													{/* task row repeat end here */}
													{/* task row repeat start here */}
													<Box className='task-row'>
														<Box className='col-1 task-info'>
															<Box className='task-title'>
																<Checkbox
																	className='task-checkbox'
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	aria-label='Task Checkbox'
																/>
																<Typography variant='subtitle1' component={'p'}>
																	{
																		'Conducting user research through interviews, surveys, and usability tests is a critical part of this process.'
																	}
																</Typography>
															</Box>
															<Box className='task-due-date'>
																<Typography variant='h6'>
																	<DueDateIcon />
																	Jun 7, 2023
																</Typography>
															</Box>
														</Box>
														<Box className='col-2 task-assigned-user'>
															<Tooltip arrow title={'user name'}>
																<Avatar>SE</Avatar>
															</Tooltip>
														</Box>
														<Box className='col-3 task-copy'>
															<Tooltip arrow title={t('copyCurrentMeeting')}>
																<FormControlLabel
																	control={
																		<Switch
																		//checked={okrToggle.indexOf(item.objectiveId) !== -1}
																		//onChange={(e) => handleOkrToggle(e, item)}
																		/>
																	}
																	label={''}
																/>
															</Tooltip>
														</Box>
													</Box>
													{/* task row repeat end here */}
												</Box>
											</Box>
										</Box>
										{/* self user end here*/}
										{/* other user start here*/}
										<Box className='meeting-participant-info'>
											<Box className='participants-user-head'>
												<Box className='user-info v-center'>
													<Box className='user-img'>
														<Avatar>SG</Avatar>
													</Box>
													<Box className='user-info-details'>
														<Typography variant='h4'>Other user</Typography>
													</Box>
												</Box>
												<OKRButton
													className={'btn-link-type1'}
													title={t('copyNotesClipboard')}
													text={t('copyClipboard')}
													icon={''}
												/>
											</Box>
											<Box className='participants-notes-section'>
												{/* user notes start here */}
												<Box className='participants-user-notes'>
													<Box className='long-text'>
														Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
														been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
														galley of type and scrambled it to make a type specimen book. It has survived not only five
														centuries, but also the leap into electronic typesetting, remaining essentially unchanged
													</Box>
												</Box>
												{/* user notes end here */}
											</Box>
											<Box className='participants-task-section'>
												<Box className='task-count-head'>
													<Typography variant='h6'>0 of 1 Task(s) Completed</Typography>
												</Box>
												<Box className='participants-task-list'>
													{/* task row repeat start here */}
													<Box className='task-row'>
														<Box className='col-1 task-info'>
															<Box className='task-title'>
																<Checkbox
																	className='task-checkbox'
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	aria-label='Task Checkbox'
																/>
																<Typography variant='subtitle1' component={'p'}>
																	{
																		'Conducting user research through interviews, surveys, and usability tests is a critical part of this process.'
																	}
																</Typography>
															</Box>
															<Box className='task-due-date'>
																<Typography variant='h6'>
																	<DueDateIcon />
																	Jun 7, 2023
																</Typography>
															</Box>
														</Box>
														<Box className='col-2 task-assigned-user'>
															<Tooltip arrow title={'user name'}>
																<Avatar>SE</Avatar>
															</Tooltip>
														</Box>
														<Box className='col-3 task-copy'>
															<Tooltip arrow title={t('copyCurrentMeeting')}>
																<FormControlLabel
																	control={
																		<Switch
																		//checked={okrToggle.indexOf(item.objectiveId) !== -1}
																		//onChange={(e) => handleOkrToggle(e, item)}
																		/>
																	}
																	label={''}
																/>
															</Tooltip>
														</Box>
													</Box>
													{/* task row repeat end here */}
													{/* task row repeat start here */}
													<Box className='task-row'>
														<Box className='col-1 task-info'>
															<Box className='task-title'>
																<Checkbox
																	className='task-checkbox'
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	aria-label='Task Checkbox'
																/>
																<Typography variant='subtitle1' component={'p'}>
																	{
																		'Conducting user research through interviews, surveys, and usability tests is a critical part of this process.'
																	}
																</Typography>
															</Box>
															<Box className='task-due-date'>
																<Typography variant='h6'>
																	<DueDateIcon />
																	Jun 7, 2023
																</Typography>
															</Box>
														</Box>
														<Box className='col-2 task-assigned-user'>
															<Tooltip arrow title={'user name'}>
																<Avatar>SE</Avatar>
															</Tooltip>
														</Box>
														<Box className='col-3 task-copy'>
															<Tooltip arrow title={t('copyCurrentMeeting')}>
																<FormControlLabel
																	control={
																		<Switch
																		//checked={okrToggle.indexOf(item.objectiveId) !== -1}
																		//onChange={(e) => handleOkrToggle(e, item)}
																		/>
																	}
																	label={''}
																/>
															</Tooltip>
														</Box>
													</Box>
													{/* task row repeat end here */}
												</Box>
											</Box>
										</Box>
										{/* other user end here*/}
									</Collapse>
								</Box>
								{/* tile repeat end */}
								{/* tile repeat start */}
								<Box className='mom-meeting-list-row'>
									<Box
										className={`mom-meeting-list-head ${collapse ? 'expand-head' : 'collapse-head'}`}
										onClick={() => handleToggle()}
									>
										<Box className='mom-meeting-list-head-inner'>
											<Box className={`rotating-arrow ${collapse ? 'expand' : 'collapse'}`}>
												<RightArrowIcon />
											</Box>
											<Box className='mom-meeting-title'>
												<Typography>Feedback and Coaching Session</Typography>
												<Typography variant='h6'>Dec 15, 2022</Typography>
											</Box>
										</Box>
									</Box>
									<Collapse className='mom-meeting-list-content' in={collapse}>
										{/* self user start here*/}
										<Box className='meeting-participant-info'>
											<Box className='participants-user-head'>
												<Box className='user-info v-center'>
													<Box className='user-img'>
														<Avatar>SG</Avatar>
													</Box>
													<Box className='user-info-details'>
														<Typography variant='h4'>Smrita Gupta</Typography>
													</Box>
													<Typography className='owner-chip'>{t('mySelfTab')}</Typography>
												</Box>
												<OKRButton
													className={'btn-link-type1'}
													title={t('copyNotesClipboard')}
													text={t('copyClipboard')}
													icon={''}
												/>
											</Box>
											<Box className='participants-notes-section'>
												{/* user notes start here */}
												<Box className='participants-user-notes'>
													<Box className='long-text'>
														Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
														been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
														galley of type and scrambled it to make a type specimen book. It has survived not only five
														centuries, but also the leap into electronic typesetting, remaining essentially unchanged
													</Box>
												</Box>
												{/* user notes end here */}
												{/* private notes start here */}
												<Box className='participants-private-head'>
													<Typography variant='h6'>Private Notes</Typography>
													<OKRButton
														className={'btn-link-type1'}
														title={t('copyNotesClipboard')}
														text={t('copyClipboard')}
														icon={''}
													/>
												</Box>
												<Box className='participants-private-notes'>
													<Box className='long-text'>
														Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
														been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
														galley of type and scrambled it to make a type specimen book. It has survived not only five
														centuries, but also the leap into electronic typesetting, remaining essentially unchanged
														Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
														been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
														galley of type and scrambled it to make a type specimen book. It has survived not only five
														centuries, but also the leap into electronic typesetting, remaining essentially unchanged
													</Box>
												</Box>
												{/* private notes start here */}
											</Box>
											<Box className='participants-task-section'>
												<Box className='task-count-head'>
													<Typography variant='h6'>0 of 1 Task(s) Completed</Typography>
												</Box>
												<Box className='participants-task-list'>
													{/* task row repeat start here */}
													<Box className='task-row'>
														<Box className='col-1 task-info'>
															<Box className='task-title'>
																<Checkbox
																	className='task-checkbox'
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	aria-label='Task Checkbox'
																/>
																<Typography variant='subtitle1' component={'p'}>
																	{
																		'Conducting user research through interviews, surveys, and usability tests is a critical part of this process.'
																	}
																</Typography>
															</Box>
															<Box className='task-due-date'>
																<Typography variant='h6'>
																	<DueDateIcon />
																	Jun 7, 2023
																</Typography>
															</Box>
														</Box>
														<Box className='col-2 task-assigned-user'>
															<Tooltip arrow title={'user name'}>
																<Avatar>SE</Avatar>
															</Tooltip>
														</Box>
														<Box className='col-3 task-copy'>
															<Tooltip arrow title={t('copyCurrentMeeting')}>
																<FormControlLabel
																	control={
																		<Switch
																		//checked={okrToggle.indexOf(item.objectiveId) !== -1}
																		//onChange={(e) => handleOkrToggle(e, item)}
																		/>
																	}
																	label={''}
																/>
															</Tooltip>
														</Box>
													</Box>
													{/* task row repeat end here */}
													{/* task row repeat start here */}
													<Box className='task-row'>
														<Box className='col-1 task-info'>
															<Box className='task-title'>
																<Checkbox
																	className='task-checkbox'
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	aria-label='Task Checkbox'
																/>
																<Typography variant='subtitle1' component={'p'}>
																	{
																		'Conducting user research through interviews, surveys, and usability tests is a critical part of this process.'
																	}
																</Typography>
															</Box>
															<Box className='task-due-date'>
																<Typography variant='h6'>
																	<DueDateIcon />
																	Jun 7, 2023
																</Typography>
															</Box>
														</Box>
														<Box className='col-2 task-assigned-user'>
															<Tooltip arrow title={'user name'}>
																<Avatar>SE</Avatar>
															</Tooltip>
														</Box>
														<Box className='col-3 task-copy'>
															<Tooltip arrow title={t('copyCurrentMeeting')}>
																<FormControlLabel
																	control={
																		<Switch
																		//checked={okrToggle.indexOf(item.objectiveId) !== -1}
																		//onChange={(e) => handleOkrToggle(e, item)}
																		/>
																	}
																	label={''}
																/>
															</Tooltip>
														</Box>
													</Box>
													{/* task row repeat end here */}
												</Box>
											</Box>
										</Box>
										{/* self user end here*/}
										{/* other user start here*/}
										<Box className='meeting-participant-info'>
											<Box className='participants-user-head'>
												<Box className='user-info v-center'>
													<Box className='user-img'>
														<Avatar>SG</Avatar>
													</Box>
													<Box className='user-info-details'>
														<Typography variant='h4'>Other user</Typography>
													</Box>
												</Box>
												<OKRButton
													className={'btn-link-type1'}
													title={t('copyNotesClipboard')}
													text={t('copyClipboard')}
													icon={''}
												/>
											</Box>
											<Box className='participants-notes-section'>
												{/* user notes start here */}
												<Box className='participants-user-notes'>
													<Box className='long-text'>
														Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
														been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
														galley of type and scrambled it to make a type specimen book. It has survived not only five
														centuries, but also the leap into electronic typesetting, remaining essentially unchanged
													</Box>
												</Box>
												{/* user notes end here */}
											</Box>
											<Box className='participants-task-section'>
												<Box className='task-count-head'>
													<Typography variant='h6'>0 of 1 Task(s) Completed</Typography>
												</Box>
												<Box className='participants-task-list'>
													{/* task row repeat start here */}
													<Box className='task-row'>
														<Box className='col-1 task-info'>
															<Box className='task-title'>
																<Checkbox
																	className='task-checkbox'
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	aria-label='Task Checkbox'
																/>
																<Typography variant='subtitle1' component={'p'}>
																	{
																		'Conducting user research through interviews, surveys, and usability tests is a critical part of this process.'
																	}
																</Typography>
															</Box>
															<Box className='task-due-date'>
																<Typography variant='h6'>
																	<DueDateIcon />
																	Jun 7, 2023
																</Typography>
															</Box>
														</Box>
														<Box className='col-2 task-assigned-user'>
															<Tooltip arrow title={'user name'}>
																<Avatar>SE</Avatar>
															</Tooltip>
														</Box>
														<Box className='col-3 task-copy'>
															<Tooltip arrow title={t('copyCurrentMeeting')}>
																<FormControlLabel
																	control={
																		<Switch
																		//checked={okrToggle.indexOf(item.objectiveId) !== -1}
																		//onChange={(e) => handleOkrToggle(e, item)}
																		/>
																	}
																	label={''}
																/>
															</Tooltip>
														</Box>
													</Box>
													{/* task row repeat end here */}
													{/* task row repeat start here */}
													<Box className='task-row'>
														<Box className='col-1 task-info'>
															<Box className='task-title'>
																<Checkbox
																	className='task-checkbox'
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	aria-label='Task Checkbox'
																/>
																<Typography variant='subtitle1' component={'p'}>
																	{
																		'Conducting user research through interviews, surveys, and usability tests is a critical part of this process.'
																	}
																</Typography>
															</Box>
															<Box className='task-due-date'>
																<Typography variant='h6'>
																	<DueDateIcon />
																	Jun 7, 2023
																</Typography>
															</Box>
														</Box>
														<Box className='col-2 task-assigned-user'>
															<Tooltip arrow title={'user name'}>
																<Avatar>SE</Avatar>
															</Tooltip>
														</Box>
														<Box className='col-3 task-copy'>
															<Tooltip arrow title={t('copyCurrentMeeting')}>
																<FormControlLabel
																	control={
																		<Switch
																		//checked={okrToggle.indexOf(item.objectiveId) !== -1}
																		//onChange={(e) => handleOkrToggle(e, item)}
																		/>
																	}
																	label={''}
																/>
															</Tooltip>
														</Box>
													</Box>
													{/* task row repeat end here */}
												</Box>
											</Box>
										</Box>
										{/* other user end here*/}
									</Collapse>
								</Box>
								{/* tile repeat end */}
							</Box>
						</Box>
					</Box>
				</form>
			</Box>
		</>
	);
};
