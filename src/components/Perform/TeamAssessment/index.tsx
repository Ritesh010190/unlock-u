import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import Typography from '@material-ui/core/Typography';
import TableRow from '@material-ui/core/TableRow';
import TableSortLabel from '@material-ui/core/TableSortLabel';
import Checkbox from '@material-ui/core/Checkbox';
import Box from '@material-ui/core/Box';
import Button from '@material-ui/core/Button';
import List from '@material-ui/core/List';
import Avatar from '@material-ui/core/Avatar';
import ListItem from '@material-ui/core/ListItem';
import { getTeamAssessmentList } from '../../../action/perform';
import { getUserDetails, getUserName } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import { SortingIcon, TickIcon } from '../../../config/svg/CommonSvgIcon';
import { showLoader } from '../../../action/common';
import { Item } from '@syncfusion/ej2-react-navigations';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { ReportingToIcon } from '../../../config/svg/formElementIcons';

export const TeamsAssessment = (props: any) => {
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { teamAssessmentResponse } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const [userList, setUserList] = useState<any>([]);
	const [sortOrder, setSortOrder] = useState('ASC');
	const [sortingColumn, setSortingColumn] = useState('firstName');
	const [showBulkOption, setShowBulkOption] = useState(false);
	const { t } = useTranslation();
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
			<h2>Team Assessment</h2>
			<Box>
				<Typography>7 Days remaining</Typography>
				{teamAssessmentResponse?.performnaceRoleEmployeeResponse &&
					teamAssessmentResponse?.performnaceRoleEmployeeResponse.length &&
					teamAssessmentResponse?.performnaceRoleEmployeeResponse.map((item: any, index: any) => (
						<Button key={index} onClick={(e) => handleTeamFilter(e, item)}>
							{item.performnaceRole} ({item.employeeCount})
						</Button>
					))}
			</Box>
			<TableContainer>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell padding='checkbox'>
								<Checkbox
									indeterminate={handleIndeterminate()}
									checked={handleAllChecked()}
									onChange={onSelectAllClick}
									inputProps={{ 'aria-label': 'select all desserts' }}
								/>
							</TableCell>
							<TableCell padding='checkbox'>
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
							</TableCell>
							<TableCell padding='checkbox'>
								<Typography
									variant='body2'
									className={
										sortingColumn === 'isSelfAssessmentCompleted' ? `sort-title ${sortOrder}` : 'sort-title asc'
									}
									onClick={(e) => sortUserList(e, 'isSelfAssessmentCompleted')}
									id={'isSelfAssessmentCompleted'}
								>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('Self Assessment')}</span> <SortingIcon />
									</span>
								</Typography>
							</TableCell>
							<TableCell padding='checkbox'>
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
							</TableCell>
							<TableCell padding='checkbox'>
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
							</TableCell>
							<TableCell padding='checkbox'>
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
							</TableCell>
							<TableCell padding='checkbox'></TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{userList &&
							userList.map((user: any, index: number) => (
								<TableRow key={index}>
									<TableCell padding='checkbox'>
										<Checkbox
											name={'dsad' + index}
											checked={user?.isChecked === undefined ? false : user?.isChecked}
											onChange={(e) => onUserSelect(e, index)}
											key={index}
										/>
									</TableCell>
									<TableCell padding='checkbox'>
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
									</TableCell>
									<TableCell padding='checkbox'>
										{user.isSelfAssessmentCompleted && user.isManagerAssessmentCompleted
											? user.selfAssessmentScore
											: user.isSelfAssessmentCompleted && !user.isManagerAssessmentCompleted
											? 'Done'
											: '--'}
									</TableCell>
									<TableCell padding='checkbox'>
										{user.isManagerAssessmentCompleted ? user.managerAssessmentScore : <Button>Take Assessment</Button>}
									</TableCell>
									<TableCell padding='checkbox'>{user.okrScore}%</TableCell>
									<TableCell padding='checkbox'>
										{!user.isManagerAssessmentCompleted
											? ''
											: user.finalScore > 0
											? `${user.finalScore} %`
											: 'Take Assessment'}
									</TableCell>
									<TableCell padding='checkbox'>
										<Button>show data</Button>
										<Button>Request 1:1</Button>
									</TableCell>
								</TableRow>
							))}
					</TableBody>
				</Table>
			</TableContainer>
			{showBulkOption && (
				<Box className='bulk-user-edit-bar'>
					<Box className='bulk-user-selected'>
						<Typography variant='body1'>
							<TickIcon />
							{/* {checkedUser && checkedUser.length} {t('selectedLabel')} */}
						</Typography>
					</Box>
					<Box className='bulk-user-action'>
						<List component='ul' disablePadding>
							<OKRButton
								icon={<ReportingToIcon />}
								title={t('changeReportingLabel')}
								// handleClick={() => setOpenChangeReportingTo(true)}
								className='action-btn'
							></OKRButton>
						</List>
					</Box>
				</Box>
			)}
		</>
	);
};
