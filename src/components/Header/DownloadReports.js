import React, { useEffect, useState } from 'react';
import { MenuItem, MenuList } from '@material-ui/core';
import { JsonToExcel } from 'react-json-excel';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { DownloadIcon } from '../../config/svg/CommonSvg';

export default function DownloadReports(props) {
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	useEffect(() => {
		if (userDetail.loggedInAs &&
			userDetail.loggedInAs === 'Admin' && 
			getLocalStorageItem('LoginAs') === 'user') {
				const data = `cycle=${cycleId}&year=${selectedYear}`;
				statusReport(data);
				quarterReport(data);
				progressReport(data);
		}
	}, []);

	const [statusReportData, setStatusReportData] = useState([]);
	const statusReport = async (data) => {
		let resp = await props.fetchStatusReport(data);
		setStatusReportData(resp.data.entity);
	};

	const [quarterReportData, setQuarterReportData] = useState([]);
	const quarterReport = async (data) => {
		let resp = await props.fetchQuarterReport(data);
		setQuarterReportData(resp.data.entity);
	};

	const [progressReportData, setProgressReportData] = useState([]);
	const progressReport = async (data) => {
		let resp = await props.fetchProgressReport(data);
		setProgressReportData(resp.data.entity);
	};

	return (
		<MenuList className='drawer-link-list'>
			{statusReportData && statusReportData.length > 0 && (
				<MenuItem className='settings-link reports-download'>
					<DownloadIcon />
					<JsonToExcel
						data={statusReportData}
						className=''
						filename='statusReports'
						fields={{
							employeeCode: 'Employee ID',
							firstName: 'Employee First Name',
							lastName: 'Employee Last Name',
							business: 'Business',
							lobName: 'LOB Name',
							division: 'Division',
							roleName: 'Role Name',
							emailId: 'Mail Id',
							status: 'Status',
						}}
						text='Status Report'
					/>
				</MenuItem>
			)}

			{quarterReportData && quarterReportData.length > 0 && (
				<MenuItem className='settings-link reports-download'>
					<DownloadIcon />
					<JsonToExcel
						data={quarterReportData}
						className=''
						filename='quarterReports'
						fields={{
							employeeCode: 'Employee ID',
							firstName: 'Employee First Name',
							lastName: 'Employee Last Name',
							objectiveName: 'OKR',
							objectiveDesc: 'OKR Description',
							firstNameRTo: 'Reporting To First Name',
							lastNameRTo: 'Reporting To Last Name',
							cycle: 'Cycle',
							score: 'score',
						}}
						text='Quarter Report'
					/>
				</MenuItem>
			)}

			{progressReportData && progressReportData.length > 0 && (
				<MenuItem className='settings-link reports-download'>
					<DownloadIcon />
					<JsonToExcel
						data={progressReportData}
						className=''
						filename='progressReports'
						fields={{
							employeCode: 'Employee ID',
							firstName: 'Employee First Name',
							lastName: 'Employee Last Name',
							lobName: 'LOB Name',
							orgOkrScore: 'Organizational Score',
							privateOkrScore: 'Private Score',
							totalOkrScore: 'Score',
						}}
						text='Progress Report'
					/>
				</MenuItem>
			)}
		</MenuList>
	);
}
