import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { ViewFeedback, AskFeedbackIcon, GiveFeedbackIcon } from '../../../config/svg/PersonalFeedbackSvg';
import LinearLoader from '../../Common/Loader';
import { ViewPersonalFeedBackDirect } from '../ViewPersonalFeedBackDirect';
import { getLocalStorageItem, removeLocalStorageItem } from '../../../services/StorageService';
import { formatFeedbackDate, getUserDetails } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg, DownloadIcon } from '../../../config/svg/CommonSvg';
import { fetchFeedbackReport } from '../../../action/myGoal';
import RequestPersonalFeedbackDirect from '../RequestPersonalFeedbackDirect';
import AlertDialog from '../../Common/Dialog';
import GivePersonalFeedbackDirect from '../GivePersonalFeedbackDirect';
import { FeedbackDrawer } from '../FeedbackDrawer';
import { getAllFeedbackCount } from '../../../action/personalFeedback';
import { PendingPersonalFeedBackDirect } from '../PendingPersonalFeedBackDirect';
import '../../../styles/pages/engagement/feedback.scss';

export default function Feedback(props: any) {
	const { selectedDateRange } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const { feedbackRedirectionDetails } = useSelector((state: any) => state.notificationReducer);
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser') || '') : null;
	const activeFeedbackTab = getLocalStorageItem('activeFeedbackStateBox') || 0;
	const userDetail = getUserDetails();

	const [allFeedbackCount, setAllFeedbackCount] = useState<any>();
	const [currentActiveTab, setCurrentActiveTab] = useState<Number>(1);
	const [loader, setLoader] = useState<any>(false);
	const [formDataUpdated, setFormDataUpdated] = useState<any>(false);
	const [feedbackLocalData, setFeedbackLocalData] = useState<any>({});
	const [isDownloadDisabled, setIsDownloadDisabled] = useState(false);
	const [peopleFeedbackLoader, setPeopleFeedbackLoader] = useState(false);
	const [modalWarningOpen, setWarningModalOpen] = useState(false);
	const [openDrawer, setOpenDrawer] = useState<any>({
		open: false,
		details: null,
	});
	const [isNewFeedbackCreated, setIsNewFeedbackCreated] = useState(false);

	useEffect(() => {
		fetchAllFeedbackCount();

		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedDateRange]);

	useEffect(() => {
		if (activeFeedbackTab) {
			let activeFeedbackTabVal = parseInt(activeFeedbackTab);
			if (activeFeedbackTabVal > 0) {
				setCurrentActiveTab(activeFeedbackTabVal);
			}
			removeLocalStorageItem('activeFeedbackStateBox');
		}
	}, []);

	// useEffect(() => {
	// 	if (feedbackRedirectionDetails) {
	// 		debugger;
	// 		const { showPersonalFeedback, pfRedirection, feedbackData } = feedbackRedirectionDetails || {};
	// 		if (pfRedirection && Boolean(showPersonalFeedback)) {
	// 			if (showPersonalFeedback === 'give') {
	// 				setOpenDrawer({ open: true, details: feedbackData, isRedirection: true });
	// 			}
	// 		}
	// 	}
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [feedbackRedirectionDetails]);

	const fetchAllFeedbackCount = async () => {
		setLoader(true);

		const startDate = selectedDateRange?.start?._d || new Date();
		const endDate = selectedDateRange?.end?._d || new Date();

		const requestPayload = {
			employeeId: userDetail.employeeId,
			startDate: formatFeedbackDate(startDate),
			endDate: formatFeedbackDate(endDate),
		};
		const response: any = await dispatch(getAllFeedbackCount(requestPayload));
		setLoader(false);
		if (response && response.data && response.data.status === 200) {
			const { entity } = response.data || {};
			setAllFeedbackCount(entity || {});
		}
	};
	const handleBoxClick = (event: any, boxType: Number) => {
		allFeedbackCount && setCurrentActiveTab(boxType || 1);
	};

	/** open popup for warning */
	const handleDrawerConfirmation = (event: any) => {
		if (formDataUpdated) {
			setWarningModalOpen(true);
		} else {
			handleWaringCloseModal(event, 1);
		}
	};

	/** open warning popup */
	const handleWaringCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			handlePersonalFeedbackClose(e, '');
		}
		setWarningModalOpen(false);
	};

	/** Close Personal Feedback Drawer  */
	const handlePersonalFeedbackClose = (e: any, type: any) => {
		if (openDrawer?.details) {
			fetchAllFeedbackCount();
		} else if (type === 'save') {
			fetchAllFeedbackCount();
		}
		setOpenDrawer({ open: false, details: null });
	};
	const handleDrawerCloseAfterSave = (feedbackType: String, type: any) => {
		if (feedbackType === 'GiveFeedback') {
			setIsNewFeedbackCreated(true);
		} else if (feedbackType === 'AskFeedback') {
			setIsNewFeedbackCreated(true);
		} else if (feedbackType === 'RequestedFeedback') {
			setIsNewFeedbackCreated(true);
		}
		handlePersonalFeedbackClose({}, type || '');
	};

	const openDrawerToGiveFeedback = (record: any) => {
		setOpenDrawer({ open: true, details: record });
	};

	const RenderSelectedTabData = () => {
		const { showPersonalFeedback, pfRedirection, feedbackData } = feedbackRedirectionDetails || {};

		switch (currentActiveTab) {
			case 1:
				return (
					<ViewPersonalFeedBackDirect
						{...props}
						setLoader={setLoader}
						userDetail={userDetail}
						currentUser={currentUser}
						setFormDataUpdated={setFormDataUpdated}
						loader={loader}
						feedbackData={feedbackData}
						isPeoplePage={false}
						setIsDownloadDisabled={setIsDownloadDisabled}
						selectedDateRange={selectedDateRange}
						feedbackRedirectionDetails={feedbackRedirectionDetails}
						showPersonalFeedback={showPersonalFeedback}
						pfRedirection={pfRedirection}
					/>
				);
			case 2:
				return (
					<RequestPersonalFeedbackDirect
						{...props}
						tabValue={1}
						changeTabValue={() => {}}
						setLoader={setLoader}
						loader={loader}
						handleDrawerConfirmation={handleDrawerConfirmation}
						setFormDataUpdated={setFormDataUpdated}
						handlePersonalFeedbackClose={handlePersonalFeedbackClose}
						loggedInUser={!currentUser}
						currentUser={currentUser}
						userDetail={userDetail}
						selectedDateRange={selectedDateRange}
						isNewFeedbackCreated={isNewFeedbackCreated}
						setIsNewFeedbackCreated={setIsNewFeedbackCreated}
					/>
				);
			case 3:
				return (
					<GivePersonalFeedbackDirect
						{...props}
						tabValue={1}
						changeTabValue={() => {}}
						setLoader={setLoader}
						loader={loader}
						handleDrawerConfirmation={handleDrawerConfirmation}
						setFormDataUpdated={setFormDataUpdated}
						handlePersonalFeedbackClose={handlePersonalFeedbackClose}
						loggedInUser={!currentUser}
						currentUser={currentUser}
						userDetail={userDetail}
						feedbackData={feedbackData}
						selectedDateRange={selectedDateRange}
						isNewFeedbackCreated={isNewFeedbackCreated}
						setIsNewFeedbackCreated={setIsNewFeedbackCreated}
						showPersonalFeedback={showPersonalFeedback}
						pfRedirection={pfRedirection}
					/>
				);
			case 4:
				return (
					<PendingPersonalFeedBackDirect
						{...props}
						tabValue={1}
						changeTabValue={() => {}}
						setLoader={setLoader}
						loader={loader}
						handleDrawerConfirmation={handleDrawerConfirmation}
						setFormDataUpdated={setFormDataUpdated}
						handlePersonalFeedbackClose={handlePersonalFeedbackClose}
						loggedInUser={!currentUser}
						currentUser={currentUser}
						userDetail={userDetail}
						selectedDateRange={selectedDateRange}
						openDrawerToGiveFeedback={openDrawerToGiveFeedback}
						isNewFeedbackCreated={isNewFeedbackCreated}
						setIsNewFeedbackCreated={setIsNewFeedbackCreated}
					/>
				);
			default:
				return <></>;
		}
	};

	const feedbackReport = async () => {
		if (!peopleFeedbackLoader) {
			setPeopleFeedbackLoader(true);
			const responseData: any = await dispatch(fetchFeedbackReport(`empId=${currentUser.employeeId}&type=3`));
			if (responseData) {
				const url = window.URL.createObjectURL(new Blob([responseData.data]));
				const link = document.createElement('a');
				link.href = url;
				let filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				let matches = filenameRegex.exec(responseData.headers['content-disposition']);
				link.setAttribute('download', matches && matches.length > 0 ? matches[1] : 'Feedback.xlsx');
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
				setPeopleFeedbackLoader(false);
			}
		}
	};

	const handleAddClick = (e: any) => {
		e.preventDefault();
		setOpenDrawer({ open: true, details: null });
	};

	return (
		<Box>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			{currentActiveTab ? (
				<Box className='feedback-states-area'>
					<Box
						className={`feedback-state-box ${currentActiveTab === 1 ? 'active' : ''}`}
						onClick={(event: any) => handleBoxClick(event, 1)}
					>
						<Typography variant='h2' className='feedback-state-title'>
							<ViewFeedback />
							{allFeedbackCount?.feedbackReceived || 0}
						</Typography>
						<Typography variant='h4' className='feedback-state-count'>
							{t('feedbacksReceived')}
						</Typography>
					</Box>
					<Box
						className={`feedback-state-box ${currentActiveTab === 2 ? 'active' : ''}`}
						onClick={(event: any) => handleBoxClick(event, 2)}
					>
						<Typography variant='h2' className='feedback-state-title'>
							<AskFeedbackIcon />
							{allFeedbackCount?.feedbackRequested || 0}
						</Typography>
						<Typography variant='h4' className='feedback-state-count'>
							{t('feedbacksRequested')}
						</Typography>
					</Box>
					<Box
						className={`feedback-state-box ${currentActiveTab === 3 ? 'active' : ''}`}
						onClick={(event: any) => handleBoxClick(event, 3)}
					>
						<Typography variant='h2' className='feedback-state-title'>
							<GiveFeedbackIcon />
							{allFeedbackCount?.feedbackGiven || 0}
						</Typography>
						<Typography variant='h4' className='feedback-state-count'>
							{t('feedbacksShared')}
						</Typography>
					</Box>
					<Box
						className={`feedback-state-box ${currentActiveTab === 4 ? 'active' : ''}`}
						onClick={(event: any) => handleBoxClick(event, 4)}
					>
						<Typography variant='h2' className='feedback-state-title'>
							<ViewFeedback />
							{allFeedbackCount?.feedbackRequestPending || 0}
						</Typography>
						<Typography variant='h4' className='feedback-state-count'>
							{t('feedbacksRequestPending')}
						</Typography>
					</Box>
				</Box>
			) : (
				<></>
			)}
			<Box className='feedback-list-head'>
				<Box className='feedback-list-head-left'>
					{currentActiveTab === 1 && <Typography variant='h2'>{t('feedbacksReceived')}</Typography>}
					{currentActiveTab === 2 && <Typography variant='h2'>{t('feedbacksRequested')}</Typography>}
					{currentActiveTab === 3 && <Typography variant='h2'>{t('feedbacksShared')}</Typography>}
					{currentActiveTab === 4 && <Typography variant='h2'>{t('feedbacksRequestPending')}</Typography>}
				</Box>
				<Box className='feedback-list-head-right'>
					{currentActiveTab === 2 || currentActiveTab === 3 ? (
						<Box>
							<OKRButton
								className='add-btn'
								icon={<AddIconSvg />}
								title={currentActiveTab === 2 ? 'Request Feedback' : 'Give Feedback'}
								handleClick={handleAddClick}
							/>
						</Box>
					) : (
						<></>
					)}
				</Box>
			</Box>
			<Box>
				{currentUser && isDownloadDisabled && (
					<OKRButton
						className='btn-circle-blue'
						icon={<DownloadIcon />}
						title={'Download'}
						handleClick={() => {
							feedbackReport();
						}}
					></OKRButton>
				)}
				{allFeedbackCount ? RenderSelectedTabData() : <></>}
			</Box>
			{openDrawer && openDrawer?.open ? (
				<FeedbackDrawer
					{...props}
					open={openDrawer?.open || false}
					editableDetails={openDrawer?.details || null}
					handleDrawerCloseAfterSave={handleDrawerCloseAfterSave}
					type={currentActiveTab}
					tabValue={0}
					changeTabValue={() => {}}
					setLoader={setLoader}
					loader={loader}
					handleDrawerConfirmation={handleDrawerConfirmation}
					setFormDataUpdated={setFormDataUpdated}
					handlePersonalFeedbackClose={handleDrawerCloseAfterSave}
					loggedInUser={!currentUser}
					currentUser={currentUser}
					userDetail={userDetail}
					feedbackData={feedbackLocalData || {}}
					selectedDateRange={selectedDateRange}
				/>
			) : (
				<></>
			)}
			{modalWarningOpen && (
				<AlertDialog
					module='mygoal'
					message={t('unSavedItemAlert')}
					handleCloseModal={handleWaringCloseModal}
					modalOpen={modalWarningOpen}
				/>
			)}
		</Box>
	);
}
