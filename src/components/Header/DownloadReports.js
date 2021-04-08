import React, { useRef, useState } from 'react';
import { Box, MenuItem, Typography } from '@material-ui/core';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';
import { DownloadIcon } from '../../config/svg/CommonSvg';
import { CSVLink } from 'react-csv';
import { Fragment } from 'react';

export default function DownloadReports(props) {
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	const progressRef = useRef();
	const quarterRef = useRef();
	const statusRef = useRef();

	const [progressLoader, setProgressLoader] = useState(false);
	const [quarterLoader, setQuarterLoader] = useState(false);
	const [statusLoader, setStatusLoader] = useState(false);

	const [statusReportData, setStatusReportData] = useState([]);
	const statusReport = async () => {
		if (!statusLoader) {
			setStatusLoader(true);
			const data = `cycle=${cycleId}&year=${selectedYear}`;
			await props
				.fetchStatusReport(data)
				.then((r) => setStatusReportData(r.data.entity))
				.catch((e) => console.log(e));
			statusRef.current.link.click();
			setStatusLoader(false);
		}
	};

	const [quarterReportData, setQuarterReportData] = useState([]);
	const quarterReport = async () => {
		if (!quarterLoader) {
			setQuarterLoader(true);
			const data = `cycle=${cycleId}&year=${selectedYear}`;
			await props
				.fetchQuarterReport(data)
				.then((r) => setQuarterReportData(r.data.entity))
				.catch((e) => console.log(e));
			quarterRef.current.link.click();
			setQuarterLoader(false);
		}
	};

	const [progressReportData, setProgressReportData] = useState([]);
	const progressReport = async () => {
		if (!progressLoader) {
			setProgressLoader(true);
			const data = `cycle=${cycleId}&year=${selectedYear}`;
			await props
				.fetchProgressReport(data)
				.then((r) => setProgressReportData(r.data.entity))
				.catch((e) => console.log(e));
			progressRef.current.link.click();
			setProgressLoader(false);
		}
	};

	return (
		<Fragment>
			{userDetail && userDetail.loggedInAs && userDetail.loggedInAs === 'Admin' && (
				<Fragment>
					<MenuItem className='reports-download'>
						<DownloadIcon />
						{statusLoader && (
							<Box className='spinner'>
								<Box className='bounce1'></Box>
								<Box className='bounce2'></Box>
								<Box className='bounce3'></Box>
							</Box>
						)}
						<Typography onClick={statusReport} variant='button'>
							Status Report
						</Typography>
						<CSVLink
							data={statusReportData}
							headers={[
								{ key: 'employeeCode', label: 'Employee ID' },
								{ key: 'firstName', label: 'Employee First Name' },
								{ key: 'lastName', label: 'Employee Last Name' },
								{ key: 'business', label: 'Business' },
								{ key: 'lobName', label: 'LOB Name' },
								{ key: 'division', label: 'Division' },
								{ key: 'roleName', label: 'Role Name' },
								{ key: 'emailId', label: 'Mail Id' },
								{ key: 'status', label: 'Status' },
							]}
							filename='statusReports.csv'
							style={{ display: 'none' }}
							ref={statusRef}
							target='_blank'
						/>
					</MenuItem>

					<MenuItem className='reports-download'>
						<DownloadIcon />
						{quarterLoader && (
							<Box className='spinner'>
								<Box className='bounce1'></Box>
								<Box className='bounce2'></Box>
								<Box className='bounce3'></Box>
							</Box>
						)}
						<Typography onClick={quarterReport} variant='button'>
							Quarter Report
						</Typography>
						<CSVLink
							data={quarterReportData}
							headers={[
								{ key: 'employeeCode', label: 'Employee ID' },
								{ key: 'firstName', label: 'Employee First Name' },
								{ key: 'lastName', label: 'Employee Last Name' },
								{ key: 'objectiveName', label: 'OKR' },
								{ key: 'objectiveDesc', label: 'OKR Description' },
								{ key: 'firstNameRTo', label: 'Reporting To First Name' },
								{ key: 'lastNameRTo', label: 'Reporting To Last Name' },
								{ key: 'cycle', label: 'Cycle' },
								{ key: 'score', label: 'Score' },
							]}
							filename='quarterReports.csv'
							style={{ display: 'none' }}
							ref={quarterRef}
							target='_blank'
						/>
					</MenuItem>

					<MenuItem className='reports-download'>
						<DownloadIcon />
						{progressLoader && (
							<Box className='spinner'>
								<Box className='bounce1'></Box>
								<Box className='bounce2'></Box>
								<Box className='bounce3'></Box>
							</Box>
						)}
						<Typography onClick={progressReport} variant='button'>
							Progress Report
						</Typography>
						<CSVLink
							data={progressReportData}
							headers={[
								{ key: 'employeeCode', label: 'Employee ID' },
								{ key: 'firstName', label: 'Employee First Name' },
								{ key: 'lastName', label: 'Employee Last Name' },
								{ key: 'lobName', label: 'LOB Name' },
								{ key: 'orgOkrScore', label: 'Organizational Score' },
								{ key: 'privateOkrScore', label: 'Private Score' },
								{ key: 'totalOkrScore', label: 'Score' },
							]}
							filename='progressReports.csv'
							style={{ display: 'none' }}
							ref={progressRef}
							target='_blank'
						/>
					</MenuItem>
				</Fragment>
			)}
		</Fragment>
	);
}
