import React, { useState, useRef, Fragment, useEffect } from 'react';
import { Button, Tooltip } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { useDispatch } from 'react-redux';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { DownloadIcon } from '../../../config/svg/CommonSvg';
import { getMeetingNotes } from '../../../action/oneOnOneRequest';
import { getUserDetails } from '../../../config/utils';
import { MeetingDetailPdf } from './MeetingDetailPdf';

export default function MeetingNotesDownload(props) {
	const { itemDetail, setLoader } = props;
	const { enqueueSnackbar } = useSnackbar();
	const textInput = useRef();
	const [meetingDetail, setMeetingDetail] = useState(null);
	const [loggedInDetail, setLoggedInDetail] = useState(null);
	const [otherDetail, setOtherDetail] = useState(null);
	const [show, setShow] = useState(false);
	// const [loader, setLoader] = useState(false);
	const dispatch = useDispatch();
	useEffect(() => {
		return () => {
			clearTimeout();
		};
	}, []);
	useEffect(() => {
		if (meetingDetail && loggedInDetail && otherDetail) {
			setShow(true);
			setTimeout(() => {
				textInput.current.click();
				setLoader(false);
			}, 1000);
		}
	}, [meetingDetail, loggedInDetail, otherDetail]);

	const uerDetails = getUserDetails();
	const fetchOkrDetail = async (e, item) => {
		try {
			const requestParams = `OneToOneDetailId=${item?.oneToOneDetailId}`;
			const res = await dispatch(getMeetingNotes(requestParams));
			if (res) {
				if (res && res.data && res.data.status === 200) {
					//setShow(true);
					setMeetingDetail(res.data.entity);
					const { requestedToEmployee, requestedToNotes, requestedFromEmployee, requestedFromNotes } = res.data.entity;
					if (uerDetails?.employeeId === res.data.entity.requestedTo) {
						setLoggedInDetail({ myDetail: requestedToEmployee, myNotes: requestedToNotes });
						setOtherDetail({ otherDetail: requestedFromEmployee, otherNotes: requestedFromNotes });
					} else {
						setLoggedInDetail({ myDetail: requestedFromEmployee, myNotes: requestedFromNotes });
						setOtherDetail({ otherDetail: requestedToEmployee, otherNotes: requestedToNotes });
					}

					// setTimeout(() => {
					// 	textInput.current.click();
					// 	setLoader(false);
					// }, 1000);
				} else {
					setLoader(false);
					setShow(false);
					setMeetingDetail('');
					setLoggedInDetail('');
					setOtherDetail('');
					enqueueSnackbar('Error occurred while downloading Meeting Notes', {
						variant: 'error',
						autoHideDuration: 3000,
					});
				}
			}
		} catch (error) {
			setLoader(false);
			setShow(false);
			setMeetingDetail('');
			setLoggedInDetail('');
			setOtherDetail('');
			enqueueSnackbar('Error occurred while downloading Meeting Notes', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	};

	const downloadPdf = (e, item) => {
		setLoader(true);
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

				{show && meetingDetail && loggedInDetail && otherDetail && (
					<PDFDownloadLink
						document={
							meetingDetail && (
								<MeetingDetailPdf
									data={meetingDetail}
									loggedInDetail={loggedInDetail}
									otherDetail={otherDetail}
									{...props}
								/>
							)
						}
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
