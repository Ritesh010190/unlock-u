import React, { useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
// import { ActiveUserIcon } from '../../../config/svg/CommonSvgIcon';
import { ViewFeedback, AskFeedbackIcon, GiveFeedbackIcon } from '../../../config/svg/PersonalFeedbackSvg';
import LinearLoader from '../../Common/Loader';
import { ViewPersonalFeedBackDirect } from '../ViewPersonalFeedBackDirect';
import { getLocalStorageItem } from '../../../services/StorageService';
import { getUserDetails } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { DownloadIcon } from '../../../config/svg/CommonSvg';
import { fetchFeedbackReport } from '../../../action/myGoal';

export default function Feedback() {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser') || '') : null;
	const userDetail = getUserDetails();

	const [currentActiveTab, setCurrentActiveTab] = useState<Number>(1);
	const [loader, setLoader] = useState<any>(false);
	const [formDataUpdated, setFormDataUpdated] = useState<any>(false);
	const [feedbackData, setFeedbackData] = useState([]);
	const [isDownloadDisabled, setIsDownloadDisabled] = useState(false);
	const [peopleFeedbackLoader, setPeopleFeedbackLoader] = useState(false);

	const handleBoxClick = (event: any, boxType: Number) => {
		setCurrentActiveTab(boxType || 1);
	};

	const RenderSelectedTabData = () => {
		const props = {
			setLoader,
			userDetail,
			currentUser,
			setFormDataUpdated,
			loader,
			feedbackData,
			isPeoplePage: false,
			setIsDownloadDisabled,
		};

		return currentActiveTab === 1 ? <ViewPersonalFeedBackDirect {...props} /> : <>{currentActiveTab}</>;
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
			// .catch((e: any) => console.log(e));
		}
	};

	return (
		<Box>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Box className='feedback-states-area'>
				<Box
					className={`feedback-state-box ${currentActiveTab === 1 ? 'active' : ''}`}
					onClick={(event: any) => handleBoxClick(event, 1)}
				>
					<Typography variant='h2' className='feedback-state-title'>
						<ViewFeedback />
						10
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
						10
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
						10
					</Typography>
					<Typography variant='h4' className='feedback-state-count'>
						{t('feedbacksGiven')}
					</Typography>
				</Box>
				<Box
					className={`feedback-state-box ${currentActiveTab === 4 ? 'active' : ''}`}
					onClick={(event: any) => handleBoxClick(event, 4)}
				>
					<Typography variant='h2' className='feedback-state-title'>
						<ViewFeedback />
						10
					</Typography>
					<Typography variant='h4' className='feedback-state-count'>
						{t('feedbacksRequestPending')}
					</Typography>
				</Box>
			</Box>
			<Box style={{ padding: 20 }}>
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
				{RenderSelectedTabData()}
			</Box>
		</Box>
	);
}
