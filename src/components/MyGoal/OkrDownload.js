import React, { useState, useRef, Fragment, useEffect } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { OkrDetailPdf } from './OkrDetailPdf';
import { Box, Button, CircularProgress } from '@material-ui/core';
import { DownloadIcon } from '../../config/svg/CommonSvg';

export default function OkrDownload(props) {
	const textInput = useRef();
	const [okrDetail, setOkrDetail] = useState(undefined);
	const [show, setShow] = useState(false);
	const [loader, setLoader] = useState(false);
	const { userDetail, cycleId, currentYear } = props;

	useEffect(() => {
		fetchOkrDetail(false);
		return () => {
			clearTimeout();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const fetchOkrDetail = async (download) => {
		try {
			const requestData = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${currentYear}`;
			let res = await props.downloadPdf(requestData);
			setShow(true);
			setOkrDetail(res.data.entity);
			if (download) {
				setTimeout(() => {
					textInput.current.click();
					setLoader(false);
				}, 2000);
			}
		} catch (error) {}
	};

	const downloadPdf = () => {
		setLoader(true);
		fetchOkrDetail(true);
	};

	return (
		<Fragment>
			<Fragment>
				<Button className='download-btn' onClick={() => downloadPdf()}>
					<DownloadIcon />
					<CircularProgress size={43} className='download-pdf-loader' thickness={2} />
					{loader && <CircularProgress size={43} className='download-pdf-loader' thickness={2} />}
				</Button>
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
