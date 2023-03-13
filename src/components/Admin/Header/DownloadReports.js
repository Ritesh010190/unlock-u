import React, { useRef, useState, useEffect } from 'react';
import { Box, MenuItem, Typography, MenuList, Tooltip } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { getQuarterStartEnd, formatDate } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import { DownloadReportIcon } from '../../../config/svg/CommonSvg';
import { CSVLink } from 'react-csv';
import { Fragment } from 'react';
import { useDispatch } from 'react-redux';
import {
	performanceAssessmentDetailedStatusReport,
	performanceAssessmentQuickStatusReport,
	userListReport,
	oneOnOneReport,
	recognitionReport,
	checkInReport,
} from '../../../action/common';
import { getPerfomanceCycleListForDownloadReports } from '../../../action/perform';

export default function DownloadReports(props) {
	let { currentYear } = getQuarterStartEnd();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const { directReports, roleId, isTeamLeader } = userDetail || {};
	const endDate = new Date();
	const startDate = new Date();
	startDate.setMonth(startDate.getMonth() - 3);

	const progressRef = useRef();
	const quarterRef = useRef();
	const statusRef = useRef();

	const [progressLoader, setProgressLoader] = useState(false);
	const [feedbackLoader, setFeedbackLoader] = useState(0);
	const [quarterLoader, setQuarterLoader] = useState(false);
	const [statusLoader, setStatusLoader] = useState(false);
	const [statusReportData, setStatusReportData] = useState([]);
	const [quarterReportData, setQuarterReportData] = useState([]);
	const [progressReportData, setProgressReportData] = useState([]);
	const [assessmentLoader, setAssessmentLoader] = useState(0);
	const [isAssessmentReportsShow, setIsAssessmentReportsShow] = useState(false);
	const [userListLoader, setUserListLoader] = useState(false);
	const [oneOnOneLoader, setOneOnOneLoader] = useState(false);
	const [recognitionLoader, setRecognitionLoader] = useState(false);
	const [checkInLoader, setCheckInLoader] = useState(false);

	useEffect(() => {
		checkCycleDetails();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const checkCycleDetails = async () => {
		const response = await dispatch(getPerfomanceCycleListForDownloadReports());
		if (response && response?.data?.status === 200) {
			const { entityList } = response?.data || {};
			const list =
				entityList && entityList.length ? entityList.filter((item) => item.status === 2 || item.status === 3) : [];
			if (list && list.length) {
				setIsAssessmentReportsShow(true);
			} else {
				setIsAssessmentReportsShow(false);
			}
		} else {
			setIsAssessmentReportsShow(false);
		}
	};

	const statusReport = async () => {
		if (!statusLoader) {
			setStatusLoader(true);
			const data = `cycle=${cycleId}&year=${selectedYear}&isOwnTeam=${roleId === 1 ? false : Boolean(directReports)}`;
			await props
				.getStatusReport(data)
				.then((r) => {
					const url = window.URL.createObjectURL(new Blob([r.data]));
					const link = document.createElement('a');
					link.href = url;
					const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
					const matches = filenameRegex.exec(r.headers['content-disposition']);
					link.setAttribute('download', matches && matches.length > 0 ? matches[1] : 'EngagementReport.xlsx');
					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
				})
				.catch((e) => console.log(e));
			setStatusLoader(false);
		}
	};

	const quarterReport = async () => {
		if (!quarterLoader) {
			setQuarterLoader(true);
			const data = `cycle=${cycleId}&year=${selectedYear}&isOwnTeam=${roleId === 1 ? false : Boolean(directReports)}`;
			await props
				.fetchQuarterReport(data)
				.then((r) => {
					const url = window.URL.createObjectURL(new Blob([r.data], { type: 'application/vnd.ms-excel' }));
					const link = document.createElement('a');
					link.href = url;
					const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
					const matches = filenameRegex.exec(r.headers['content-disposition']);
					link.setAttribute('download', matches && matches.length > 0 ? matches[1] : 'Org_Report.xlsx');
					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
				})
				.catch((e) => console.log(e));
			// quarterRef.current.link.click();
			setQuarterLoader(false);
		}
	};

	const progressReport = async () => {
		if (!progressLoader) {
			setProgressLoader(true);
			const data = `cycle=${cycleId}&year=${selectedYear}&isOwnTeam=${roleId === 1 ? false : Boolean(directReports)}`;
			await props
				.fetchProgressReport(data)
				.then((r) => setProgressReportData(r.data.entity))
				.catch((e) => console.log(e));
			progressRef.current.link.click();
			setProgressLoader(false);
		}
	};

	const feedbackReport = async (type) => {
		if (!feedbackLoader) {
			setFeedbackLoader(type);
			await props
				.fetchFeedbackReport(`empId=0&type=` + type)
				.then((r) => {
					const url = window.URL.createObjectURL(new Blob([r.data]));
					const link = document.createElement('a');
					link.href = url;
					const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
					const matches = filenameRegex.exec(r.headers['content-disposition']);
					link.setAttribute('download', matches && matches.length > 0 ? matches[1] : 'Feedback.xlsx');
					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
					setFeedbackLoader(0);
				})
				.catch((e) => console.log(e));
		}
	};

	const performanceAssessmentReport = async (type) => {
		try {
			setAssessmentLoader(type);
			const performanceCycleId = 0;
			const requestParam = `empId=0&performanceCycleId=${performanceCycleId}`;
			let response = null;
			if (type === 1) {
				response = await dispatch(performanceAssessmentQuickStatusReport(requestParam));
			} else if (type === 2) {
				response = await dispatch(performanceAssessmentDetailedStatusReport(requestParam));
			}
			if (response) {
				const defaultName =
					type === 1 ? 'PerformanceAssessmentQuickStatusReport.xlsx' : 'PerformanceAssessmentDetailedStatusReport.xlsx';
				const url = window.URL.createObjectURL(new Blob([response.data]));
				const link = document.createElement('a');
				link.href = url;
				const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				const matches = filenameRegex.exec(response.headers['content-disposition']);
				link.setAttribute('download', matches && matches.length > 0 ? matches[1] : defaultName);
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			}
			setAssessmentLoader(0);
		} catch (error) {
			console.error(error);
		}
	};

	const userListReportDownload = async () => {
		try {
			setUserListLoader(true);
			const response = await dispatch(userListReport());
			if (response) {
				const defaultName = 'UserListReport.xlsx';
				const url = window.URL.createObjectURL(new Blob([response.data]));
				const link = document.createElement('a');
				link.href = url;
				const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				const matches = filenameRegex.exec(response.headers['content-disposition']);
				link.setAttribute('download', matches && matches.length > 0 ? matches[1] : defaultName);
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			}
			setUserListLoader(false);
		} catch (error) {
			console.error(error);
		}
	};

	const oneOnOneReportDownload = async () => {
		try {
			setOneOnOneLoader(true);
			const requestParam = `employeeId=0&startDate=${formatDate(startDate)}&endDate=${formatDate(endDate)}`;
			const response = await dispatch(oneOnOneReport(requestParam));
			if (response) {
				const defaultName = 'OneOnOneReport.xlsx';
				const url = window.URL.createObjectURL(new Blob([response.data]));
				const link = document.createElement('a');
				link.href = url;
				const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				const matches = filenameRegex.exec(response.headers['content-disposition']);
				link.setAttribute('download', matches && matches.length > 0 ? matches[1] : defaultName);
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			}
			setOneOnOneLoader(false);
		} catch (error) {
			console.error(error);
		}
	};

	const recognitionReportDownload = async () => {
		try {
			setRecognitionLoader(true);
			const requestParam = `employeeId=0&startDate=${formatDate(startDate)}&endDate=${formatDate(endDate)}`;
			const response = await dispatch(recognitionReport(requestParam));
			if (response) {
				const defaultName = 'RecognitionReport.xlsx';
				const url = window.URL.createObjectURL(new Blob([response.data]));
				const link = document.createElement('a');
				link.href = url;
				const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				const matches = filenameRegex.exec(response.headers['content-disposition']);
				link.setAttribute('download', matches && matches.length > 0 ? matches[1] : defaultName);
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			}
			setRecognitionLoader(false);
		} catch (error) {
			console.error(error);
		}
	};

	const checkInReportDownload = async () => {
		try {
			setCheckInLoader(true);
			const requestParam = `employeeId=0&startDate=${formatDate(startDate)}&endDate=${formatDate(endDate)}`;
			const response = await dispatch(checkInReport(requestParam));
			if (response) {
				const defaultName = 'CheckInReport.xlsx';
				const url = window.URL.createObjectURL(new Blob([response.data]));
				const link = document.createElement('a');
				link.href = url;
				const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				const matches = filenameRegex.exec(response.headers['content-disposition']);
				link.setAttribute('download', matches && matches.length > 0 ? matches[1] : defaultName);
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			}
			setCheckInLoader(false);
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<Fragment>
			{/* {roleId !== 1 && !directReports ? (
				<></>
			) : ( */}
			<>
				<Box className='reports-head'>
					<Box className='reports-head-left'>
						<Typography variant='h2'>{t('downloadReport')}</Typography>
					</Box>
				</Box>
				<Box className='reports-card col-full'>
					<MenuList className='download-report-menu'>
						{roleId === 1 || directReports || isTeamLeader ? (
							<MenuItem className='reports-download' onClick={statusReport}>
								<DownloadReportIcon />
								{statusLoader && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('statusReport')}</Typography>
							</MenuItem>
						) : (
							<></>
						)}
						{userDetail.roleId === 2 || userDetail.roleId === 1 ? (
							<MenuItem className='reports-download' onClick={quarterReport}>
								<DownloadReportIcon />
								{quarterLoader && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('quarterReport')}</Typography>
								<CSVLink
									data={quarterReportData}
									headers={[
										{ key: 'employeeId', label: 'Employee ID' },
										{ key: 'firstName', label: 'Employee First Name' },
										{ key: 'lastName', label: 'Employee Last Name' },
										{ key: 'emailId', label: 'Email ID' },
										{ key: 'reportingToFirstName', label: 'Reporting To First Name' },
										{ key: 'reportingToLastName', label: 'Reporting To Last Name' },
										{ key: 'objectiveName', label: 'Objective Name' },
										{ key: 'objectiveScore', label: 'Objective Score' },
										{ key: 'keyDescription', label: 'Key Description' },
										{ key: 'keyStartDate', label: 'Key Start Date' },
										{ key: 'keyDueDate', label: 'Key Due Date' },
										{ key: 'keyScore', label: 'Key Score' },
									]}
									filename='Org_Progress_Report.csv'
									style={{ display: 'none' }}
									ref={quarterRef}
									target='_blank'
								/>
							</MenuItem>
						) : (
							<></>
						)}

						{/* <MenuItem className='reports-download' onClick={progressReport}>
							<DownloadReportIcon />
							{progressLoader && (
								<Box className='spinner'>
									<Box className='bounce1'></Box>
									<Box className='bounce2'></Box>
									<Box className='bounce3'></Box>
								</Box>
							)}
							<Typography variant='button'>{t('progressReport')}</Typography>
							<CSVLink
								data={progressReportData}
								headers={[
									{ key: 'employeeID', label: 'Employee ID' },
									{ key: 'firstName', label: 'Employee First Name' },
									{ key: 'lastName', label: 'Employee Last Name' },
									{ key: 'emailId', label: 'Email ID' },
									{ key: 'objectiveCount', label: 'Objective Count' },
									{ key: 'krCount', label: 'KR Count' },
									{ key: 'progressScore', label: 'Progress Score' },
								]}
								filename='Status_Overview.csv'
								style={{ display: 'none' }}
								ref={progressRef}
								target='_blank'
							/>
						</MenuItem> */}
						{directReports ? (
							<MenuItem
								className='reports-download'
								onClick={() => {
									feedbackReport(1);
								}}
							>
								<DownloadReportIcon />
								{feedbackLoader === 1 && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('directPersonalFeedbackReport')}</Typography>
							</MenuItem>
						) : (
							<></>
						)}
						{roleId === 1 ? (
							<MenuItem
								className='reports-download'
								onClick={() => {
									feedbackReport(2);
								}}
							>
								<DownloadReportIcon />
								{feedbackLoader === 2 && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('orgPersonalFeedbackReport')}</Typography>
							</MenuItem>
						) : (
							<></>
						)}
						{(directReports || roleId === 1 || roleId === 2) && isAssessmentReportsShow ? (
							<MenuItem
								className='reports-download'
								onClick={() => {
									performanceAssessmentReport(1);
								}}
							>
								<DownloadReportIcon />
								{assessmentLoader === 1 && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('assessmentQuickReport')}</Typography>
							</MenuItem>
						) : (directReports || roleId === 1 || roleId === 2) && !isAssessmentReportsShow ? (
							<Tooltip title={t('assessmentReportMessage')} arrow>
								<span className='disabled-reports'>
									<MenuItem className='reports-download' disabled={true}>
										<DownloadReportIcon />
										<Typography variant='button'>{t('assessmentQuickReport')}</Typography>
									</MenuItem>
								</span>
							</Tooltip>
						) : (
							<></>
						)}
						{(directReports || roleId === 1 || roleId === 2) && isAssessmentReportsShow ? (
							<MenuItem
								className='reports-download'
								onClick={() => {
									performanceAssessmentReport(2);
								}}
							>
								<DownloadReportIcon />
								{assessmentLoader === 2 && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('assessmentDetailedReport')}</Typography>
							</MenuItem>
						) : (directReports || roleId === 1 || roleId === 2) && !isAssessmentReportsShow ? (
							<Tooltip title={t('assessmentReportMessage')} arrow>
								<span className='disabled-reports'>
									<MenuItem className='reports-download' disabled={true}>
										<DownloadReportIcon />
										<Typography variant='button'>{t('assessmentDetailedReport')}</Typography>
									</MenuItem>
								</span>
							</Tooltip>
						) : (
							<></>
						)}
						{roleId === 1 ? (
							<MenuItem
								className='reports-download'
								onClick={() => {
									userListReportDownload();
								}}
							>
								<DownloadReportIcon />
								{userListLoader ? (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								) : (
									<></>
								)}
								<Typography variant='button'>{t('orgUserListReport')}</Typography>
							</MenuItem>
						) : (
							<></>
						)}
						{directReports || roleId === 1 || roleId === 2 ? (
							<MenuItem
								className='reports-download'
								onClick={() => {
									oneOnOneReportDownload();
								}}
							>
								<DownloadReportIcon />
								{oneOnOneLoader && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('oneOnOneReport')}</Typography>
							</MenuItem>
						) : (
							<></>
						)}
						{directReports || roleId === 1 || roleId === 2 ? (
							<MenuItem
								className='reports-download'
								onClick={() => {
									recognitionReportDownload();
								}}
							>
								<DownloadReportIcon />
								{recognitionLoader && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('recognitionReport')}</Typography>
							</MenuItem>
						) : (
							<></>
						)}
						{directReports || roleId === 1 || roleId === 2 ? (
							<MenuItem
								className='reports-download'
								onClick={() => {
									checkInReportDownload();
								}}
							>
								<DownloadReportIcon />
								{checkInLoader && (
									<Box className='spinner'>
										<Box className='bounce1'></Box>
										<Box className='bounce2'></Box>
										<Box className='bounce3'></Box>
									</Box>
								)}
								<Typography variant='button'>{t('checkInReport')}</Typography>
							</MenuItem>
						) : (
							<></>
						)}
					</MenuList>
				</Box>
			</>
			{/* )} */}
		</Fragment>
	);
}
