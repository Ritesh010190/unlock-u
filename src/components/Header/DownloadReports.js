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
		if (!getLocalStorageItem('fetchStatusReport')) {
			let resp = await props.fetchStatusReport(data);
			setLocalStorageItem('fetchStatusReport', JSON.stringify(resp.data.entity));
			setStatusReportData(resp.data.entity);
		} else {
			setStatusReportData(JSON.parse(getLocalStorageItem('fetchStatusReport')));
		}
	};

	const [quarterReportData, setQuarterReportData] = useState([]);
	const quarterReport = async (data) => {
		if (!getLocalStorageItem('fetchQuarterReport')) {
			let resp = await props.fetchQuarterReport(data);
			setLocalStorageItem('fetchQuarterReport', JSON.stringify(resp.data.entity));
			setQuarterReportData(resp.data.entity);
		} else {
			setQuarterReportData(JSON.parse(getLocalStorageItem('fetchQuarterReport')));
		}
	};

	const [progressReportData, setProgressReportData] = useState([]);
	const progressReport = async (data) => {
		if (!getLocalStorageItem('fetchProgressReport')) {
			let resp = await props.fetchProgressReport(data);
			setLocalStorageItem('fetchProgressReport', JSON.stringify(resp.data.entity));
			setProgressReportData(resp.data.entity);
		} else {
			setProgressReportData(JSON.parse(getLocalStorageItem('fetchProgressReport')));
		}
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
