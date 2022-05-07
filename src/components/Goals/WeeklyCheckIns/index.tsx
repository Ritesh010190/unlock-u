import { Avatar, Box, Link, Typography } from '@material-ui/core';
import * as React from 'react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import '../../../styles/pages/weekly-checkins/weeklyCheckins.scss';
import GlobalSearch from '../../Common/GlobalSearch';
import { MembersList } from './MembersList';
import { QuesAns } from './QuesAns';
import { getUserName } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import { WeekRangeTabPanel, WeekRangeTabs } from './WeekRangeTabsScrollar';
import { useCallback } from 'react';

export const WeeklyCheckIns: React.FC<any> = (props) => {
	const { userDetail, checkInResult, showApiMsgs } = props;
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = React.useState<Number>(0);
	const [checkInDates, setCheckInDates] = React.useState<any>([]);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
		setIsEdit(false);
	};

	const [selectedUser, setSelectedUser] = useState<any>({});
	const [currentDate, setCurrentDate] = useState<any>({});
	const [selectedDate, setSelectedDate] = useState<any>({});
	const [checkInData, setCheckInData] = useState<any>([]);
	const [directReportees, setDirectReportees] = useState<any>([]);
	const [directReporteesLoaded, setDirectReporteesLoaded] = useState<boolean>(false);
	const [isEdit, setIsEdit] = useState<boolean>(false);
	const [viewToShow, setViewToShow] = useState<string>('');

	useEffect(() => {
		isCheckinSubmitted();
	}, [isEdit]);

	useEffect(() => {
		setSelectedUser(userDetail);
	}, []);

	useEffect(() => {
		if (selectedUser.employeeId) {
			getCheckInDates();
			fetchDirectReportees();
			// if(!directReporteesLoaded){
			// }
		}
	}, [selectedUser]);

	useEffect(() => {
		if (selectedDate?.startDate) {
			if (selectedDate.checkInStatus === Enums.CHECKED_IN_MISSED && checkIfNotLoggedInUser()) {
				setViewToShow('missed');
				props.showLoader(false);
			} else if (selectedDate.checkInStatus === Enums.NOT_YET_CHECKED_IN && checkIfNotLoggedInUser()) {
				setViewToShow('noYetChecked');
				props.showLoader(false);
			} else {
				props.showLoader(true);
				setViewToShow('');
				fetchCheckInData();
			}
		}
	}, [selectedDate]);

	const handleSelectedReportee = (reporteeData: any) => {
		let directReporteesData = reporteeData.map((item: any) => {
			if (item.employeeId === selectedUser.employeeId && selectedUser.employeeId !== userDetail.employeeId) {
				item.isSelected = true;
			} else {
				item.isSelected = false;
			}
			return item;
		});
		return directReporteesData;
	};

	const fetchDirectReportees = async () => {
		let directEmployeeRes = await props.getUserDirectEmployees(userDetail.employeeId);
		if (directEmployeeRes.data.status === Enums.STATUS_SUCCESS) {
			setDirectReporteesLoaded(true);
			if (directEmployeeRes.data.entityList.length) {
				setDirectReportees(handleSelectedReportee(directEmployeeRes.data.entityList));
			}
		}
	};

	const fetchCheckInData = async () => {
		let data = `empId=${selectedUser.employeeId}&startDate=${selectedDate.startDate}&endDate=${selectedDate.endDate}`;
		let checkInDataResponse = await props.getCheckInData(data);
		if (checkInDataResponse.data.status === Enums.STATUS_SUCCESS) {
			let data = checkInDataResponse.data.entityList;
			let updateResponse = data.map((item: any) => {
				return {
					...item,
					historyText: item.checkInDetails,
					employeeId: selectedUser.employeeId,
				};
			});
			setCheckInData(updateResponse);
			props.showLoader(false);
		}
	};

	const getCheckInDates = async () => {
		let empId = `empId=${selectedUser.employeeId}`;
		props.showLoader(true);
		let response = await props.getCheckInWeeklyDates(empId);
		if (response.data.status === Enums.STATUS_SUCCESS) {
			if (response.data.entityList.length) {
				let reverseDates = response.data.entityList.reverse();
				let getLastDate = reverseDates.slice(-1)[0];
				setCheckInDates(reverseDates);
				setTabSelected(reverseDates.length - 1);
				setSelectedDate(getLastDate);
				setCurrentDate(getLastDate);
			}
		}
	};

	const handleSelectDate = (e: React.ChangeEvent<HTMLInputElement>, checkInDate: any) => {
		e.preventDefault();
		setSelectedDate(checkInDate);
	};

	const handleQuestionChange = (e: any, checkInQuestion: any, index: number) => {
		const { value, name } = e.target;
		let checkInDataClone = [...checkInData];
		checkInDataClone[index].checkInDetails = value;
		// checkInDataClone[index].isEdited = true;
		setCheckInData(checkInDataClone);
	};

	const handleCancelUpdate = (e: any, index: number) => {
		e.preventDefault();
		let checkInDataClone = [...checkInData];
		checkInDataClone[index].checkInDetails = checkInDataClone[index].history || '';
		// checkInDataClone[index].isEdited = false;
		setCheckInData(checkInDataClone);
	};

	const handleCheckInUpdate = async (e: any) => {
		let setCheckInDataCopy = [...checkInData];
		let findBlankField = setCheckInDataCopy.filter((item: any) => item.checkInDetails === '').length;
		if (findBlankField === checkInData.length) {
			showApiMsgs(t('leastFieldError'), 'error');
		} else {
			let submitCheckIn = await props.updateCheckInData(setCheckInDataCopy);
			if (submitCheckIn.data.status === Enums.STATUS_SUCCESS) {
				handleAPImessages(submitCheckIn.data.messageList, 'success');
				getCheckInDates();
				setIsEdit(false);
			}
		}
	};

	const handleAPImessages = (messageList: any, variant: any) => {
		const responseAPI = messageList;
		const keys = Object.keys(responseAPI);
		const messages = keys.map((item) => responseAPI[item]);
		showApiMsgs(`${messages} `, variant);
	};

	const checkIfNotLoggedInUser = () => {
		if (selectedUser.employeeId !== userDetail.employeeId) {
			return true;
		}
		return false;
	};

	const onSelectedUser = (user: any, isDirectReportee?: boolean) => {
		if (isDirectReportee) {
			// fetchDirectReportees();
			setSelectedUser(user);
			window.scroll({ top: 120, behavior: 'smooth' });
		} else {
			setSelectedUser(user[0]);
		}
		setIsEdit(false);
	};

	const handleGoBack = useCallback(() => {
		setSelectedUser(userDetail);
	}, [selectedUser]);

	const canCheckInEdit = () => {
		if (currentDate.startDate === selectedDate.startDate && selectedUser.employeeId === userDetail.employeeId) {
			return true;
		}
		return false;
	};

	const showQuestionHeading = () => {
		if (currentDate.startDate === selectedDate.startDate) {
			return true;
		}
		return false;
	};

	const editCheckIn = useCallback(() => {
		setIsEdit((prev) => !prev);
	}, [isEdit]);

	const isCheckinSubmitted = useCallback(() => {
		if (currentDate.checkInStatus === Enums.STATUS_CHECKED_ID || !isEdit) {
			return true;
		}
		return false;
	}, []);

	return (
		<Box className='weekly-check-ins-wrap'>
			<Box className='check-ins-head'>
				<Typography variant='h2'>{t('weeklyCheckInsHead')}</Typography>
				<Typography variant='h5' className={props.checkInResult?.isAlert ? 'red' : ''}>
					{checkInResult.remainingDays}
				</Typography>
			</Box>
			<Box className='check-ins-content'>
				<Box className='col-two-third'>
					<Box className='check-ins-content-head'>
						<Box className='user-info'>
							<Box className='user-img'>
								{selectedUser && selectedUser.imagePath && selectedUser.imagePath.trim() !== '' ? (
									<Avatar className='user-avatar' key={`user-avtar`} src={selectedUser.imagePath} />
								) : selectedUser && selectedUser.firstName ? (
									<Avatar className='user-avatar' key={`user-avtar`}>
										{getUserName(selectedUser)}
									</Avatar>
								) : (
									<Avatar className='user-avatar' key={`user-avtar`}></Avatar>
								)}
							</Box>
							<Box className='user-info-details'>
								{checkIfNotLoggedInUser() && (
									<Box className='back-to-main'>
										<Typography variant='body2'>
											<Link onClick={handleGoBack} className='back-to-main-link'>
												<BackArrow /> {t('back')}
											</Link>
											{t('watchingCheckins', { name: `${selectedUser.firstName} ${selectedUser.lastName}` })}
										</Typography>
									</Box>
								)}
								<Typography variant='h4'>
									{selectedUser.firstName} {selectedUser.lastName}
								</Typography>
								<Typography variant='subtitle2'>{selectedUser.designation}</Typography>
								<WeekRangeTabs
									{...props}
									tabSelected={tabSelected}
									handleTabChange={handleTabChange}
									checkInDates={checkInDates}
									handleSelectDate={handleSelectDate}
								/>
							</Box>
						</Box>
					</Box>
					<WeekRangeTabPanel>
						<QuesAns
							checkInData={checkInData}
							handleQuestionChange={handleQuestionChange}
							handleCancelUpdate={handleCancelUpdate}
							handleCheckInUpdate={handleCheckInUpdate}
							currentDate={currentDate}
							viewToShow={viewToShow}
							canCheckInEdit={canCheckInEdit}
							showQuestionHeading={showQuestionHeading}
							editCheckIn={editCheckIn}
							isCheckinSubmitted={isCheckinSubmitted}
							isEdit={isEdit}
							selectedUser={selectedUser}
						/>
					</WeekRangeTabPanel>
				</Box>
				<Box className='col-one-third'>
					<GlobalSearch
						{...props}
						module={'myGoal'}
						fetchCycleUsers={true}
						customClass={'user-quick-search-type2'}
						placeHolderText={t('searchPeopleText')}
						onSelectedUser={onSelectedUser}
					/>
					<MembersList
						{...props}
						directReporteesLoaded={directReporteesLoaded}
						directReportees={directReportees}
						getUserName={getUserName}
						handleUserClick={onSelectedUser}
					/>
				</Box>
			</Box>
		</Box>
	);
};
