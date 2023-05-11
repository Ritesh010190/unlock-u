import React, { useState, useRef, Fragment, useEffect } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { MeetingDetailPdf } from './MeetingDetailPdf';
import { Button, Tooltip } from '@material-ui/core';
import { DownloadIcon } from '../../../config/svg/CommonSvg';
import { getMeetingNotes } from '../../../action/oneOnOneRequest';
import { useDispatch } from 'react-redux';
export default function MeetingNotesDownload(props) {
	const { itemDetail } = props;
	const textInput = useRef();
	const [meetingDetail, setMeetingDetail] = useState(undefined);
	const [show, setShow] = useState(false);
	// const [loader, setLoader] = useState(false);
	const dispatch = useDispatch();
	useEffect(() => {
		return () => {
			clearTimeout();
		};
	}, []);

	const fetchOkrDetail = async (e, item) => {
		try {
			const requestParams = `OneToOneDetailId=${item?.oneToOneDetailId}`;
			const res = await dispatch(getMeetingNotes(requestParams));
			setShow(true);
			setMeetingDetail(res.data.entity);
			setTimeout(() => {
				textInput.current.click();
				// setLoader(false);
			}, 1000);
		} catch (error) {}
	};

	const downloadPdf = (e, item) => {
		// setLoader(true);
		fetchOkrDetail(e, item);
	};

	return (
		<Fragment>
			{/* {loader && <LinearLoader />} */}
			<Fragment>
				<Tooltip title={'Download MOM'} arrow>
					<Button className='download-btn btn-link' onClick={(e) => downloadPdf(e, itemDetail)}>
						<DownloadIcon />
					</Button>
				</Tooltip>

				{show && (
					<PDFDownloadLink
						document={meetingDetail && <MeetingDetailPdf data={meetingDetail} />}
						fileName={meetingDetail && `${'Meeting Notes'}.pdf`}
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
