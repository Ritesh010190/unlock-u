import React, { useEffect, useRef, useState } from 'react';
import { Button, CircularProgress, MenuItem, MenuList, Typography } from '@material-ui/core';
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
		setStatusLoader(true);
		const data = `cycle=${cycleId}&year=${selectedYear}`;
		await props
			.fetchStatusReport(data)
			.then((r) => setStatusReportData(r.data.entity))
			.catch((e) => console.log(e));
		statusRef.current.link.click();
		setStatusLoader(false);
	};

	const [quarterReportData, setQuarterReportData] = useState([]);
	const quarterReport = async () => {
		setQuarterLoader(true);
		const data = `cycle=${cycleId}&year=${selectedYear}`;
		await props
			.fetchQuarterReport(data)
			.then((r) => setQuarterReportData(r.data.entity))
			.catch((e) => console.log(e));
		quarterRef.current.link.click();
		setQuarterLoader(false);
	};

	const [progressReportData, setProgressReportData] = useState([]);
	const progressReport = async () => {
		setProgressLoader(true);
		const data = `cycle=${cycleId}&year=${selectedYear}`;
		await props
			.fetchProgressReport(data)
			.then((r) => setProgressReportData(r.data.entity))
			.catch((e) => console.log(e));
		progressRef.current.link.click();
		setProgressLoader(false);
	};

	return (
		<Fragment>
			{userDetail && userDetail.loggedInAs && userDetail.loggedInAs === 'Admin' && (
				<MenuList className='drawer-link-list'>
					<MenuItem className='settings-link reports-download'>
						<DownloadIcon />
						{statusLoader && <CircularProgress size={43} className='download-pdf-loader' thickness={2} />}
						<Typography onClick={statusReport} variant='button'>
							Status Report
						</Typography>
						<CSVLink
							data={statusReportData}
							filename='statusReports.csv'
							style={{ display: 'none' }}
							ref={statusRef}
							target='_blank'
						/>
					</MenuItem>

					<MenuItem className='settings-link reports-download'>
						<DownloadIcon />
						{quarterLoader && <CircularProgress size={43} className='download-pdf-loader' thickness={2} />}
						<Typography onClick={quarterReport} variant='button'>
							Quarter Report
						</Typography>
						<CSVLink
							data={quarterReportData}
							filename='quarterReports.csv'
							style={{ display: 'none' }}
							ref={quarterRef}
							target='_blank'
						/>
					</MenuItem>

					<MenuItem className='settings-link reports-download'>
						<DownloadIcon />
						{progressLoader && <CircularProgress size={43} className='download-pdf-loader' thickness={2} />}
						<Typography onClick={progressReport} variant='button'>
							Progress Report
						</Typography>
						<CSVLink
							data={progressReportData}
							filename='progressReports.csv'
							style={{ display: 'none' }}
							ref={progressRef}
							target='_blank'
						/>
					</MenuItem>
				</MenuList>
			)}
		</Fragment>
	);
}
