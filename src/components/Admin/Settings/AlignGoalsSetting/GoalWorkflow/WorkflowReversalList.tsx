import React, { Fragment, useState, useEffect } from 'react';
import { Box, Chip, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SortingIcon } from '../../../../../config/svg/CommonSvgIcon';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import NoDataImg from '../../../../../images/my-goal-bg.svg';
import '../../../../../styles/pages/admin/settings/align-goals/goalWorkflowList.scss';
import { useDispatch } from 'react-redux';
import { workflowReversalList } from '../../../../../action/adminSettings';
import { getFullName, getMonthDateYear } from '../../../../../config/utils';
import { Enums } from '../../../../../config/enums';

export const WorkflowReversalList: React.FC<any> = (props: any) => {
	const { setLoader, goalCycleSearchTextArray, pageIndex, pageSize } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [workflowReversalListData, setWorkflowReversalListData] = useState<any>(null);
	const [sortingData, setSortingData] = useState<any>({ column: '', order: '' });

	useEffect(() => {
		getWorkflowReversalList();
	}, []);

	const getWorkflowReversalList = async () => {
		let requestParam = {
			finder: goalCycleSearchTextArray,
			pageIndex: pageIndex,
			pageSize: pageSize,
			performanceGoalCycleId: 49,
			startDate: null,
			endDate: null,
			sortingText: sortingData.column,
			order: sortingData.order,
		};
		setLoader(true);
		const response: any = await dispatch(workflowReversalList(requestParam));
		if (response) {
			if (response && response.data && response.data.status === 200) {
				setWorkflowReversalListData(response.data.entityList);
				setLoader(false);
			} else {
				setLoader(false);
			}
		}
		setLoader(false);
	};
	return (
		<Box className='workflow-reversal-listing'>
			{workflowReversalListData && workflowReversalListData?.length > 0 ? (
				<Box className='okr-list-panel-head'>
					<List component='ul' disablePadding>
						<ListItem className='workflow-reversal-col1'>
							<Typography
								variant='body2'
								// onClick={(e) => sortUserList(e, 'name')}
								// className={sortingData.column === 'name' ? `sort-title ${sortingData.order}` : 'sort-title asc'}
							>
								<span className='sortable-label'>
									<span className='txt-wrap'>
										{t('typeLabel')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='workflow-reversal-col2'>
							<Typography
								variant='body2'
								//onClick={(e) => sortUserList(e, 'status')}
								//className={sortingData.column === 'status' ? `sort-title ${sortingData.order}` : 'sort-title asc'}
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('nameLabel')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='workflow-reversal-col3'>
							<Typography
								variant='body2'
								//onClick={(e) => sortUserList(e, 'totalCategoryCount')}
								// className={
								// 	sortingData.column === 'totalCategoryCount' ? `sort-title ${sortingData.order}` : 'sort-title asc'
								// }
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('cycle')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='workflow-reversal-col4'>
							<Typography
								variant='body2'
								// onClick={(e) => sortUserList(e, 'totalGoalCount')}
								// className={
								// 	sortingData.column === 'totalGoalCount' ? `sort-title ${sortingData.order}` : 'sort-title asc'
								// }
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('oldStatus')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='workflow-reversal-col5'>
							<Typography
								variant='body2'
								//onClick={(e) => sortUserList(e, 'createdOn')}
								//className={sortingData.column === 'createdOn' ? `sort-title ${sortingData.order}` : 'sort-title asc'}
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('newStatus')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='workflow-reversal-col6'>
							<Typography
								variant='body2'
								//onClick={(e) => sortUserList(e, 'updatedOn')}
								//className={sortingData.column === 'updatedOn' ? `sort-title ${sortingData.order}` : 'sort-title asc'}
							>
								<span className={`sortable-label `}>
									<span className='txt-wrap'>
										{t('reversalDoneOn')} <SortingIcon />
									</span>
								</span>
							</Typography>
						</ListItem>
					</List>
				</Box>
			) : (
				<></>
			)}
			{workflowReversalListData && workflowReversalListData?.length > 0 ? (
				workflowReversalListData.map((item: any, index: number) => {
					const userFullName = getFullName(item?.employeeDetails);
					return (
						<Box className={`workflow-reversal-list-content`}>
							<List component='ul' disablePadding key={`review-form-list-${index}`}>
								<ListItem className='workflow-reversal-col1'>
									<Typography>{item.type === true ? 'All Employees' : 'Sinlgle Employee'}</Typography>
								</ListItem>
								<ListItem className='workflow-reversal-col2'>
									{userFullName && userFullName.length > 35 ? (
										<Tooltip arrow title={userFullName || ''}>
											<Typography>{userFullName.substring(0, 35)}...</Typography>
										</Tooltip>
									) : (
										<Typography>{userFullName || ''}</Typography>
									)}
									<Typography className='subtitle3'>{item?.employeeDetails.emailId}</Typography>
								</ListItem>
								<ListItem className='workflow-reversal-col3'>
									<Typography>{item.performanceGoalCycleName}</Typography>
								</ListItem>
								<ListItem className='workflow-reversal-col4'>
									<Box className='workflow-reversal-status'>
										<Chip
											className={
												item?.newStatusId === Enums.ZERO
													? 'default-grey-chip'
													: item?.newStatusId === Enums.ONE
													? 'draft-chip'
													: item?.newStatusId === Enums.TWO
													? 'lagging-chip'
													: item?.newStatusId === Enums.THREE
													? 'default-grey-chip'
													: item?.newStatusId === Enums.FOUR
													? 'on-track-chip'
													: ''
											}
											label={item.newStatusName}
										/>
									</Box>
								</ListItem>
								<ListItem className='workflow-reversal-col5'>
									<Box className='workflow-reversal-status'>
										<Chip
											className={
												item?.oldStatusId === Enums.ZERO
													? 'default-grey-chip'
													: item?.oldStatusId === Enums.ONE
													? 'draft-chip'
													: item?.oldStatusId === Enums.TWO
													? 'lagging-chip'
													: item?.oldStatusId === Enums.THREE
													? 'default-grey-chip'
													: item?.oldStatusId === Enums.FOUR
													? 'on-track-chip'
													: ''
											}
											label={item.oldStatusName}
										/>
									</Box>
								</ListItem>
								<ListItem className='workflow-reversal-col6'>
									<Typography>{item?.reversalDateOn ? getMonthDateYear(item?.reversalDateOn) : ''}</Typography>
								</ListItem>
							</List>
						</Box>
					);
				})
			) : (
				<NoRecord
					noRecordMessage={t('noWorkflowReversalYet')}
					subHead={t('clickPlusIconToWorkflowReverse')}
					noDataImgWidth={'516'}
					noImg={NoDataImg}
					{...props}
				/>
			)}
		</Box>
	);
};
