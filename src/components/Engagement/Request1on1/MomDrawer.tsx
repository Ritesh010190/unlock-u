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
import { ContentCopyIcon, DueDateIcon, SearchIcon } from '../../../config/svg/CommonSvg';
import ReactDateRangePicker from '../..//Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';
import { CrossIcon, RightArrowIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { UpArrowIcon } from '../../../config/svg/ArrowSvg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import noRecordFound from '../../../images/search-placeholder.svg';
import { getAllMomDetails } from '../../../action/oneOnOneRequest';
import { useDispatch, useSelector } from 'react-redux';
import { formatOneOnOneRequestDate, getMonthDateYear, getUserDetails, getUserName } from '../../../config/utils';
import noRecordImg from '../../../images/no-found-notes.svg';
export const MomDrawer = (props: any) => {
	const { loader, setLoader, currentMeetingDetails } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { userSelectedCycle } = useSelector((state: any) => state.commonReducer);
	const currentDate = new Date();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 3);

	const userDetail = getUserDetails();

	const [select1on1Tab, setSelect1on1Tab] = useState<any>(0);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [isDateRangeChanged, setIsDateRangeChanged] = useState<boolean>(false);
	const [momDetails, setMomDetails] = useState<any>(null);
	const [searchText, setSearchText] = useState<any>('');
	const [expandedList, setExpandedList] = useState<any[]>([]);

	useEffect(() => {
		if (selectedDateRange) {
			getAllMomDetailsAPICall();
			setSearchText('');
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedDateRange]);

	const getAllMomDetailsAPICall = async (searchTextValue = '') => {
		try {
			setLoader(true);
			const startDate = selectedDateRange?.start?._d || new Date();
			const endDate = selectedDateRange?.end?._d || new Date();
			const requestPayload = {
				pageIndex: 1,
				pageSize: Enums.MAX_USER_SIZE,
				sortingText: '',
				order: '',
				finder: searchTextValue ? [searchTextValue] : [],
				startDate: formatOneOnOneRequestDate(startDate),
				endDate: formatOneOnOneRequestDate(endDate),
				oneToOneDetailId: currentMeetingDetails?.oneToOneDetailId || 0,
				employeeId: userDetail?.employeeId || 0,
			};
			const resp: any = await dispatch(getAllMomDetails(requestPayload));
			if (resp && resp?.data && resp?.data?.status === Enums.STATUS_SUCCESS) {
				const { entity } = resp?.data || {};
				const { results } = entity || {};
				setMomDetails(results && results.length ? results : []);
				setLoader(false);
			} else {
				setMomDetails([]);
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			setMomDetails([]);
			setLoader(false);
		}
	};
	const handleTabChange = (event: any, newValue: Number) => {
		setSelect1on1Tab(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `1-on-1-tab-${index}`,
			'aria-controls': `1-on-1-tabpanel-${index}`,
		};
	}
	const handleManageDepartment = (e: any, departmentId: number) => {
		let list = Object.assign([], expandedList);
		const elementIndex = list.indexOf(departmentId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			list.push(departmentId);
		}
		setExpandedList(list);
	};
	const handleSearchChange = (e: any) => {
		const { value } = e?.target || {};
		setSearchText(value && value.trim() ? value : '');
	};
	const clearSearchText = (e: any) => {
		setSearchText('');
		getAllMomDetailsAPICall();
	};
	const handleSearchTextOnEnter = (e: any) => {
		if (e.keyCode === 13 && searchText && searchText.trim() !== '') {
			getAllMomDetailsAPICall(searchText);
		}
	};
	const handleCopyToClipBoard = (e: any, text: any, type: string) => {
		console.log('handleCopyToClipBoard ===> ', text, type);
	};
	const handleTaskCopyClick = (e: any, task: any, type: string) => {
		console.log('handleTaskCopyClick ===> ', task, type);
	};
	const RenderSelfDetails = ({ record, type }: any) => {
		let publicNotes = '';
		let privateNotes = '';
		const {
			requestedTo,
			requestedToEmployee,
			requestedToNotes,
			requestedToTasks,
			requestedFrom,
			requestedFromEmployee,
			requestedFromNotes,
			requestedFromTasks,
		} = record || {};
		let myDetails = requestedFromEmployee;
		let myNotes = requestedFromNotes;
		let myTasks = requestedFromTasks;
		let otherDetails = requestedToEmployee;
		let otherNotes = requestedToNotes;
		let otherTasks = requestedToTasks;
		if (userDetail?.employeeId === requestedTo) {
			myDetails = requestedToEmployee;
			myNotes = requestedToNotes;
			myTasks = requestedToTasks;
		} else {
			myDetails = requestedFromEmployee;
			myNotes = requestedFromNotes;
			myTasks = requestedFromTasks;
		}
		if (userDetail?.employeeId !== requestedTo) {
			otherDetails = requestedToEmployee;
			otherNotes = requestedToNotes;
			otherTasks = requestedToTasks;
		} else {
			otherDetails = requestedFromEmployee;
			otherNotes = requestedFromNotes;
			otherTasks = requestedFromTasks;
		}

		myNotes &&
			myNotes.length &&
			myNotes.forEach((item: any) => {
				if (item?.isPrivate) {
					privateNotes = item?.description;
				} else {
					publicNotes = item?.description;
				}
			});
		const completedTasks = myTasks && myTasks.length ? myTasks.filter((item: any) => item?.isCompleted) : [];

		return (
			<>
				<Box className='meeting-participant-info'>
					<Box className='participants-user-head'>
						<Box className='user-info v-center'>
							<Box className='user-img'>
								{Boolean(myDetails?.imagePath) ? (
									<Avatar className='avatar-default' alt={myDetails?.employeeName} src={myDetails?.imagePath} />
								) : (
									<Avatar>{getUserName({ firstName: '', lastName: '', fullName: myDetails?.employeeName })}</Avatar>
								)}
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>{myDetails?.employeeName || ''}</Typography>
							</Box>
							<Typography className='owner-chip'>{t('mySelfTab')}</Typography>
						</Box>
						{publicNotes ? (
							<OKRButton
								handleClick={(e: any) => handleCopyToClipBoard(e, publicNotes, type)}
								className={'btn-link-type1'}
								title={t('copyNotesClipboard')}
								text={t('copyClipboard')}
								icon={<ContentCopyIcon />}
							/>
						) : null}
					</Box>
					<Box className='participants-notes-section'>
						{publicNotes ? (
							<Box className='participants-user-notes'>
								<Box className='long-text' dangerouslySetInnerHTML={{ __html: publicNotes }} />
							</Box>
						) : (
							<Box className='participants-no-data'>
								<Box className='no-task-img'>
									<AnimatedIcon
										className='no-record-img'
										width={'100'}
										type='image/svg+xml'
										alt={'No Task'}
										imagePath={noRecordImg}
									/>
								</Box>
								<Box className='no-task-content'>
									<Typography variant='h6'>{t('No notes created')}</Typography>
								</Box>
							</Box>
						)}

						<Box className='participants-private-head'>
							<Typography variant='h6'>Private Notes</Typography>
							{privateNotes ? (
								<OKRButton
									handleClick={(e: any) => handleCopyToClipBoard(e, privateNotes, type)}
									className={'btn-link-type1'}
									title={t('copyNotesClipboard')}
									text={t('copyClipboard')}
									icon={<ContentCopyIcon />}
								/>
							) : null}
						</Box>

						{privateNotes ? (
							<Box className='participants-private-notes'>
								<Box className='long-text' dangerouslySetInnerHTML={{ __html: privateNotes }} />
							</Box>
						) : (
							<Box className='participants-no-data'>
								<Box className='no-task-img'>
									<AnimatedIcon
										className='no-record-img'
										width={'100'}
										type='image/svg+xml'
										alt={'No Task'}
										imagePath={noRecordImg}
									/>
								</Box>
								<Box className='no-task-content'>
									<Typography variant='h6'>{t('No private notes available')}</Typography>
								</Box>
							</Box>
						)}
					</Box>
					{myTasks && myTasks?.length ? (
						<Box className='participants-task-section'>
							<Box className='task-count-head'>
								<Typography variant='h6'>
									{completedTasks?.length || 0} of {myTasks?.length || 0} Task(s) Completed
								</Typography>
							</Box>
							<Box className='participants-task-list'>
								{myTasks?.map((item: any) => (
									<Box className='task-row'>
										<Box className='col-1 task-info'>
											<Box className='task-title'>
												<Checkbox
													disabled
													checked={item?.isCompleted || false}
													className='task-checkbox'
													icon={<BorderCheckboxIcon />}
													checkedIcon={<CheckedIcon />}
													aria-label='Task Checkbox'
												/>
												<Typography variant='subtitle1' component={'p'}>
													{item?.taskName || ''}
												</Typography>
											</Box>
											<Box className='task-due-date'>
												<Typography variant='h6'>
													<DueDateIcon />
													{getMonthDateYear(item?.dueDate)}
												</Typography>
											</Box>
										</Box>
										<Box className='col-2 task-assigned-user'>
											<Tooltip arrow title={item?.employeeName || ''}>
												{Boolean(item?.imagePath) ? (
													<Avatar className='avatar-default' alt={item?.employeeName} src={item?.imagePath} />
												) : (
													<Avatar>{getUserName({ firstName: '', lastName: '', fullName: item?.employeeName })}</Avatar>
												)}
											</Tooltip>
										</Box>
										<Box className='col-3 task-copy'>
											<Tooltip arrow title={t('copyCurrentMeeting')}>
												<FormControlLabel
													control={
														<Switch
															//checked={okrToggle.indexOf(item.objectiveId) !== -1}
															onChange={(e) => handleTaskCopyClick(e, item, type)}
														/>
													}
													label={''}
												/>
											</Tooltip>
										</Box>
									</Box>
								))}
							</Box>
						</Box>
					) : (
						<Box className='participants-task-section'>
							<Box className='task-count-head'>
								<Typography variant='h6'>{'Task(s)'}</Typography>
							</Box>
							<Box className='participants-no-data'>
								<Box className='no-task-img'>
									<AnimatedIcon
										className='no-record-img'
										width={'100'}
										type='image/svg+xml'
										alt={'No Task'}
										imagePath={noRecordImg}
									/>
								</Box>
								<Box className='no-task-content'>
									<Typography variant='h6'>{t('No tasks created')}</Typography>
								</Box>
							</Box>
						</Box>
					)}
				</Box>

				<RenderOthersDetail
					record={record}
					type={'Other'}
					myDetails={otherDetails}
					myNotes={otherNotes}
					myTasks={otherTasks}
				/>
			</>
		);
	};
	const RenderOthersDetail = ({ record, type, myDetails, myNotes, myTasks }: any) => {
		let publicNotes = '';
		let privateNotes = '';

		myNotes &&
			myNotes.length &&
			myNotes.forEach((item: any) => {
				if (item?.isPrivate) {
					privateNotes = item?.description;
				} else {
					publicNotes = item?.description;
				}
			});
		const completedTasks = myTasks && myTasks.length ? myTasks.filter((item: any) => item?.isCompleted) : [];

		return (
			<Box className='meeting-participant-info'>
				<Box className='participants-user-head'>
					<Box className='user-info v-center'>
						<Box className='user-img'>
							{Boolean(myDetails?.imagePath) ? (
								<Avatar className='avatar-default' alt={myDetails?.employeeName} src={myDetails?.imagePath} />
							) : (
								<Avatar>{getUserName({ firstName: '', lastName: '', fullName: myDetails?.employeeName })}</Avatar>
							)}
						</Box>
						<Box className='user-info-details'>
							<Typography variant='h4'>{myDetails?.employeeName || ''}</Typography>
						</Box>
					</Box>
					{publicNotes ? (
						<OKRButton
							handleClick={(e: any) => handleCopyToClipBoard(e, publicNotes, type)}
							className={'btn-link-type1'}
							title={t('copyNotesClipboard')}
							text={t('copyClipboard')}
							icon={<ContentCopyIcon />}
						/>
					) : null}
				</Box>
				<Box className='participants-notes-section'>
					{publicNotes ? (
						<Box className='participants-user-notes'>
							<Box className='long-text' dangerouslySetInnerHTML={{ __html: publicNotes }} />
						</Box>
					) : (
						<Box className='participants-no-data'>
							<Box className='no-task-img'>
								<AnimatedIcon
									className='no-record-img'
									width={'100'}
									type='image/svg+xml'
									alt={'No Task'}
									imagePath={noRecordImg}
								/>
							</Box>
							<Box className='no-task-content'>
								<Typography variant='h6'>{t('No notes created')}</Typography>
							</Box>
						</Box>
					)}

					{/* <Box className='participants-private-head'>
						<Typography variant='h6'>Private Notes</Typography>
						{privateNotes ? (
							<OKRButton
								handleClick={(e: any) => handleCopyToClipBoard(e, privateNotes, type)}
								className={'btn-link-type1'}
								title={t('copyNotesClipboard')}
								text={t('copyClipboard')}
								icon={<ContentCopyIcon />}
							/>
						) : null}
					</Box>

					{privateNotes ? (
						<Box className='participants-private-notes'>
							<Box className='long-text' dangerouslySetInnerHTML={{ __html: privateNotes }} />
						</Box>
					) : (
						<Box className='participants-no-data'>
							<Box className='no-task-img'>
								<AnimatedIcon
									className='no-record-img'
									width={'100'}
									type='image/svg+xml'
									alt={'No Task'}
									imagePath={noRecordImg}
								/>
							</Box>
							<Box className='no-task-content'>
								<Typography variant='h6'>{t('No private notes available')}</Typography>
							</Box>
						</Box>
					)} */}
				</Box>
				{myTasks && myTasks?.length ? (
					<Box className='participants-task-section'>
						<Box className='task-count-head'>
							<Typography variant='h6'>
								{completedTasks?.length || 0} of {myTasks?.length || 0} Task(s) Completed
							</Typography>
						</Box>
						<Box className='participants-task-list'>
							{myTasks?.map((item: any) => (
								<Box className='task-row'>
									<Box className='col-1 task-info'>
										<Box className='task-title'>
											<Checkbox
												disabled
												checked={item?.isCompleted || false}
												className='task-checkbox'
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												aria-label='Task Checkbox'
											/>
											<Typography variant='subtitle1' component={'p'}>
												{item?.taskName || ''}
											</Typography>
										</Box>
										<Box className='task-due-date'>
											<Typography variant='h6'>
												<DueDateIcon />
												{getMonthDateYear(item?.dueDate)}
											</Typography>
										</Box>
									</Box>
									<Box className='col-2 task-assigned-user'>
										<Tooltip arrow title={item?.employeeName || ''}>
											{Boolean(item?.imagePath) ? (
												<Avatar className='avatar-default' alt={item?.employeeName} src={item?.imagePath} />
											) : (
												<Avatar>{getUserName({ firstName: '', lastName: '', fullName: item?.employeeName })}</Avatar>
											)}
										</Tooltip>
									</Box>
									<Box className='col-3 task-copy'>
										<Tooltip arrow title={t('copyCurrentMeeting')}>
											<FormControlLabel
												control={
													<Switch
														//checked={okrToggle.indexOf(item.objectiveId) !== -1}
														onChange={(e) => handleTaskCopyClick(e, item, type)}
													/>
												}
												label={''}
											/>
										</Tooltip>
									</Box>
								</Box>
							))}
						</Box>
					</Box>
				) : (
					<Box className='participants-task-section'>
						<Box className='task-count-head'>
							<Typography variant='h6'>{'Task(s)'}</Typography>
						</Box>
						<Box className='participants-no-data'>
							<Box className='no-task-img'>
								<AnimatedIcon
									className='no-record-img'
									width={'100'}
									type='image/svg+xml'
									alt={'No Task'}
									imagePath={noRecordImg}
								/>
							</Box>
							<Box className='no-task-content'>
								<Typography variant='h6'>{t('No tasks created')}</Typography>
							</Box>
						</Box>
					</Box>
				)}
			</Box>
		);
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
										selectedCycleDetails={userSelectedCycle || {}}
										startDateValue={startDateValue || new Date()}
										endDateValue={currentDate || new Date()}
										minimumDate={
											userDetail && userDetail?.organisationCreatedOnDate
												? new Date(userDetail?.organisationCreatedOnDate)
												: startDateValue
												? new Date(startDateValue)
												: new Date()
										}
										maximumDate={currentDate ? new Date(currentDate) : new Date()}
										handleDateSelection={(
											range: any,
											start: any,
											end: any,
											selectionType: any,
											isCycleChanged: any
										) => {
											range && setIsDateRangeChanged(true);
											range && setSelectedDateRange(range);
										}}
										isDateRangeTextFieldVisible={true}
										isOnlyDueDateVisible={false}
										allCycleDetails={[]}
										isCycleVisible={false}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.ONE}
										selectionType={'range'}
										selectedDateRange={selectedDateRange}
										setSelectedDateRange={setSelectedDateRange}
									/>
								</Box>
								<Box className='user-search'>
									<TextField
										className='search-text-field'
										placeholder={t('searchPeople')}
										fullWidth
										value={searchText}
										onChange={handleSearchChange}
										onKeyDown={handleSearchTextOnEnter}
										InputProps={{
											startAdornment: (
												<InputAdornment position='start'>
													<SearchIcon />
												</InputAdornment>
											),
											endAdornment: <OKRButton className='editIcon' icon={<CrossIcon />} title={t('Reset')} />,
										}}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-input-field'>
							{momDetails?.length === 0 ? (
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
							) : null}
							{momDetails && momDetails.length ? (
								<Box className='mom-meeting-list'>
									<Box className='mom-meeting-head'>
										{isDateRangeChanged ? (
											<Typography variant='body2' className='short-des-text'>
												{t('momDateSelected')}
											</Typography>
										) : (
											<Typography variant='body2' className='short-des-text'>
												{t('momLastMonths')}
											</Typography>
										)}
									</Box>
									{/* tile repeat start */}
									{momDetails?.map((item: any) => {
										return (
											<Box className='mom-meeting-list-row'>
												<Box
													className={`mom-meeting-list-head ${
														expandedList.indexOf(item?.oneToOneDetailId) !== -1 ? 'expand-head' : 'collapse-head'
													}`}
													onClick={(e) => handleManageDepartment(e, item?.oneToOneDetailId)}
												>
													<Box className='mom-meeting-list-head-inner'>
														<Box
															className={`rotating-arrow ${
																expandedList.indexOf(item?.oneToOneDetailId) !== -1 ? 'expand' : 'collapse'
															}`}
														>
															<RightArrowIcon />
														</Box>
														<Box className='mom-meeting-title'>
															<Typography>{item?.oneToOneTitle}</Typography>
															<Typography variant='h6'>{getMonthDateYear(item?.createdOn)}</Typography>
														</Box>
													</Box>
												</Box>
												<Collapse
													className='mom-meeting-list-content'
													in={expandedList.indexOf(item?.oneToOneDetailId) !== -1}
												>
													<RenderSelfDetails record={item} type={'Self'} />
												</Collapse>
											</Box>
										);
									})}
									{/* tile repeat end */}
								</Box>
							) : null}
						</Box>
					</Box>
				</form>
			</Box>
		</>
	);
};
