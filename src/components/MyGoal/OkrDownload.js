import React, { useState, useRef, Fragment, useEffect } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { OkrDetailPdf } from './OkrDetailPdf';
import { Button } from '@material-ui/core';
import { DownloadIcon } from '../../config/svg/CommonSvg';

export default function OkrDownload(props) {
	const textInput = useRef();
	const [okrDetail, setOkrDetail] = useState(undefined);
	const [show, setShow] = useState(false);
	// const [loader, setLoader] = useState(false);
	const { userDetail, cycleId, currentYear } = props;

	useEffect(() => {
		return () => {
			clearTimeout();
		};
	}, []);

	const fetchOkrDetail = async () => {
		try {
			const requestData = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${currentYear}`;
			let res = await props.downloadPdf(requestData);
			setShow(true);
			setOkrDetail(res.data.entity);
			setTimeout(() => {
				textInput.current.click();
				// setLoader(false);
			}, 1000);
		} catch (error) {}
	};

	const downloadPdf = () => {
		// setLoader(true);
		fetchOkrDetail();
	};

	return (
		<Fragment>
			{/* {loader && <LinearLoader />} */}
			<Fragment>
				{/* { !isDashboard && ( */}
				<Button className='download-btn' onClick={() => downloadPdf()}>
					<DownloadIcon />
				</Button>
				{/* )} */}
				{show && (
					<PDFDownloadLink
						document={okrDetail && <OkrDetailPdf data={okrDetail} />}
						fileName={okrDetail && `${okrDetail.name}_${okrDetail.myGoalsPeriod}.pdf`}
						style={{ display: 'none' }}
					>
						<Button className='download-btn' ref={textInput}>
							<DownloadIcon />
						</Button>
					</PDFDownloadLink>
				)}
			</Fragment>
		</Fragment>
	);
}
