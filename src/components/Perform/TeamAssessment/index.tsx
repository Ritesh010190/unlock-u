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
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import '../../../styles/pages/perform/my-teams-assessment.scss';
import { AlertInfoIcon } from '../../../config/svg/CommonSvg';
import { FormControlLabel } from '@material-ui/core';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';

export const TeamsAssessment = (props: any) => {
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { teamAssessmentResponse } = useSelector((state: any) => state.performReducer);
	const { t } = useTranslation();
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const [userList, setUserList] = useState<any>([]);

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
		// let data = `reportingManagerId=${userDetail.employeeId}&performanceCycleId=${cycleId}`;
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
		console.log(updateCheck);
		setUserList(updateCheck);
	};

	const onUserSelect = (e: any, index: number) => {
		let { checked } = e.target;
		let updateCheck = [...userList];
		updateCheck[index].isChecked = checked;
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
									text={
										<>
											{item.performnaceRole}
											<span className='count'> {item.employeeCount}</span>
										</>
									}
								/>
							</ListItem>
						))}
				</List>
			</Box>
			<Box className='okr-list-panel-head'>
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
						<Typography variant='body2' className={'sort-title asc'} id={'name'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Name')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col2'>
						<Typography variant='body2' className={'sort-title asc'} id={'self-assessment'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Self Assessment')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col3'>
						<Typography variant='body2' className={'sort-title asc'} id={'mng-assessment'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Manager Assessment')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col4'>
						<Typography variant='body2' className={'sort-title asc'} id={'committed-okr'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Committed OKRs')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col5'>
						<Typography variant='body2' className={'sort-title asc'} id={'final-assessment'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Final Assessment')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='user-col6'>
						{/* <Typography variant='body2' className={'sort-title asc'} id={'sort-team'}></Typography> */}
					</ListItem>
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
								<ListItem className='user-col2'>{user.isSelfAssessmentCompleted ? 'Done' : 'Not Done'}</ListItem>
								<ListItem className='user-col3'>Take Assessment</ListItem>
								<ListItem className='user-col4'>{user.okrScore} %</ListItem>
								<ListItem className='user-col5'>{user.finalScore} %</ListItem>
								<ListItem className='user-col6'>
									<Button>show data</Button>
									<Button>Request 1:1</Button>
								</ListItem>
							</List>
						</Box>
					))}
			</Box>
			{/* <TableContainer>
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
							<TableCell padding='checkbox'>Name</TableCell>
							<TableCell padding='checkbox'>Self Assessment</TableCell>
							<TableCell padding='checkbox'>Manager Assessment</TableCell>
							<TableCell padding='checkbox'>Committed okrs</TableCell>
							<TableCell padding='checkbox'>Final Assessment</TableCell>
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
									<TableCell padding='checkbox'>{user.isSelfAssessmentCompleted ? 'Done' : 'Not Done'}</TableCell>
									<TableCell padding='checkbox'>Take Assessment</TableCell>
									<TableCell padding='checkbox'>{user.okrScore} %</TableCell>
									<TableCell padding='checkbox'>{user.finalScore} %</TableCell>
									<TableCell padding='checkbox'>
										<Button>show data</Button>
										<Button>Request 1:1</Button>
									</TableCell>
								</TableRow>
							))}
					</TableBody>
				</Table>
			</TableContainer> */}

			<Box className='bulk-user-edit-bar'>
				<Box className='bulk-user-selected'>
					<Typography variant='body1'>
						<TickIcon />
						{/* {checkedUser && checkedUser.length} {t('selectedLabel')} */}
					</Typography>
				</Box>
				<Box className='bulk-user-action'>
					<List component='ul' disablePadding>
						hh
					</List>
				</Box>
			</Box>
		</>
	);
};
