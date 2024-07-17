import React, { Fragment, useState, useEffect } from 'react';
import { Box, Chip, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SortingIcon } from '../../../../../config/svg/CommonSvgIcon';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import NoDataImg from '../../../../../images/my-goal-bg.svg';
import '../../../../../styles/pages/admin/settings/align-goals/goalWorkflowList.scss';
import { useDispatch, useSelector } from 'react-redux';
import {
	goalReviewList,
	refreshGoalReviewReviewList,
	setGoalReviewPaginationData,
} from '../../../../../action/adminSettings';
import { getFullName, getMonthDateYear } from '../../../../../config/utils';
import { Enums } from '../../../../../config/enums';

export const GoalReviewList: React.FC<any> = (props: any) => {
	const { setLoader, goalCycleSearchTextArray, pageIndex, pageSize, selectedWorkflowFilterCycleId } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [goalReviewListData, setGoalReviewListData] = useState<any>(null);
	const [sortingData, setSortingData] = useState<any>({ column: '', order: '' });
	const { refreshGoalReviewReviewListing, goalReviewCycleIdHighlight } = useSelector(
		(state: any) => state.adminSettingReducer
	);
	useEffect(() => {
		getGoalReviewList({
			finder: goalCycleSearchTextArray,
			pageIndex: pageIndex,
			sortingText: sortingData.column,
			//performanceGoalCycleId: selectedWorkflowFilterCycleId,
			order: sortingData.order,
			pageSize: pageSize,
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [goalCycleSearchTextArray, pageIndex, pageSize]);
	useEffect(() => {
		if (refreshGoalReviewReviewListing) {
			getGoalReviewList({
				finder: '',
				pageIndex: pageIndex,
				sortingText: sortingData.column,
				//performanceGoalCycleId: selectedWorkflowFilterCycleId,
				order: sortingData.order,
				pageSize: pageSize,
			});
			dispatch(refreshGoalReviewReviewList(false));
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [refreshGoalReviewReviewListing]);
	const getGoalReviewList = async (requestPayload: any) => {
		let requestParam = {
			...requestPayload,
			//performanceGoalCycleId: 0,
			//startDate: null,
			//endDate: null,
		};
		setLoader(true);
		const response: any = await dispatch(goalReviewList(requestParam));
		if (response) {
			if (response && response.data && response.data.status === 200) {
				const { entity } = response.data;
				dispatch(setGoalReviewPaginationData(entity));
				if (entity) {
					const { records } = entity || {};
					if (records && records.length) {
						setGoalReviewListData(records);
					} else {
						setGoalReviewListData([]);
					}
				} else {
					setGoalReviewListData([]);
				}
				setLoader(false);
			} else {
				setLoader(false);
			}
		}
		setLoader(false);
	};

	const sortGoalReviewList = (e: any, column: any) => {
		let newSortOrder = 'desc';
		if (column === sortingData.column) {
			newSortOrder = sortingData.order === 'asc' ? 'desc' : 'asc';
		}
		setSortingData({ column: column, order: newSortOrder });

		getGoalReviewList({
			finder: goalCycleSearchTextArray,
			pageIndex: 1,
			sortingText: column,
			order: newSortOrder,
			pageSize: pageSize,
		});
	};

	return (
		<Box className='goal-review-listing'>
			{goalReviewListData && goalReviewListData?.length > 0 ? (
				<Box className='okr-list-panel-head'>
					<List component='ul' disablePadding>
						<ListItem className='goal-review-col1'>
							<Typography
								variant='body2'
								onClick={(e) => sortGoalReviewList(e, 'performanceGoalReviewCycleName')}
								className={
									sortingData.column === 'performanceGoalReviewCycleName'
										? `sort-title ${sortingData.order}`
										: 'sort-title asc'
								}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>
										{t('reviewCycleNameLevel')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='goal-review-col2'>
							<Typography
								variant='body2'
								onClick={(e) => sortGoalReviewList(e, 'performanceGoalCycleName')}
								className={
									sortingData.column === 'performanceGoalCycleName'
										? `sort-title ${sortingData.order}`
										: 'sort-title asc'
								}
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('settingCycleNameLevel')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='goal-review-col3'>
							<Typography
								variant='body2'
								onClick={(e) => sortGoalReviewList(e, 'startDate')}
								className={sortingData.column === 'startDate' ? `sort-title ${sortingData.order}` : 'sort-title asc'}
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('reviewDurationLevel')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='goal-review-col4'>
							<Typography
								variant='body2'
								onClick={(e) => sortGoalReviewList(e, 'usersCount')}
								className={sortingData.column === 'usersCount' ? `sort-title ${sortingData.order}` : 'sort-title asc'}
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('numberUser')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='goal-review-col5'>
							<Typography
								variant='body2'
								onClick={(e) => sortGoalReviewList(e, 'statusName')}
								className={sortingData.column === 'statusName' ? `sort-title ${sortingData.order}` : 'sort-title asc'}
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('statusLabel')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
					</List>
				</Box>
			) : (
				<></>
			)}
			{goalReviewListData && goalReviewListData?.length > 0 ? (
				goalReviewListData.map((item: any, index: number) => {
					//const userFullName = getFullName(item?.employeeDetails);
					return (
						<Box className={`goal-review-list-content`}>
							<List component='ul' disablePadding key={`goal-review-list-${index}`}>
								<ListItem className='goal-review-col1'>
									<Typography>{item.performanceGoalReviewCycleName}</Typography>
								</ListItem>
								<ListItem className='goal-review-col2'>
									<Typography>{item.performanceGoalCycleName}</Typography>
								</ListItem>
								<ListItem className='goal-review-col3'>
									<Typography>
										{item?.startDate && item.endDate
											? getMonthDateYear(item.startDate) + ' - ' + getMonthDateYear(item.endDate)
											: ''}
									</Typography>
								</ListItem>
								<ListItem className='goal-review-col4'>
									<Typography>{item.usersCount}</Typography>
								</ListItem>
								<ListItem className='goal-review-col5'>
									<Box className='goal-review-status'>
										<Chip
											className={
												item?.status === Enums.ZERO
													? 'default-grey-chip'
													: item?.status === Enums.ONE
													? 'draft-chip'
													: item?.status === Enums.TWO
													? 'lagging-chip'
													: item?.status === Enums.THREE
													? 'default-grey-chip'
													: item?.status === Enums.FOUR
													? 'on-track-chip'
													: ''
											}
											label={item.statusName}
										/>
									</Box>
								</ListItem>
							</List>
						</Box>
					);
				})
			) : (
				<NoRecord
					noRecordMessage={t('noGoalReviewYet')}
					subHead={t('clickPlusIconToGoalReview')}
					noDataImgWidth={'516'}
					noImg={NoDataImg}
					{...props}
				/>
			)}
		</Box>
	);
};
