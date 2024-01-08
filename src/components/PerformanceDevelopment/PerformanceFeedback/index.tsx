import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg } from '../../../config/svg/CommonSvgIcon';
import { CreateFeedback } from './CreateFeedback';
import '../../../styles/pages/performance-development/performanceFeedback.scss';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import WelcomeImage from '../../../images/my-goal-bg.svg';
import { CommonFilters } from '../Common/CommonFilters';
import {
	deleteFeedbackPlan,
	getFeedbackListingData,
	getFeedbackStatusDetails,
	getPipListingFilter,
	reloadFeedbackList,
} from '../../../action/performanceImprovementPlan';
import { useDispatch, useSelector } from 'react-redux';
import { formatFeedbackDate, getUserDetails } from '../../../config/utils';
import { FeedbackMyList } from './FeedbackMyList';
import { ViewFeedback } from './ViewFeedback';
import { useSnackbar } from 'notistack';
import { globalSearchAPIWithTeam } from '../../../action/search';
import { CreateOneOnOne } from '../../Engagement/Request1on1/CreateOneOnOne';
import { getOkrMasterData } from '../../../action/myGoal';
import { Enums } from '../../../config/enums';
import { DialogComponent } from '../../Admin/CommonComponent/DialogComponent';

export const PerformanceFeedback = (props: any) => {
	const { loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();
	const userDetails = getUserDetails();
	const { okrMasterData } = useSelector((state: any) => state?.okrReducer);

	let defaultFinalSettings = {
		...{
			resolvedStatus: [],
			status: [],
			start: [],
			filterData: [],
			timeframe: [],
		},
	};
	const [finalFilterCondition, setFinalFilterCondition] = useState<any>(defaultFinalSettings);
	const [noRecords, setNoRecords] = useState<boolean>(false);
	const [selectedFilterDateRange, setSelectedFilterDateRange] = useState<any>(null);
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);

	const pageSize = 3;

	const [searchValue, setSearchValue] = useState('');
	const [myPagingInfo, setMyPagingInfo] = useState({
		pageIndex: 1,
		pageSize: 3,
		totalPages: 0,
		totalRecords: 0,
	});
	const [otherPagingInfo, setOtherPagingInfo] = useState({
		pageIndex: 1,
		pageSize: 3,
		totalPages: 0,
		totalRecords: 0,
	});
	const [openCreatePipForm, setOpenCreatePipForm] = useState<any>({
		open: false,
		pipFormEditDetails: null,
	});
	const [openViewFeedbackForm, setOpenViewFeedbackForm] = useState<any>({
		open: false,
		feedbackItem: null,
	});
	const [visibleFeedback, setVisibleFeedback] = useState<number>(0);
	const [performanceImprovementList, setPerformanceImprovementList] = useState<any>(null);
	const [performanceOthersImprovementList, setPerformanceOthersImprovementList] = useState<any>(null);
	const [requestOneOnOneDrawer, setRequestOneOnOneDrawer] = useState<any>({ open: false, type: '' });
	const [employeeFeedbackPermission, setEmployeeFeedbackPermission] = useState<any>(null);
	const [resolveStatusTypes, setResolveStatusTypes] = useState<any[]>([]);
	const [twoFactorModalProps, setTwoFactorModalProps] = useState<any>({ open: false, message: '', details: '' });

	// const [openViewFeedbackForm, setOpenViewFeedbackForm] = useState<any>({
	// 	open: false,
	// 	feedbackItem: null,
	// });
	const { reloadFeeback } = useSelector((state: any) => state?.performanceImprovementPlanReducer);
	useEffect(() => {
		getResolveStatusAPICall();
		dispatch(getOkrMasterData());
		dispatch(getPipListingFilter(''));
		dispatch(reloadFeedbackList(true));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		if (reloadFeeback) {
			getAllFeedbackData();
			dispatch(reloadFeedbackList(false));
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [reloadFeeback]);
	useEffect(() => {
		if (okrMasterData && okrMasterData?.employeeFeedbackPermission) {
			setEmployeeFeedbackPermission(okrMasterData?.employeeFeedbackPermission);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [okrMasterData]);

	// const isUserHavePIPPermission = () => {
	// 	return Boolean(employeeFeedbackPermission?.isAddingPipAllowed);
	// };
	const isUserHaveFeedbackEditPermission = () => {
		return Boolean(employeeFeedbackPermission?.allowReviewersToEditFeedback);
	};
	// const isUserHavePIPPermission = () => {
	// 	return Boolean(employeeFeedbackPermission?.isFeedbackVisibleToRM);
	// };

	const getResolveStatusAPICall = async () => {
		try {
			setLoader(true);
			const response: any = await dispatch(getFeedbackStatusDetails());
			if (response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entityList } = response?.data || {};
				setResolveStatusTypes(entityList && entityList?.length ? entityList : []);
				setLoader(false);
			} else {
				const { messageList } = response?.data || {};
				const keys = messageList ? Object.keys(messageList) : [];
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				showMsg('error', messages || `Some error occurred`);
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			showMsg('error', `Some error occurred`);
			setLoader(false);
		}
	};

	const getFilters = (type = '') => {
		let payload: any = {
			finder: '',
			pageIndex: 1,
			pageSize: pageSize,
		};
		if (searchValue !== '') {
			payload.finder = searchValue;
		}

		if (selectedFilterDateRange && selectedFilterDateRange?.start?._d && selectedFilterDateRange?.end?._d) {
			payload.isDateFilterAdded = true;
			payload.timeframeStartDate = selectedFilterDateRange?.start?._d
				? formatFeedbackDate(selectedFilterDateRange?.start?._d)
				: '';
			payload.timeframeEndDate = selectedFilterDateRange?.end?._d
				? formatFeedbackDate(selectedFilterDateRange?.end?._d)
				: '';
		}
		if (finalFilterCondition?.status && finalFilterCondition?.status.length > 0) {
			let statusIds: any[] = [];
			finalFilterCondition.status.forEach((item: any) => {
				statusIds.push(item.performanceImprovementPlanStatusId);
			});
			payload.status = statusIds;
		}
		if (finalFilterCondition?.resolvedStatus && finalFilterCondition?.resolvedStatus.length > 0) {
			let resolvedStatusIds: any[] = [];
			finalFilterCondition.resolvedStatus.forEach((item: any) => {
				resolvedStatusIds.push(item.performanceImprovementPlanStatusId);
			});
			payload.resolvedStatus = resolvedStatusIds;
		}
		if (finalFilterCondition?.timeframe && finalFilterCondition?.timeframe.length === 1) {
			payload.isTimeFrameChanged = finalFilterCondition?.timeframe[0].performanceImprovementPlanStatusId === 1 ? 1 : 2;
		}
		let visibleFeedbackIndex = 0;
		if (finalFilterCondition?.start && finalFilterCondition?.start.length === 1) {
			if (finalFilterCondition?.start[0].performanceImprovementPlanStatusId === 1) {
				visibleFeedbackIndex = 1;
			} else if (finalFilterCondition?.start[0].performanceImprovementPlanStatusId === 2) {
				visibleFeedbackIndex = 2;
			}
		}
		payload.visibleFeedbackIndex = visibleFeedbackIndex;
		setVisibleFeedback(visibleFeedbackIndex);
		return payload;
	};
	const getAllFeedbackData = async () => {
		try {
			let payload = getFilters();
			setLoader(true);
			const [myResp]: any = await Promise.allSettled([dispatch(getFeedbackListingData(payload))]);
			let loaded = true;
			let hasData = false;
			let entityListCount = 0;
			if (myResp.value && myResp.value?.status === 200) {
				const { entityList, pageInfo } = myResp.value?.data || {};
				if (payload.visibleFeedbackIndex !== 2) {
					setPerformanceImprovementList(entityList || []);
					entityListCount = entityList.length;
				} else {
					setPerformanceImprovementList([]);
				}
				setMyPagingInfo(pageInfo);
				hasData = hasData || entityList?.length > 0;
			} else {
				setPerformanceImprovementList([]);
				loaded = false;
			}
			setLoader(false);
			setNoRecords(!hasData);
		} catch (error) {
			setPerformanceImprovementList([]);
			setLoader(false);
		}
	};
	const handleCreateFeedbackClick = (event: any) => {
		setOpenCreatePipForm({
			open: true,
			pipFormEditDetails: null,
		});
	};

	const applyFilter = (filterData: any) => {
		setFinalFilterCondition(filterData);
		dispatch(reloadFeedbackList(true));
	};

	const applyDateFilter = (range: any) => {
		setSelectedFilterDateRange(range);
		dispatch(reloadFeedbackList(true));
	};
	const handleSearchText = (searchText: any) => {
		//perform search
		dispatch(reloadFeedbackList(true));
	};

	const handleFeedbackItemClick = (event: any, feedbackItem: any) => {
		try {
			setOpenViewFeedbackForm({
				open: true,
				feedbackItem,
			});
		} catch (error) {
			console.error(error);
		}
	};

	const loadMoreMyRecords = async (pageIndex = 1) => {
		try {
			let payload = getFilters();
			payload.pageIndex = pageIndex;
			const myResp: any = await dispatch(getFeedbackListingData(payload));
			if (myResp && myResp?.status === 200) {
				let options = Object.assign([], performanceImprovementList);
				const { entityList } = myResp?.data || {};
				let finalOptions = options.concat(entityList);
				setPerformanceImprovementList(finalOptions);
			}
		} catch (error) {}
	};
	const myLoadMore = () => {
		loadMoreMyRecords(myPagingInfo.pageIndex + 1);
	};
	const otherLoadMore = () => {
		//loadMoreOtherRecords(otherPagingInfo.pageIndex + 1);
	};
	const backClicked = (backType: any) => {
		setOpenViewFeedbackForm({
			open: false,
			feedbackItem: null,
		});
		setOpenCreatePipForm({
			open: false,
			pipFormEditDetails: null,
		});
	};
	const handleOneOnOneClick = (e: any, clickType: string, empId: any) => {
		const { reportingTo } = userDetails || {};
		let employeeId = reportingTo || 0;
		if (clickType === 'ViewPip') {
			employeeId = empId || 0;
		}
		if (clickType && employeeId) {
			const redirectInfo = { employeeId: employeeId, employeeInfo: null, redirectFrom: 'PIP' };

			getRedirectedEmployeeData(redirectInfo);
		}
	};

	const getRedirectedEmployeeData = async (details: any) => {
		setLoader(true);
		const { employeeId } = details || {};
		const resp: any = await dispatch(globalSearchAPIWithTeam(employeeId, 1, 999999, 1));
		setLoader(false);
		if (resp && resp?.data && resp?.data?.status === 200) {
			let list = resp?.data?.entityList;
			list = list && list.filter((item: any) => item.employeeId !== userDetails.employeeId);
			const employeeInfo = list && list.length ? list.find((rec: any) => rec?.employeeId === employeeId) : null;
			if (employeeInfo) {
				handleClickRequestOneOnOneCreate({});
				// handleRequestOneOnOneCall({}, employeeInfo);
			} else {
				handleClickRequestOneOnOneCreate({});
			}
		} else {
			handleClickRequestOneOnOneCreate({});
		}
	};
	const handleRequestOneOnOneCall = (event: any, empRecord: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Direct', details: '', empInfo: empRecord });
	};
	const handleClickRequestOneOnOneCreate = (event: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Add' });
	};

	const showMsg = (variant: any, messages: any) => {
		enqueueSnackbar(messages || `Error occurred while fetching comments`, {
			variant: variant || 'success',
			autoHideDuration: 3000,
		});
	};
	const deleteFeedbackApiCall = async (feedbackItem: any, feedbackFormType = 'View') => {
		try {
			if (feedbackItem?.feedbackId) {
				setLoader(true);
				const requestParam = `feedbackId=${feedbackItem?.feedbackId}`;
				const response: any = await dispatch(deleteFeedbackPlan(requestParam));
				if (response && response?.data && response.data?.status === Enums.STATUS_SUCCESS) {
					backClicked(feedbackFormType);
				} else {
					const { messageList } = response?.data || {};
					const keys = messageList ? Object.keys(messageList) : [];
					const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
					showMsg('error', messages || `Error occurred while deleting personal development plan.`);
					setLoader(false);
				}
			}
		} catch (error) {
			console.error(error);
			showMsg('error', `Some error occurred`);
			setLoader(false);
		}
	};
	const handleTwoFactorCloseModal = async (e: any, type: any) => {
		if (type === 1) {
			const { feedbackItem, feedbackFormType } = twoFactorModalProps?.details || {};
			deleteFeedbackApiCall(feedbackItem, feedbackFormType);
		} else {
			setTwoFactorModalProps({ open: false, message: '', details: '' });
		}
	};
	const handleDeleteFeedback = (event: any, feedbackItem: any, feedbackFormType: string) => {
		setTwoFactorModalProps({
			open: true,
			message: {
				headingText: '', // t('Deleting the Performance Improvement Plan?'),
				subHeading: t(
					'Deleting the feedback will delete all feedback comment details (if any) and data cannot be recovered.'
				),
			},
			details: { feedbackItem, feedbackFormType },
		});
	};

	const handleEditFeedback = (event: any, feedbackItem: any, feedbackFormType: string) => {
		console.log(feedbackFormType, feedbackItem);
	};

	return (
		<>
			<Box className='pip-area'>
				{openViewFeedbackForm?.open ? (
					<></>
				) : (
					<Box className='pip-header-area'>
						<Box className='pip-header-left'>
							<Typography variant='h2'>
								{visibleFeedback !== 2 && performanceImprovementList && performanceImprovementList.length > 0 ? (
									<Typography variant='h2'>My ({myPagingInfo.totalRecords})</Typography>
								) : visibleFeedback !== 1 &&
								  performanceOthersImprovementList &&
								  performanceOthersImprovementList.length > 0 ? (
									<Typography variant='h2'>All nominations ({otherPagingInfo.totalRecords})</Typography>
								) : (
									<></>
								)}
							</Typography>
						</Box>
						<Box className='pip-header-right'>
							<CommonFilters
								{...props}
								searchValue={searchValue}
								setSearchValue={setSearchValue}
								defaultFinalSettings={defaultFinalSettings}
								finalFilterCondition={finalFilterCondition}
								setFinalFilterCondition={applyFilter}
								handleSearchText={handleSearchText}
								setSelectedFilterDateRange={applyDateFilter}
								selectedFilterDateRange={selectedFilterDateRange}
								minDateValue={new Date(new Date().setFullYear(new Date().getFullYear() - 10))}
								maxDateValue={new Date(new Date().setFullYear(new Date().getFullYear() + 10))}
								defaultLocalSettings={defaultFinalSettings}
							/>
							<OKRButton
								className='add-btn'
								icon={<AddIconSvg />}
								title={t('createFeedback')}
								handleClick={handleCreateFeedbackClick}
							/>
						</Box>
					</Box>
				)}
				{!openCreatePipForm?.open && openViewFeedbackForm?.open ? (
					<Box className='pip-content-area'>
						<ViewFeedback
							feedbackFormType={'View'}
							loader={loader}
							setLoader={setLoader}
							feedbackItem={openViewFeedbackForm?.feedbackItem || null}
							backClicked={backClicked}
							showMsg={showMsg}
							handleOneOnOneClick={handleOneOnOneClick}
							setIsFormEdited={setIsFormEdited}
							userDetails={userDetails}
							isUserHaveFeedbackEditPermission={isUserHaveFeedbackEditPermission}
							resolveStatusTypes={resolveStatusTypes}
							handleDeleteFeedback={handleDeleteFeedback}
							handleEditFeedback={handleEditFeedback}
						/>
					</Box>
				) : (
					<></>
				)}
			</Box>
			{openCreatePipForm?.open && !openViewFeedbackForm?.open ? (
				<CreateFeedback
					{...props}
					feedbackFormType={openCreatePipForm?.pipFormEditDetails ? 'Edit' : 'Add'}
					loader={loader}
					setLoader={setLoader}
					openCreatePipForm={openCreatePipForm?.open}
					pipFormEditDetails={openCreatePipForm?.pipFormEditDetails || null}
					setOpenFeedbackDrawer={setOpenCreatePipForm}
				/>
			) : !openViewFeedbackForm?.open && loader ? (
				<Box className='loading-center-global'>
					<Typography>Loading...</Typography>
				</Box>
			) : !openViewFeedbackForm?.open && noRecords ? (
				<Box className='welcome-content pip-welcome' id='pip-welcome'>
					<Box textAlign='center' className='pad-container'>
						<Typography variant='h2'>
							{selectedFilterDateRange && selectedFilterDateRange?.start?._d && selectedFilterDateRange?.end?._d
								? t('NoPipMsg1')
								: finalFilterCondition.filterData && finalFilterCondition.filterData.length > 0
								? t('NoPipMsg1')
								: t('NoPipMsg1')}
						</Typography>
						<Typography>
							{selectedFilterDateRange && selectedFilterDateRange?.start?._d && selectedFilterDateRange?.end?._d
								? 'No records match the selected criteria. You may want to try any other criteria to view data.'
								: finalFilterCondition.filterData && finalFilterCondition.filterData.length > 0
								? 'No records match the selected criteria. You may want to try any other criteria to view data.'
								: t('NoPipMsg2')}
						</Typography>
						<AnimatedIcon className='' width='516' type='image/svg+xml' alt='WelcomeImage' imagePath={WelcomeImage} />
					</Box>
				</Box>
			) : !openViewFeedbackForm?.open ? (
				<>
					<>
						{visibleFeedback !== 2 && performanceImprovementList && performanceImprovementList.length > 0 && (
							<>
								<FeedbackMyList
									performanceData={performanceImprovementList}
									setPerformanceData={setPerformanceImprovementList}
									handlePIPItemClick={handleFeedbackItemClick}
									headingLabel={'My'}
									showLoadMore={
										myPagingInfo.pageIndex !== myPagingInfo.totalPages &&
										myPagingInfo.pageIndex <= myPagingInfo.totalPages
									}
									loadMore={myLoadMore}
								/>
							</>
						)}
					</>
					<>
						{visibleFeedback !== 1 && performanceOthersImprovementList && performanceOthersImprovementList.length > 0 && (
							<>
								{performanceOthersImprovementList &&
								performanceImprovementList &&
								performanceImprovementList.length > 0 &&
								performanceOthersImprovementList.length ? (
									<Box className='pip-others-header'>
										<Typography variant='h2'>All nominations ({otherPagingInfo.totalRecords})</Typography>
									</Box>
								) : (
									<></>
								)}
								<FeedbackMyList
									performanceData={performanceOthersImprovementList}
									setPerformanceData={setPerformanceOthersImprovementList}
									handlePIPItemClick={handleFeedbackItemClick}
									headingLabel={'Other'}
									showLoadMore={
										otherPagingInfo.pageIndex !== otherPagingInfo.totalPages &&
										otherPagingInfo.pageIndex <= otherPagingInfo.totalPages
										//(otherPagingInfo.pageIndex === otherPagingInfo.totalPages)
									}
									loadMore={otherLoadMore}
								/>
							</>
						)}
					</>
				</>
			) : (
				<></>
			)}

			{requestOneOnOneDrawer && requestOneOnOneDrawer?.open ? (
				<CreateOneOnOne
					requestOneOnOneDrawer={requestOneOnOneDrawer}
					setRequestOneOnOneDrawer={setRequestOneOnOneDrawer}
					isDirect={1}
				/>
			) : (
				<></>
			)}
			{/* Delete user dialog */}
			{twoFactorModalProps && twoFactorModalProps.open && (
				<DialogComponent
					module='confirmation'
					modalOpen={twoFactorModalProps.open}
					handleCloseModal={(e: any) => handleTwoFactorCloseModal(e, 2)}
					matchString={Enums.DELETE_TEXT}
					handleConfirmClick={(e: any) => handleTwoFactorCloseModal(e, 1)}
					headingText={twoFactorModalProps?.message?.headingText}
					subHeading={twoFactorModalProps?.message?.subHeading}
				/>
			)}
		</>
	);
};
