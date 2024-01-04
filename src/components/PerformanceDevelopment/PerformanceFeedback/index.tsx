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
	getFeedbackListingData,
	getPipListingFilter,
	reloadFeedbackList,
} from '../../../action/performanceImprovementPlan';
import { useDispatch, useSelector } from 'react-redux';
import { formatFeedbackDate } from '../../../config/utils';
import { FeedbackMyList } from './FeedbackMyList';
import { ViewFeedback } from './ViewFeedback';

export const PerformanceFeedback = (props: any) => {
	const { loader, setLoader } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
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
	const [openFeedbackDrawer, setOpenFeedbackDrawer] = useState<boolean>(false);
	const [visibleFeedback, setVisibleFeedback] = useState<number>(0);
	const [performanceImprovementList, setPerformanceImprovementList] = useState<any>(null);
	const [performanceOthersImprovementList, setPerformanceOthersImprovementList] = useState<any>(null);

	const [openViewFeedbackForm, setOpenViewFeedbackForm] = useState<any>({
		open: false,
		feedbackItem: null,
	});
	const { reloadFeeback } = useSelector((state: any) => state?.performanceImprovementPlanReducer);
	useEffect(() => {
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
		setOpenFeedbackDrawer(true);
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
	return (
		<>
			<Box className='pip-area'>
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
				<Box className='pip-content-area'>
					<ViewFeedback />
				</Box>
			</Box>
			{openFeedbackDrawer ? (
				<CreateFeedback
					{...props}
					openFeedbackDrawer={openFeedbackDrawer}
					setOpenFeedbackDrawer={setOpenFeedbackDrawer}
				/>
			) : loader ? (
				<Box className='loading-center-global'>
					<Typography>Loading...</Typography>
				</Box>
			) : noRecords ? (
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
			) : (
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
			)}
		</>
	);
};
