import React, { useState, useRef, Fragment, useEffect } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { MeetingDetailPdf } from './MeetingDetailPdf';
import { Button, Tooltip } from '@material-ui/core';
import { DownloadIcon } from '../../../config/svg/CommonSvg';

export default function MeetingNotesDownload(props) {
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
			// const requestData = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${currentYear}`;
			// let res = await props.downloadPdf(requestData);
			setShow(true);
			setOkrDetail({});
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
				<Tooltip title={'Download MOM'} arrow>
					<Button className='download-btn btn-link' onClick={() => downloadPdf()}>
						<DownloadIcon />
					</Button>
				</Tooltip>

				{show && (
					<PDFDownloadLink
						document={okrDetail && <MeetingDetailPdf data={okrDetail} />}
						fileName={'test.pdf'}
						style={{ display: 'none' }}
					>
						<Tooltip title={'Download MOM'} arrow>
							<Button className='download-btn' ref={textInput}>
								<DownloadIcon />
							</Button>
						</Tooltip>
					</PDFDownloadLink>
				)}
			</Fragment>
		</Fragment>
	);
}
