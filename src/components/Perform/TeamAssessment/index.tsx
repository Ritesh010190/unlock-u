import React, { useState, useEffect, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	Box,
	List,
	Typography,
	Avatar,
	ListItem,
	FormControlLabel,
	Checkbox,
	TableContainer,
	Table,
	TableHead,
	TableRow,
	TableCell,
	TableBody,
	Button,
	Tooltip,
} from '@material-ui/core';
import { getTeamAssessmentList } from '../../../action/perform';
import { getUserDetails, getUserName } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import { SortingIcon, TickIcon } from '../../../config/svg/CommonSvgIcon';
import { showLoader } from '../../../action/common';
import { Item } from '@syncfusion/ej2-react-navigations';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { ReportingToIcon } from '../../../config/svg/formElementIcons';
import '../../../styles/pages/perform/my-teams-assessment.scss';
import {
	AlertInfoIcon,
	DirectReportReviewIcon,
	FinalAssessmentIcon,
	PerformUserMgtIcon,
	UserMgtIcon,
} from '../../../config/svg/CommonSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { RequestOneOnOneIcon } from '../../../config/svg/PersonalFeedbackSvg';

export const TeamsAssessment = (props: any) => {
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { teamAssessmentResponse } = useSelector((state: any) => state.performReducer);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const [userList, setUserList] = useState<any>([]);
	const [sortOrder, setSortOrder] = useState('ASC');
	const [sortingColumn, setSortingColumn] = useState('firstName');
	const [showBulkOption, setShowBulkOption] = useState(false);
	useEffect(() => {
		if (teamAssessmentResponse.assessmentDetailsResponse && teamAssessmentResponse.assessmentDetailsResponse.length) {
			dispatch(showLoader(false));
			setUserList(teamAssessmentResponse.assessmentDetailsResponse);
		}
	}, [teamAssessmentResponse]);

	const getTeamAssessList = () => {
		let data = {
			performanceCycleId: 1,
			performanceRoleId: 0,
			reportingManagerId: userDetail.employeeId,
			sortingText: '',
			order: '',
			finder: '',
		};
		dispatch(getTeamAssessmentList(data));
		dispatch(showLoader(true));
	};

	useEffect(() => {
		getTeamAssessList();
	}, []);

	const onSelectAllClick = (e: any) => {
		let { checked } = e.target;
		let updateCheck =
			userList &&
			userList?.map((item: any) => {
				return {
					...item,
					isChecked: checked,
				};
			});
		setUserList(updateCheck);
		if (checked) {
			setShowBulkOption(true);
		} else {
			setShowBulkOption(false);
		}
	};

	const onUserSelect = (e: any, index: number) => {
		let { checked } = e.target;
		let updateCheck = [...userList];
		updateCheck[index].isChecked = checked;
		let findChecked = updateCheck.filter((item: any) => item.isChecked).length;
		if (findChecked > 1) {
			setShowBulkOption(true);
		} else {
			setShowBulkOption(false);
		}
		setUserList(updateCheck);
	};

	const handleIndeterminate = () => {
		let findChecked = userList.filter((item: any) => item.isChecked);
		if (findChecked.length > 0 && findChecked.length !== userList.length) {
			return true;
		} else {
			return false;
		}
	};

	const handleAllChecked = () => {
		let findChecked = userList.filter((item: any) => item.isChecked);
		if (findChecked.length === userList.length) {
			return true;
		} else {
			return false;
		}
	};

	const sortUserList = (e: any, column: any) => {
		let newSortOrder = 'desc';
		if (column === sortingColumn) {
			setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
			newSortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
		} else {
			setSortOrder('desc');
		}
		setSortingColumn(column);
		let data = {
			performanceCycleId: 1,
			performanceRoleId: 0,
			reportingManagerId: userDetail.employeeId,
			sortingText: column,
			order: newSortOrder,
			finder: '',
		};
		dispatch(showLoader(true));
		dispatch(getTeamAssessmentList(data));
	};

	const handleTeamFilter = (e: any, item: any) => {
		let data = {
			performanceCycleId: 1,
			performanceRoleId: item.performanceRoleId,
			reportingManagerId: userDetail.employeeId,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: '',
		};
		dispatch(showLoader(true));
		dispatch(getTeamAssessmentList(data));
	};

	return (
		<>
			<Box className='my-teams-assessment-head'>
				<Typography className='alert-text' variant='h6'>
					<AlertInfoIcon /> {t('daysRemaining', { totalDays: `8` })}
				</Typography>
				<List disablePadding>
					{teamAssessmentResponse?.performnaceRoleEmployeeResponse &&
						teamAssessmentResponse?.performnaceRoleEmployeeResponse.length &&
						teamAssessmentResponse?.performnaceRoleEmployeeResponse.map((item: any, index: any) => (
							<ListItem key={index}>
								<OKRButton
									className='filter-grey-btn'
									handleClick={(e) => handleTeamFilter(e, item)}
									text={
										<>
											{item.performanceRoleName}
											<span className='count'> {item.employeeCount}</span>
										</>
									}
								/>
							</ListItem>
						))}
				</List>
			</Box>
			{/* <Box className='okr-list-panel-head'>
				<List component='ul'>
					<ListItem className='user-col1'>
						<FormControlLabel
							control={
								<Checkbox
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									indeterminateIcon={<UnCheckedIcon />}
									indeterminate={handleIndeterminate()}
									checked={handleAllChecked()}
									onChange={onSelectAllClick}
									inputProps={{ 'aria-label': 'select Name' }}
								/>
							}
							label=''
						/>
						<Typography
							variant='body2'
							className={sortingColumn === 'firstName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
							onClick={(e) => sortUserList(e, 'employeeDetailsResponse.firstName')}
							id={'sort-name'}
						>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Name')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col2'>
						<Typography
							variant='body2'
							className={sortingColumn === 'isSelfAssessmentCompleted' ? `sort-title ${sortOrder}` : 'sort-title asc'}
							onClick={(e) => sortUserList(e, 'isSelfAssessmentCompleted')}
							id={'isSelfAssessmentCompleted'}
						>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Self Assessment')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col3'>
						<Typography
							variant='body2'
							className={
								sortingColumn === 'isManagerAssessmentCompleted' ? `sort-title ${sortOrder}` : 'sort-title asc'
							}
							onClick={(e) => sortUserList(e, 'isManagerAssessmentCompleted')}
							id={'sort-name'}
						>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Manager Assessment')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col4'>
						<Typography
							variant='body2'
							className={sortingColumn === 'okrScore' ? `sort-title ${sortOrder}` : 'sort-title asc'}
							onClick={(e) => sortUserList(e, 'okrScore')}
							id={'sort-name'}
						>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Committed okrs')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col5'>
						<Typography
							variant='body2'
							className={sortingColumn === 'finalScore' ? `sort-title ${sortOrder}` : 'sort-title asc'}
							onClick={(e) => sortUserList(e, 'finalScore')}
							id={'sort-name'}
						>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Final Assessment')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col6'></ListItem>
				</List>
			</Box>
			<Box className='user-listing-area'>
				{userList &&
					userList.map((user: any, index: number) => (
						<Box key={`userList`} className='user-listing-content' id={`user-list-`}>
							<List component='ul'>
								<ListItem className='user-col1'>
									<FormControlLabel
										control={
											<Checkbox
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												indeterminateIcon={<UnCheckedIcon />}
												name={'dsad' + index}
												checked={user?.isChecked === undefined ? false : user?.isChecked}
												onChange={(e) => onUserSelect(e, index)}
												key={index}
											/>
										}
										label=''
									/>
									{user.employeeDetailsResponse.imagePath ? (
										<Avatar src={user.employeeDetailsResponse.imagePath} />
									) : (
										<Avatar>
											{getUserName({
												fullName: '',
												firstName: user.employeeDetailsResponse.firstName,
												lastName: user.employeeDetailsResponse.lastName,
											})}
										</Avatar>
									)}
									<Typography>
										{`${user.employeeDetailsResponse.firstName} ${user.employeeDetailsResponse.lastName}`}
									</Typography>
								</ListItem>
								<ListItem className='user-col2'>
									{user.isSelfAssessmentCompleted && user.isManagerAssessmentCompleted
										? user.selfAssessmentScore
										: user.isSelfAssessmentCompleted && !user.isManagerAssessmentCompleted
										? 'Done'
										: '--'}
								</ListItem>
								<ListItem className='user-col3'>
									{user.isManagerAssessmentCompleted ? user.managerAssessmentScore : <Button>Take Assessment</Button>}
								</ListItem>
								<ListItem className='user-col4'>{user.okrScore} %</ListItem>
								<ListItem className='user-col5'>
									{!user.isManagerAssessmentCompleted
										? ''
										: user.finalRatingId > 0
										? `${user.finalScore}% ${user.finalRating}`
										: 'Take Assessment'}
								</ListItem>
								<ListItem className='user-col6'>
									<OKRButton text={'show data'} />
									<OKRButton text={'Request 1:1'} />
								</ListItem>
							</List>
						</Box>
					))}
			</Box> */}

			<TableContainer className='team-assessment-listing'>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell align='center' id={`team-assessment-cell-1`} className='user-col1 '>
								<Box className='cell-wrap'>
									<FormControlLabel
										control={
											<Checkbox
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												indeterminateIcon={<UnCheckedIcon />}
												indeterminate={handleIndeterminate()}
												checked={handleAllChecked()}
												onChange={onSelectAllClick}
												inputProps={{ 'aria-label': 'select Name' }}
											/>
										}
										label=''
									/>
									<Typography
										variant='body2'
										className={sortingColumn === 'firstName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
										onClick={(e) => sortUserList(e, 'employeeDetailsResponse.firstName')}
										id={'sort-name'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('nameLabel')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-2`} className='user-col2'>
								<Box className='cell-wrap'>
									<Typography
										variant='body2'
										className={
											sortingColumn === 'isSelfAssessmentCompleted' ? `sort-title ${sortOrder}` : 'sort-title asc'
										}
										onClick={(e) => sortUserList(e, 'isSelfAssessmentCompleted')}
										id={'isSelfAssessmentCompleted'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('selfAssessment')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-3`} className='user-col3'>
								<Box className='cell-wrap'>
									<Typography
										variant='body2'
										className={
											sortingColumn === 'isManagerAssessmentCompleted' ? `sort-title ${sortOrder}` : 'sort-title asc'
										}
										onClick={(e) => sortUserList(e, 'isManagerAssessmentCompleted')}
										id={'sort-name'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('managerAssessment')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-4`} className='user-col4'>
								<Box className='cell-wrap'>
									<Typography
										variant='body2'
										className={sortingColumn === 'okrScore' ? `sort-title ${sortOrder}` : 'sort-title asc'}
										onClick={(e) => sortUserList(e, 'okrScore')}
										id={'sort-name'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('committedOKRs')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-5`} className='user-col5'>
								<Box className='cell-wrap'>
									<Typography
										variant='body2'
										className={sortingColumn === 'finalScore' ? `sort-title ${sortOrder}` : 'sort-title asc'}
										onClick={(e) => sortUserList(e, 'finalScore')}
										id={'sort-name'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('finalAssessment')}</span> <SortingIcon />
										</span>
									</Typography>
								</Box>
							</TableCell>
							<TableCell align='center' id={`team-assessment-cell-6`} className='user-col6'></TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{userList &&
							userList.map((user: any, index: number) => (
								<Fragment key={`permission`}>
									{/* add class highlight-column in table row for highlight */}
									{/* add class disable-row in table row for disable row */}
									<TableRow className='team-assessment-row'>
										<TableCell className='user-col1'>
											<Box className='cell-wrap'>
												<FormControlLabel
													control={
														<Checkbox
															icon={<BorderCheckboxIcon />}
															checkedIcon={<CheckedIcon />}
															indeterminateIcon={<UnCheckedIcon />}
															name={'dsad' + index}
															checked={user?.isChecked === undefined ? false : user?.isChecked}
															onChange={(e) => onUserSelect(e, index)}
															key={index}
														/>
													}
													label=''
												/>
												<Box className='user-info'>
													<Box className='user-img'>
														{user.employeeDetailsResponse.imagePath ? (
															<Avatar src={user.employeeDetailsResponse.imagePath} />
														) : (
															<Avatar>
																{getUserName({
																	fullName: '',
																	firstName: user.employeeDetailsResponse.firstName,
																	lastName: user.employeeDetailsResponse.lastName,
																})}
															</Avatar>
														)}
													</Box>
													<Box className='user-info-details'>
														{(user.employeeDetailsResponse.firstName + user.employeeDetailsResponse.lastName).length >
														14 ? (
															<Tooltip
																title={
																	user.employeeDetailsResponse.firstName + ' ' + user.employeeDetailsResponse.lastName
																}
																arrow
															>
																<Typography variant='h4'>
																	{(
																		user.employeeDetailsResponse.firstName +
																		' ' +
																		user.employeeDetailsResponse.lastName
																	).substring(0, 14)}
																	...
																</Typography>
															</Tooltip>
														) : (
															<Typography variant='h4'>{`${user.employeeDetailsResponse.firstName} ${user.employeeDetailsResponse.lastName}`}</Typography>
														)}
													</Box>
												</Box>
											</Box>
										</TableCell>
										<TableCell className='user-col2'>
											<Box className='cell-wrap'>
												<Typography>
													{user.isSelfAssessmentCompleted && user.isManagerAssessmentCompleted
														? user.selfAssessmentScore
														: user.isSelfAssessmentCompleted && !user.isManagerAssessmentCompleted
														? 'Done'
														: '--'}
												</Typography>
											</Box>
										</TableCell>
										<TableCell className='user-col3'>
											<Box className='cell-wrap'>
												{user.isManagerAssessmentCompleted ? (
													<Typography>{user.managerAssessmentScore}</Typography>
												) : (
													<OKRButton className={'btn-link'} text={'Take Assessment'} />
												)}
											</Box>
										</TableCell>
										<TableCell className='user-col4 blue-color-column'>
											<Box className='cell-wrap'>
												<Typography>{user.okrScore} %</Typography>
											</Box>
										</TableCell>
										<TableCell className='user-col5 '>
											<Box className='cell-wrap'>
												{!user.isManagerAssessmentCompleted ? (
													''
												) : user.finalRatingId > 0 ? (
													<Typography>
														{user.finalScore}% <span className='short-text'>{user.finalRating}</span>`
													</Typography>
												) : (
													<OKRButton className={'btn-link'} text={'Take Assessment'} />
												)}
												
											</Box>
										</TableCell>
										<TableCell className='user-col6'>
											<Box className='cell-wrap'>
												<OKRButton
													className='icon-btn'
													icon={<PerformUserMgtIcon />}
													title={'View Performance Snapshot'}
													tooltipClassName='tooltip-layout3'
												/>
												<OKRButton className='icon-btn' icon={<RequestOneOnOneIcon />} title={t('requestOnetoOne')} />
											</Box>
										</TableCell>
									</TableRow>
								</Fragment>
							))}
					</TableBody>
				</Table>
			</TableContainer>

			<Box className='user-note'>
				<Box className='note-box'>
					<Typography variant='h6'>{t('teamAssessmentNote')}</Typography>
				</Box>
			</Box>
			{showBulkOption && (
				<Box className='bulk-user-edit-bar bulk-user-edit-bar-type1'>
					<Box className='bulk-user-selected'>
						<Typography variant='body1'>
							<TickIcon />
							{/* {checkedUser && checkedUser.length}*/} 5 {t('selectedLabel')}
						</Typography>
					</Box>
					<Box className='bulk-user-action'>
						<List component='ul' disablePadding>
							<ListItem>
								<OKRButton
									icon={<DirectReportReviewIcon />}
									title={t('takeManagerAssessment')}
									// handleClick={() => setOpenChangeReportingTo(true)}
									className='action-btn'
								></OKRButton>
							</ListItem>
							<ListItem>
								<OKRButton
									icon={<FinalAssessmentIcon />}
									title={t('takeFinalAssessment')}
									// handleClick={() => setOpenChangeReportingTo(true)}
									className='action-btn'
								></OKRButton>
							</ListItem>
						</List>
					</Box>
				</Box>
			)}
		</>
	);
};
